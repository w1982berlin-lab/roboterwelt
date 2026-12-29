/* Seite: Roboter-Firmen weltweit – Tabelle mit Umsatz pro Jahr
   Daten: data/firmen.js (window.ROBOT_FIRMEN, window.ROBOT_FIRMEN_WELT); Beträge in Millionen */
(function () {
  const F = () => window.ROBOT_FIRMEN || [];
  const W = () => window.ROBOT_FIRMEN_WELT || {};
  const P = { bereich: "Alle", land: "", q: "", art: "alle", cur: "eur", sort: "umsatz", dir: -1, all: false };
  const ICON = { Industrie: "🏭", Logistik: "📦", Humanoide: "🤖", Service: "🍽️", Haushalt: "🏠", Medizin: "⚕️", "Hobby & Bildung": "🎮", Forschung: "🔬" };
  const STATUS = { aktiv: "🟢 aktiv", "übernommen": "🔵 übernommen", insolvent: "🔴 insolvent", geschlossen: "⚫ geschlossen" };
  const AQUA = "#00a888";
  const SHOW = 40;

  const sym = () => P.cur === "eur" ? "€" : "$";
  const byId = id => F().find(f => f.id === id);
  // Betrag in Millionen -> lesbarer Text
  function mio(v) {
    if (v == null) return null;
    const a = Math.abs(v);
    if (a >= 1000) return U.num(v / 1000, a >= 100000 ? 0 : 1) + " Mrd. " + sym();
    return U.num(v, a >= 100 ? 0 : 1) + " Mio. " + sym();
  }
  const val = u => u ? u[P.cur] : null;

  // Welche Umsatzreihe zählt? Reine Roboter-Firma: ganze Firma. Konzern: nur die Robotersparte.
  function reihe(f) {
    const rob = (f.umsaetze || []).filter(u => u.art === "robotik"), ges = (f.umsaetze || []).filter(u => u.art !== "robotik");
    if (f.robotik_anteil === "rein") return { art: "firma", list: ges.length ? ges : rob };
    if (rob.length) return { art: "firma", list: rob };
    return { art: "konzern", list: ges };
  }
  const jahr = (f, y) => reihe(f).list.find(u => u.jahr === y) || null;
  const letzter = f => { const l = reihe(f).list; return l.length ? l[l.length - 1] : null; };
  const wert = f => reihe(f).art === "firma" ? val(letzter(f)) : null;   // nur vergleichbare Umsätze

  function years() {
    const cnt = {};
    F().forEach(f => reihe(f).list.forEach(u => { cnt[u.jahr] = (cnt[u.jahr] || 0) + 1; }));
    const ys = Object.keys(cnt).map(Number).filter(y => cnt[y] >= 3).sort((a, b) => a - b);
    return ys.slice(-6);
  }

  function cols() {
    return [
      { k: "name", l: "Firma", get: f => f.name, txt: true },
      { k: "land", l: "Land", get: f => f.land, txt: true },
      { k: "bereich", l: "Bereich", get: f => f.bereich, txt: true },
      { k: "umsatz", l: "Letzter Umsatz", get: wert },
      ...years().map(y => ({ k: "y" + y, l: String(y), get: f => reihe(f).art === "firma" ? val(jahr(f, y)) : null, y })),
      { k: "gewinn", l: "Gewinn", get: f => val(f.gewinn) },
      { k: "mitarbeiter", l: "Mitarbeiter", get: f => f.mitarbeiter },
      { k: "gegruendet", l: "Gegründet", get: f => f.gegruendet },
      { k: "geld", l: "Investoren-Geld", get: f => val(f.finanzierung) },
      { k: "status", l: "Status", get: f => f.status, txt: true }
    ];
  }

  function rows() {
    const q = P.q.trim().toLowerCase();
    return F().filter(f => (P.bereich === "Alle" || f.bereich === P.bereich) && (!P.land || f.land === P.land) &&
      (P.art === "alle" || f.robotik_anteil === P.art) &&
      (!q || [f.name, f.land, f.stadt, f.produkte, f.eigentuemer].join(" ").toLowerCase().includes(q)));
  }

  /* ---------- Seite ---------- */
  P.mount = function (view) {
    document.body.className = "globe-dim";
    World.shift(0); World.clear(); globe(); World.fly(30, 60, 2.8, 2000);
    const list = F(), w = W();
    const bereiche = ["Alle"].concat(Object.keys(ICON).filter(b => list.some(f => f.bereich === b)));
    const laender = {}; list.forEach(f => { laender[f.land] = (laender[f.land] || 0) + 1; });
    const z = (w.zaehlungen || []);
    // weltweit: je Zählung nur die neueste Zahl; Länder: IFR-Zählung als Grafik; alles andere zum Aufklappen
    const welt = z.filter(x => !x.land).sort((a, b) => b.jahr - a.jahr).filter((x, i, l) => l.findIndex(o => o.was === x.was) === i);
    const je = z.filter(x => x.land && x.herausgeber === "IFR").sort((a, b) => b.zahl - a.zahl);
    const rest = z.filter(x => !welt.includes(x) && !je.includes(x));
    const mitU = list.filter(f => reihe(f).list.length).length;

    view.innerHTML = `
    <div class="page enter">
      <section class="section tech-head">
        <div class="section-head">
          <div><div class="eyebrow">Wer baut die Roboter?</div><h2>Roboter-Firmen weltweit</h2></div>
          <p>Umsatz = so viel Geld hat die Firma in einem Jahr mit Verkäufen eingenommen. <span class="lock">🔒</span> = die Firma veröffentlicht die Zahl nicht. Wir raten nicht.</p>
        </div>
        <div class="stats">
          <div class="panel stat"><div class="v">${list.length}</div><div class="l">Firmen in unserer Tabelle</div></div>
          <div class="panel stat"><div class="v">${Object.keys(laender).length}</div><div class="l">Länder</div></div>
          <div class="panel stat"><div class="v">${mitU}</div><div class="l">Firmen mit Umsatzzahlen</div></div>
          <div class="panel stat"><div class="v" style="color:var(--locked)">${list.length - mitU}</div><div class="l">🔒 ohne veröffentlichten Umsatz</div></div>
        </div>
        ${z.length ? `<div class="panel firm-world">
          <h3>🌍 Wie viele Roboter-Firmen gibt es auf der Welt?</h3>
          ${kern(welt)}
          <p class="sub">Es gibt keine amtliche Zahl für die ganze Welt. Jede Zählung unten meint etwas anderes.</p>
          <div class="firm-counts">${welt.map(zahl).join("")}</div>
          ${je.length ? `<h4>In welchen Ländern sitzen sie?</h4><p class="sub">${U.esc(je[0].was)} (${U.esc(je[0].jahr)}), ohne Industrieroboter-Hersteller · ${U.link(je[0].quelle, "IFR ↗")}</p><div id="fland-chart"></div>` : ""}
          ${rest.length ? `<details class="table-view"><summary>🔎 Alle weiteren Zählungen (${rest.length})</summary><table class="simple"><tr><th>Land</th><th>Zahl</th><th>Was wurde gezählt?</th><th>Quelle</th></tr>${rest.map(x => `<tr><td>${U.esc(x.land || "Welt")}</td><td class="n">${x.mindestens ? "über " : ""}${U.esc(U.num(x.zahl, 0))}</td><td><b>${U.esc(x.was)}</b> (${U.esc(x.jahr)})<br>${U.esc(x.erklaerung || "")}</td><td>${U.link(x.quelle, x.herausgeber)}</td></tr>`).join("")}</table></details>` : ""}
          ${(w.markt || []).length ? `<details class="table-view"><summary>💰 Wie groß ist der Markt?</summary><table class="simple"><tr><th>Jahr</th><th>Betrag</th><th>Was</th><th>Quelle</th></tr>${w.markt.map(m => `<tr><td>${U.esc(m.jahr)}</td><td class="n">${m.schaetzung ? "ca. " : ""}${U.esc(U.num(m.betrag_mrd))} Mrd. ${U.esc(m.waehrung)}</td><td>${U.esc(m.was)}</td><td>${U.link(m.quelle, m.herausgeber)}</td></tr>`).join("")}</table></details>` : ""}
        </div>` : ""}
      </section>

      <section class="section" id="firmenliste">
        <div class="section-head"><div><div class="eyebrow">Tabelle</div><h2>Umsatz pro Jahr</h2></div>
          <p>Klick auf eine Spalte = sortieren. Klick auf eine Firma = alle Infos.</p></div>
        <div class="toolbar">
          <input class="search" id="fq" placeholder="🔎 Firma, Land oder Produkt suchen…" value="${U.esc(P.q)}">
          <select class="sel" id="fland" aria-label="Land"><option value="">🌍 Alle Länder</option>${Object.keys(laender).sort((a, b) => laender[b] - laender[a] || a.localeCompare(b)).map(l => `<option ${l === P.land ? "selected" : ""} value="${U.esc(l)}">${U.esc(l)} (${laender[l]})</option>`).join("")}</select>
          <div class="chips" id="fcur">${[["eur", "€ Euro"], ["usd", "$ Dollar"]].map(([k, l]) => `<button class="chip ${k === P.cur ? "on" : ""}" data-v="${k}">${l}</button>`).join("")}</div>
          <div class="chips" id="fart">${[["alle", "Alle"], ["rein", "Nur Roboter-Firmen"], ["teil", "Große Konzerne"]].map(([k, l]) => `<button class="chip ${k === P.art ? "on" : ""}" data-v="${k}">${l}</button>`).join("")}</div>
          <div class="chips" id="fber">${bereiche.map(b => `<button class="chip ${b === P.bereich ? "on" : ""}" data-v="${U.esc(b)}">${ICON[b] || "◎"} ${U.esc(b)} <b>${b === "Alle" ? list.length : list.filter(f => f.bereich === b).length}</b></button>`).join("")}</div>
        </div>
        <div class="panel table-wrap"><table class="tech firm" id="ftbl"></table></div>
        <div style="text-align:center;margin-top:14px"><button class="chip" id="fmore"></button></div>
        <p class="source">🏢 = Zahl für den ganzen Konzern, nicht nur für Roboter (zählt darum nicht in der Reihenfolge) · Universal Robots und MiR stecken auch in der Zahl von Teradyne Robotics · ≈ = ungefähre oder ungeprüfte Zahl · Umgerechnet mit dem Durchschnittskurs des Jahres · Jahr = Ende des Geschäftsjahres</p>
      </section>

      <section class="section">
        <div class="panel"><h3 style="margin-top:0">🏆 Die größten nach Roboter-Umsatz</h3>
          <p class="sub">Neueste veröffentlichte Zahl jeder Firma. Bei Konzernen zählt nur die Robotersparte. Die Auswahl oben gilt auch hier.</p><div id="fcmp"></div></div>
      </section>
      <footer class="foot">Stand ${U.esc(U.date(window.ROBOT_FIRMEN_STAND || ""))} · Quellen im Info-Fenster jeder Firma · Daten ohne Gewähr</footer>
    </div>`;

    if (je.length) Charts.hbar(view.querySelector("#fland-chart"), je.map(x => ({ label: x.land, value: x.zahl })), { digits: 0, labelW: 130, width: 900, labelHead: "Land", valueHead: "Firmen", title: "Roboter-Hersteller je Land" });
    view.querySelector("#fq").addEventListener("input", e => { P.q = e.target.value; draw(); });
    view.querySelector("#fland").addEventListener("change", e => { P.land = e.target.value; draw(); });
    [["#fcur", "cur"], ["#fart", "art"], ["#fber", "bereich"]].forEach(([s, k]) => view.querySelector(s).addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      P[k] = b.dataset.v;
      view.querySelectorAll(s + " .chip").forEach(c => c.classList.toggle("on", c === b));
      draw();
    }));
    view.querySelector("#fmore").addEventListener("click", () => { P.all = !P.all; draw(); });
    view.querySelector("#ftbl").addEventListener("click", e => {
      const th = e.target.closest("th");
      if (th) {
        const c = cols().find(x => x.k === th.dataset.k);
        if (P.sort === c.k) P.dir *= -1; else { P.sort = c.k; P.dir = c.txt ? 1 : -1; }
        draw(); return;
      }
      const tr = e.target.closest("tr[data-id]"); if (tr) open(tr.dataset.id);
    });
    view.querySelector("#ftbl").addEventListener("keydown", e => { const tr = e.target.closest("tr[data-id]"); if (tr && e.key === "Enter") open(tr.dataset.id); });
    draw();
  };
  P.unmount = function () { };

  // Grobe Antwort: Service-Roboter-Hersteller + Industrieroboter-Hersteller (eigene Rechnung, gerundet)
  function kern(welt) {
    const sv = welt.find(x => /^Hersteller von Service-Robotern/.test(x.was)), ind = welt.find(x => /^Hersteller von Industrierobotern/.test(x.was));
    if (!sv || !ind) return "";
    return `<p class="firm-kern">Grob <b>${U.esc(U.num(Math.round((sv.zahl + ind.zahl) / 100) * 100, 0))}</b> Firmen bauen selbst Roboter.
      <small>Eigene Rechnung: ${U.esc(U.num(sv.zahl, 0))} für Service-Roboter (${sv.jahr}) + knapp ${U.esc(U.num(ind.zahl, 0))} für Industrieroboter (${ind.jahr}). Manche Firmen können doppelt sein.</small></p>`;
  }

  const zahl = x => `<div class="fc"><div class="v">${/Obergrenze/.test(x.was) ? "unter " : x.mindestens ? "über " : ""}${U.esc(U.num(x.zahl, 0))}</div>
    <div class="l"><b>${x.land ? U.esc(x.land) + ": " : ""}${U.esc(x.was.replace(" (Obergrenze)", ""))}</b> (${U.esc(x.jahr)})<br>${U.esc(x.erklaerung || "")} ${U.link(x.quelle, "Quelle ↗")}</div></div>`;

  function draw() {
    const cs = cols(), col = cs.find(c => c.k === P.sort) || cs[3];
    const list = rows().sort((a, b) => {
      const x = col.get(a), y = col.get(b);
      if (x == null && y == null) return a.name.localeCompare(b.name);
      if (x == null) return 1;
      if (y == null) return -1;
      return (col.txt ? String(x).localeCompare(String(y)) : x - y) * P.dir;
    });
    const shown = P.all ? list : list.slice(0, SHOW);
    document.getElementById("ftbl").innerHTML = `<thead><tr>${cs.map(c => `<th data-k="${c.k}" class="${c.k === P.sort ? "sorted" : ""}">${U.esc(c.l)}${c.k === P.sort ? (P.dir > 0 ? " ▲" : " ▼") : ""}</th>`).join("")}</tr></thead>
      <tbody>${shown.map((f, i) => `<tr data-id="${U.esc(f.id)}" tabindex="0">${cs.map(c => `<td class="${c.k === "name" ? "name" : ""}">${c.k === "name" ? `<small class="nr">${i + 1}</small> ` : ""}${cell(f, c)}</td>`).join("")}</tr>`).join("")
        || `<tr><td colspan="${cs.length}" style="text-align:center;color:var(--text-muted)">${F().length ? "Keine Firma gefunden." : "Die Firmen-Daten werden gerade gesammelt."}</td></tr>`}</tbody>`;
    const more = document.getElementById("fmore");
    more.hidden = list.length <= SHOW;
    more.textContent = P.all ? "▲ Weniger zeigen" : `▼ Alle ${list.length} Firmen zeigen`;
    const top = list.filter(f => wert(f) != null).sort((a, b) => wert(b) - wert(a)).slice(0, 20);
    const box = document.getElementById("fcmp");
    if (!top.length) { box.innerHTML = `<p class="sub">Für diese Auswahl gibt es keine veröffentlichten Umsätze.</p>`; return; }
    Charts.hbar(box, top.map(f => ({ label: f.name, value: wert(f), sub: `${f.land} · ${letzter(f).jahr}${letzter(f).schaetzung ? " · ungefähr" : ""}`, onClick: () => open(f.id) })),
      { unit: "Mio. " + sym(), digits: 0, labelW: 190, width: 900, labelHead: "Firma", valueHead: "Umsatz (Mio. " + sym() + ")", title: "Größte Roboter-Firmen nach Umsatz" });
  }

  const betrag = (u, konzern) => u ? `${konzern ? `<span class="konz" title="Zahl für den ganzen Konzern">🏢 ` : ""}${u.schaetzung ? "≈ " : ""}${U.esc(mio(val(u)))}${konzern ? "</span>" : ""}` : null;

  function cell(f, c) {
    const konzern = reihe(f).art === "konzern";
    if (c.k === "name") return `${ICON[f.bereich] || ""} ${U.esc(f.name)}`;
    if (c.k === "umsatz") { const u = letzter(f); return u ? `<b>${betrag(u, konzern)}</b> <small>${u.jahr}</small>` : U.LOCK_SHORT; }
    if (c.y) return betrag(jahr(f, c.y), konzern) || `<span class="nix">–</span>`;
    if (c.k === "gewinn") return f.gewinn ? `${f.robotik_anteil === "teil" ? `<span title="Zahl für den ganzen Konzern">🏢</span> ` : ""}<span class="${f.gewinn.betrag < 0 ? "minus" : ""}">${U.esc(mio(val(f.gewinn)))}</span> <small>${f.gewinn.jahr}</small>` : `<span class="nix">–</span>`;
    if (c.k === "geld") return f.finanzierung ? U.esc(mio(val(f.finanzierung))) : `<span class="nix">–</span>`;
    if (c.k === "mitarbeiter") return f.mitarbeiter == null ? `<span class="nix">–</span>` : U.esc(U.num(f.mitarbeiter, 0));
    if (c.k === "status") return U.esc(STATUS[f.status] || f.status);
    const v = c.get(f);
    return v == null ? `<span class="nix">–</span>` : U.esc(v);
  }

  /* ---------- Info-Fenster einer Firma ---------- */
  function open(id) {
    const f = byId(id); if (!f) return;
    const m = document.getElementById("modal"), r = reihe(f), konzern = r.art === "konzern";
    const rs = (f.robot_ids || []).map(U.byId).filter(Boolean);
    const orig = u => `${U.num(u.betrag)} Mio. ${u.waehrung}`;
    const fact = (l, v) => `<div><small>${l}</small><b>${v == null || v === "" ? "–" : v}</b></div>`;
    const quellen = [...new Set([...(f.quellen || []), ...(f.umsaetze || []).map(u => u.quelle), f.gewinn && f.gewinn.quelle, f.finanzierung && f.finanzierung.quelle, f.bewertung && f.bewertung.quelle].filter(U.safeUrl))];
    const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } };
    m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="${U.esc(f.name)}">
      <button class="close" aria-label="Schließen">✕</button>
      <div class="eyebrow">${ICON[f.bereich] || ""} ${U.esc(f.bereich)} · ${f.robotik_anteil === "rein" ? "Roboter-Firma" : "Konzern mit Robotern"}</div>
      <h2 style="font-family:var(--font-head);margin:6px 0 2px;font-size:28px">${U.esc(f.name)}</h2>
      <div style="color:var(--text-muted)">📍 ${U.esc([f.stadt, f.land].filter(Boolean).join(", "))} · ${U.esc(STATUS[f.status] || f.status)}</div>
      ${f.kurz ? `<p style="color:var(--text-secondary)">${U.esc(f.kurz)}</p>` : ""}
      <div class="ev-facts">
        ${fact("Gegründet", U.esc(f.gegruendet))}
        ${fact("Mitarbeiter" + (f.mitarbeiter_jahr ? " (" + U.esc(f.mitarbeiter_jahr) + ")" : ""), f.mitarbeiter == null ? null : U.esc(U.num(f.mitarbeiter, 0)))}
        ${fact("Gehört zu", U.esc(f.eigentuemer))}
        ${fact("Börse", U.esc(f.boerse))}
        ${fact((f.gewinn && f.gewinn.betrag < 0 ? "Verlust" : "Gewinn") + (f.robotik_anteil === "teil" ? " (ganzer Konzern)" : ""), f.gewinn ? `${U.esc(mio(val(f.gewinn)))} (${f.gewinn.jahr})` : null)}
        ${fact("Investoren-Geld", f.finanzierung ? `${U.esc(mio(val(f.finanzierung)))}${f.finanzierung.jahr ? " (" + f.finanzierung.jahr + ")" : ""}` : null)}
        ${fact("Firmenwert", f.bewertung ? `${U.esc(mio(val(f.bewertung)))}${f.bewertung.jahr ? " (" + f.bewertung.jahr + ")" : ""}` : null)}
        ${fact("Produkte", U.esc(f.produkte))}
      </div>
      <h3 style="margin:20px 0 8px">💰 Umsatz pro Jahr${konzern ? " <small>(ganzer Konzern, nicht nur Roboter)</small>" : f.robotik_anteil === "teil" ? " <small>(nur Robotersparte)</small>" : ""}</h3>
      ${r.list.length ? `<div id="fumsatz"></div><details class="table-view"><summary>Zahlen in der Original-Währung</summary><table class="simple">${(f.umsaetze || []).map(u => `<tr><td>${u.jahr}</td><td>${u.art === "robotik" ? "nur Roboter" : "ganze Firma"}</td><td class="n">${u.schaetzung ? "≈ " : ""}${U.esc(orig(u))}</td><td>${U.link(u.quelle, "Quelle ↗")}</td></tr>`).join("")}</table></details>`
        : `<p>${U.LOCK_SHORT} Diese Firma veröffentlicht ihren Umsatz nicht.</p>`}
      ${f.hinweis ? `<p class="source">ℹ️ ${U.esc(f.hinweis)}</p>` : ""}
      ${rs.length ? `<h3 style="margin:18px 0 8px">🤖 Roboter dieser Firma</h3><div class="chips">${rs.map(x => `<button class="chip" data-robot="${U.esc(x.id)}">${U.TYPE_ICON[x.typ] || "🤖"} ${U.esc(x.name)} · Profil →</button>`).join("")}</div>` : ""}
      ${U.safeUrl(f.website) ? `<p>${U.link(f.website, "🌐 Webseite der Firma ↗")}</p>` : ""}
      ${quellen.length ? `<p class="source">Quellen: ${quellen.map(q => U.link(q, host(q))).join(" · ")}</p>` : ""}
    </div>`;
    m.hidden = false;
    const box = document.getElementById("fumsatz");
    if (box) Charts.hbar(box, r.list.map(u => ({ label: String(u.jahr), value: val(u), sub: (u.schaetzung ? "ungefähr · " : "") + orig(u) })),
      { unit: "Mio. " + sym(), digits: r.list.some(u => val(u) < 100) ? 1 : 0, labelW: 60, width: 640, labelHead: "Jahr", valueHead: "Umsatz", title: "Umsatz pro Jahr " + f.name });
    const close = () => { m.hidden = true; m.innerHTML = ""; document.removeEventListener("keydown", onKey); };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    m.onclick = e => {
      const rb = e.target.closest("[data-robot]"); if (rb) { document.removeEventListener("keydown", onKey); U.openRobot(rb.dataset.robot); return; }
      if (e.target === m || e.target.closest(".close")) close();
    };
  }

  function globe() {
    const g = {};
    F().filter(f => f.lat != null && f.lon != null).forEach(f => { const k = Math.round(f.lat) + "|" + Math.round(f.lon); (g[k] = g[k] || []).push(f); });
    World.set({
      points: Object.values(g).map(l => ({ lat: l[0].lat, lng: l[0].lon, alt: 0.02 + l.length * 0.015, rad: 0.45, color: AQUA, firmen: l,
        tip: World.tip(U.esc([l[0].stadt, l[0].land].filter(Boolean).join(", ")), l.map(f => `${ICON[f.bereich] || ""} ${U.esc(f.name)}`).join("<br>")) })),
      labels: [], html: []
    });
    World.onPoint = d => { if (d.firmen && d.firmen.length === 1) open(d.firmen[0].id); else World.fly(d.lat, d.lng, 0.9); };
  }

  P.open = open;
  window.PageFirmen = P;
})();
