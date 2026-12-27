/* Lebensqualität: wo Menschen mehr verdienen, weniger Steuern zahlen, glücklicher und sicherer leben */
(function () {
  const L = {};
  L.ROWS = Array.isArray(window.LQ) ? window.LQ.filter(r => r && r.iso3) : [];
  L.SRC = window.LQ_QUELLEN || {};
  L.byIso = Object.fromEntries(L.ROWS.map(r => [r.iso3, r]));

  // better: "hoch" = mehr ist besser, "niedrig" = weniger ist besser
  L.METRICS = [
    { k: "glueck", l: "Glück", icon: "😊", unit: "von 10", better: "hoch", d: 2 },
    { k: "einkommen", l: "Einkommen pro Kopf", icon: "💶", unit: "$ (KKP)", better: "hoch", d: 0 },
    { k: "lohn", l: "Durchschnittslohn", icon: "💼", unit: "$ (KKP)", better: "hoch", d: 0 },
    { k: "abgaben", l: "Steuern & Abgaben (Durchschnittsverdiener)", icon: "🧾", unit: "%", better: "niedrig", d: 1 },
    { k: "steuerquote", l: "Steuerquote", icon: "🏛️", unit: "% des BIP", better: "niedrig", d: 1 },
    { k: "spitzensteuer", l: "Spitzensteuersatz", icon: "📈", unit: "%", better: "niedrig", d: 1 },
    { k: "lebenserwartung", l: "Lebenserwartung", icon: "❤️", unit: "Jahre", better: "hoch", d: 1 },
    { k: "hdi", l: "Entwicklung (HDI)", icon: "🎓", unit: "", better: "hoch", d: 3 },
    { k: "frieden", l: "Frieden & Sicherheit (GPI)", icon: "🕊️", unit: "Score", better: "niedrig", d: 2 },
    { k: "arbeitslosigkeit", l: "Arbeitslosigkeit", icon: "📉", unit: "%", better: "niedrig", d: 1 }
  ];
  L.M = Object.fromEntries(L.METRICS.map(m => [m.k, m]));

  // Faktoren des Gesamt-Index (per Schieberegler gewichtbar)
  L.FACTORS = [
    { k: "glueck", l: "😊 Glück" },
    { k: "einkommen", l: "💶 Einkommen" },
    { k: "steuerquote", l: "🧾 Wenig Steuern" },
    { k: "lebenserwartung", l: "❤️ Gesundheit" },
    { k: "frieden", l: "🕊️ Sicherheit" },
    { k: "arbeitslosigkeit", l: "💼 Arbeit" }
  ];
  L.weights = Object.fromEntries(L.FACTORS.map(f => [f.k, 1]));
  try { Object.assign(L.weights, JSON.parse(localStorage.getItem("rw-lq-weights") || "{}")); } catch (e) { /* egal */ }

  const val = (r, k) => (r && r[k] != null && r[k] !== "" && !isNaN(r[k])) ? Number(r[k]) : null;
  L.val = val;

  // 0..1, wobei 1 immer "besser" heißt
  const range = {};
  function score01(r, k) {
    const v = val(r, k); if (v == null) return null;
    if (!range[k]) {
      const vs = L.ROWS.map(x => val(x, k)).filter(x => x != null);
      range[k] = [Math.min(...vs), Math.max(...vs)];
    }
    const [a, b] = range[k]; if (b === a) return 0.5;
    const t = (v - a) / (b - a);
    return L.M[k].better === "hoch" ? t : 1 - t;
  }
  L.score01 = score01;

  // Gesamt-Index 0–100; braucht mind. 4 der 6 Faktoren
  L.index = r => {
    let sum = 0, w = 0, n = 0;
    L.FACTORS.forEach(f => {
      const s = score01(r, f.k), wt = Number(L.weights[f.k]) || 0;
      if (s != null) { n++; if (wt > 0) { sum += s * wt; w += wt; } }
    });
    return n >= 4 && w > 0 ? Math.round(sum / w * 100) : null;
  };
  L.ranked = () => L.ROWS.map(r => ({ r, s: L.index(r) })).filter(x => x.s != null).sort((a, b) => b.s - a.s);

  L.fmt = (k, v) => {
    if (v == null) return "–";
    const m = L.M[k] || { d: 0, unit: "" };
    if (k === "einkommen" || k === "lohn") return U.num(v, 0) + " $";
    return U.num(Number(v), m.d) + (m.unit && m.unit !== "Score" && m.unit !== "von 10" ? " " + m.unit.replace(" des BIP", "") : "");
  };

  /* ---------- Farben: eine Farbe (blau), heller = besser ---------- */
  const RAMP = ["#0e3d7e", "#1757ac", "#2370cd", "#338ced", "#519ced", "#84b9f3", "#b6d5f8"];
  function mix(a, b, t) {
    const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
    const c = [16, 8, 0].map(s => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t));
    return `rgba(${c[0]},${c[1]},${c[2]},0.78)`;
  }
  L.color = t => {
    if (t == null) return "rgba(255,255,255,0.04)";
    const x = Math.max(0, Math.min(1, t)) * (RAMP.length - 1), i = Math.min(RAMP.length - 2, Math.floor(x));
    return mix(RAMP[i], RAMP[i + 1], x - i);
  };
  L.RAMP = RAMP;

  // Tooltip für ein Land auf dem Globus
  L.tip = (r, k) => {
    if (!r) return "";
    const rows = ["glueck", "einkommen", "lohn", "abgaben", "steuerquote", "lebenserwartung", "frieden"]
      .filter(m => val(r, m) != null)
      .map(m => `<tr><td>${L.M[m].icon} ${U.esc(L.M[m].l)}</td><td style="text-align:right;padding-left:10px"><b>${U.esc(L.fmt(m, val(r, m)))}</b></td></tr>`).join("");
    const idx = L.index(r);
    return `<div class="globe-tip"><b>${U.esc(r.land)}</b>
      ${idx != null ? `<small>⭐ Lebensqualität: <b>${idx}</b> / 100</small>` : ""}
      <table style="font-size:12px;margin-top:6px">${rows}</table></div>`;
  };

  /* ---------- Globus-Schicht ---------- */
  L.polygons = k => {
    const shapes = (window.COUNTRY_SHAPES && window.COUNTRY_SHAPES.features) || [];
    return shapes.map(f => {
      const r = L.byIso[f.properties.iso];
      const t = r ? (k === "index" ? (L.index(r) == null ? null : L.index(r) / 100) : score01(r, k)) : null;
      return { ...f, row: r || null, color: L.color(t), tip: r ? L.tip(r, k) : `<div class="globe-tip"><b>${U.esc(f.properties.name)}</b><small>keine Daten</small></div>` };
    });
  };

  /* ---------- Abschnitt auf Seite 1 ---------- */
  L.render = function (host, onCountry) {
    if (!L.ROWS.length) {
      host.innerHTML = `<div class="panel">Die Daten zur Lebensqualität werden gerade recherchiert …</div>`;
      return;
    }
    const de = L.byIso.DEU;
    host.innerHTML = `
      <div class="panel lq-weights">
        <h3>Was ist dir wichtig?</h3>
        <p class="sub">Stell die Regler ein – die Rangliste und der Globus rechnen sofort neu. 0 = egal, 3 = sehr wichtig.</p>
        <div class="sliders">${L.FACTORS.map(f => `
          <label class="slider"><span>${f.l}</span>
            <input type="range" min="0" max="3" step="1" value="${L.weights[f.k]}" data-k="${f.k}" aria-label="${U.esc(f.l)}">
            <b>${L.weights[f.k]}</b></label>`).join("")}</div>
      </div>
      <div class="lq-grid">
        <div class="panel"><h3>⭐ Wo lebt es sich am besten?</h3><p class="sub">Gesamt-Index 0–100 nach deiner Gewichtung · Klick = auf dem Globus zeigen</p><div id="lqRank"></div></div>
        <div class="lq-small" id="lqSmall"></div>
      </div>
      <details class="panel lq-table-wrap"><summary><b>📋 Alle Länder als Tabelle</b> <span class="sub">(${L.ROWS.length} Länder, sortierbar)</span></summary><div class="table-wrap" id="lqTable"></div></details>
      <p class="source">${Object.values(L.SRC).filter(s => s && s.name).map(s => `${U.esc(s.name)}${s.detail ? " (" + U.esc(s.detail) + ")" : ""}`).join(" · ")}</p>`;

    const drawRank = () => {
      const list = L.ranked();
      let rows = list.slice(0, 15);
      if (de && !rows.find(x => x.r.iso3 === "DEU")) { const d = list.find(x => x.r.iso3 === "DEU"); if (d) rows = rows.concat(d); }
      Charts.hbar(host.querySelector("#lqRank"), rows.map(x => ({
        label: (list.indexOf(x) + 1) + ". " + x.r.land, value: x.s, highlight: x.r.iso3 === "DEU",
        color: x.r.iso3 === "DEU" ? "var(--series-2)" : undefined,
        sub: L.FACTORS.map(f => `${f.l}: ${L.fmt(f.k, val(x.r, f.k))}`).join(" · "),
        onClick: () => onCountry && onCountry(x.r)
      })), { digits: 0, labelW: 170, width: 560, labelHead: "Land", valueHead: "Index", title: "Lebensqualität-Index" });
    };

    const small = [["glueck", "Am glücklichsten"], ["einkommen", "Höchstes Einkommen"], ["abgaben", "Wenigste Steuern & Abgaben"],
      ["lebenserwartung", "Längstes Leben"], ["frieden", "Am sichersten"], ["lohn", "Höchste Löhne"]];
    host.querySelector("#lqSmall").innerHTML = small.map(([k]) => `<div class="panel"><h3 id="lqh-${k}"></h3><p class="sub" id="lqs-${k}"></p><div id="lqc-${k}"></div></div>`).join("");
    small.forEach(([k, title]) => {
      const m = L.M[k];
      const list = L.ROWS.filter(r => val(r, k) != null).sort((a, b) => m.better === "hoch" ? val(b, k) - val(a, k) : val(a, k) - val(b, k));
      let rows = list.slice(0, 8);
      if (de && val(de, k) != null && !rows.includes(de)) rows = rows.concat(de);
      host.querySelector("#lqh-" + k).textContent = `${m.icon} ${title}`;
      const src = L.SRC[k === "frieden" ? "frieden" : k] || {};
      host.querySelector("#lqs-" + k).textContent = `${m.l} · ${m.better === "hoch" ? "mehr ist besser" : "weniger ist besser"}${src.name ? " · " + src.name : ""}`
        + (k === "abgaben" ? " · ⚠ Kolumbien/Chile: Pflichtbeiträge an private Renten- und Krankenkassen zählt die OECD nicht als Abgabe – real wird dort trotzdem vom Lohn abgezogen." : "");
      Charts.hbar(host.querySelector("#lqc-" + k), rows.map(r => ({
        label: (list.indexOf(r) + 1) + ". " + r.land, value: val(r, k), highlight: r.iso3 === "DEU",
        color: r.iso3 === "DEU" ? "var(--series-2)" : undefined, onClick: () => onCountry && onCountry(r, k)
      })), { digits: m.d, unit: k === "einkommen" || k === "lohn" ? "$" : (m.unit === "%" ? "%" : ""), labelW: 150, width: 420, labelHead: "Land", valueHead: m.l, title });
    });

    // Tabelle
    const cols = [{ k: "land", l: "Land" }, { k: "index", l: "⭐ Index" }].concat(L.METRICS.map(m => ({ k: m.k, l: m.icon + " " + m.l })));
    let sortK = "index", dir = -1;
    const drawTable = () => {
      const get = (r, k) => k === "index" ? L.index(r) : k === "land" ? r.land : val(r, k);
      const rows = L.ROWS.slice().sort((a, b) => {
        const va = get(a, sortK), vb = get(b, sortK);
        if (va == null) return 1; if (vb == null) return -1;
        return (sortK === "land" ? String(va).localeCompare(vb) : va - vb) * dir;
      });
      host.querySelector("#lqTable").innerHTML = `<table class="tech lq-table"><thead><tr>${cols.map(c => `<th data-k="${c.k}" class="${c.k === sortK ? "sorted" : ""}">${U.esc(c.l)}${c.k === sortK ? (dir > 0 ? " ▲" : " ▼") : ""}</th>`).join("")}</tr></thead>
        <tbody>${rows.map(r => `<tr data-iso="${U.esc(r.iso3)}" class="${r.iso3 === "DEU" ? "me" : ""}">${cols.map(c => `<td>${c.k === "land" ? U.esc(r.land) : c.k === "index" ? (L.index(r) ?? "–") : U.esc(L.fmt(c.k, val(r, c.k)))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      host.querySelectorAll("#lqTable th").forEach(th => th.onclick = () => { if (sortK === th.dataset.k) dir *= -1; else { sortK = th.dataset.k; dir = (L.M[sortK] && L.M[sortK].better === "niedrig") || sortK === "land" ? 1 : -1; } drawTable(); });
      host.querySelectorAll("#lqTable tbody tr").forEach(tr => tr.onclick = () => onCountry && onCountry(L.byIso[tr.dataset.iso]));
    };

    host.querySelectorAll(".sliders input").forEach(inp => inp.addEventListener("input", () => {
      L.weights[inp.dataset.k] = Number(inp.value);
      inp.nextElementSibling.textContent = inp.value;
      try { localStorage.setItem("rw-lq-weights", JSON.stringify(L.weights)); } catch (e) { /* egal */ }
      drawRank(); drawTable();
      if (L.onWeights) L.onWeights();
    }));
    drawRank(); drawTable();
  };

  window.LQmod = L;
})();
