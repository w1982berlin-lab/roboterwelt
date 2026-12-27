/* Seite 1: Top-Roboter nach Formen + Lebensqualität (wo Menschen am besten leben) */
(function () {
  const P = { layer: "index" };
  const ORANGE = "#e76624", AQUA = "#00a888";

  const FORMS = [
    { typ: "Humanoid", titel: "Humanoide", icon: "🤖",
      text: "Menschenähnlich: Kopf, Rumpf, zwei Arme und meist zwei Beine. Sie sollen dort arbeiten, wo alles für Menschen gebaut ist – Treppen, Werkzeuge, Regale, Autofabriken.",
      merkmale: ["20–80 Gelenke (DoF)", "Hände mit Fingern", "lernen per KI & Video"] },
    { typ: "Vierbeiner", titel: "Vierbeiner", icon: "🐕",
      text: "Laufen auf vier Beinen wie ein Hund – sehr stabil im Gelände, auf Treppen und Baustellen. Typische Jobs: Inspektion, Messen, Überwachen, Rettung.",
      merkmale: ["sehr geländegängig", "Sensoren & Kameras", "teils wasserdicht"] },
    { typ: "Industrie", titel: "Industrie & Cobots", icon: "🦾",
      text: "Roboterarme mit 6–7 Gelenken. Cobots arbeiten ohne Schutzzaun direkt neben Menschen; mobile Varianten fahren selbst durchs Lager.",
      merkmale: ["sehr präzise", "Traglast bis 30+ kg", "seit Jahren in Serie"] },
    { typ: "Service", titel: "Service & Haushalt", icon: "🛎️",
      text: "Roboter für Zuhause und Dienstleistungen – vom Saugroboter mit Greifarm bis zum Liefer- und Empfangsroboter.",
      merkmale: ["für Wohnungen", "günstig", "selbstständig"] },
    { typ: "Medizin", titel: "Medizin", icon: "⚕️",
      text: "Chirurgie-Roboter: Ein Arzt steuert feine Instrumente an mehreren Armen – ruhiger und präziser als die menschliche Hand.",
      merkmale: ["mehrere Instrumenten-Arme", "3D-Sicht für den Arzt", "Force Feedback"] }
  ];

  const LAYERS = [
    { id: "index", l: "⭐ Lebensqualität", note: "Gesamt-Index aus Glück, Einkommen, wenig Steuern, Gesundheit, Sicherheit und Arbeit – gewichtet nach deinen Reglern unten." },
    { id: "glueck", l: "😊 Glück", note: "Lebenszufriedenheit 0–10 (World Happiness Report)." },
    { id: "einkommen", l: "💶 Einkommen", note: "Wirtschaftsleistung pro Kopf, kaufkraftbereinigt." },
    { id: "abgaben", l: "🧾 Steuern & Abgaben", note: "Steuern + Sozialabgaben eines Durchschnittsverdieners (OECD-Länder). Heller = weniger Abgaben." },
    { id: "lebenserwartung", l: "❤️ Lebenserwartung", note: "Lebenserwartung bei Geburt in Jahren." },
    { id: "frieden", l: "🕊️ Sicherheit", note: "Global Peace Index – heller = friedlicher und sicherer." },
    { id: "dichte", l: "🦾 Roboterdichte", note: "Säulenhöhe = Industrieroboter pro 10.000 Beschäftigte (IFR)." },
    { id: "hersteller", l: "🏭 Roboter-Hersteller", note: "Punkte = Sitz der Hersteller, Höhe = Anzahl Roboter. Klick = Details." }
  ];
  const LQ_LAYERS = ["index", "glueck", "einkommen", "abgaben", "lebenserwartung", "frieden"];

  P.mount = function (view) {
    document.body.className = "globe-right";
    World.shift(0.17);
    const list = U.ranked();
    const champ = list[0];
    const rankOf = Object.fromEntries(list.map(x => [x.r.id, x]));
    const forms = FORMS.filter(f => U.ROBOTS.some(r => r.typ === f.typ));

    view.innerHTML = `
    <div class="page enter">
      <section class="hero">
        <div class="hero-col">
          <div class="eyebrow">Die Welt der Roboter · ${U.ROBOTS.length} Roboter · ${forms.length} Formen</div>
          <h1>Die besten Roboter der Welt</h1>
          <p class="lead">Automatisch gerankt nach Technik, KI, Reife und Verfügbarkeit – mit echten Fotos, Videos und Datenblättern. Der Globus zeigt, wo Menschen am besten leben.</p>
          ${champ ? championCard(champ) : '<div class="panel">Noch keine Roboter-Daten geladen.</div>'}
          ${classWinners(list, champ)}
          <div class="interactive">
            <div class="eyebrow" style="margin-bottom:8px">Globus zeigt</div>
            <div class="chips" id="layerChips">${LAYERS.map(l => `<button class="chip ${l.id === P.layer ? "on" : ""}" data-layer="${l.id}">${l.l}</button>`).join("")}</div>
            <div class="legend-note" id="layerNote"></div>
            <div class="ramp-legend" id="rampLegend"></div>
          </div>
          <div class="scroll-hint">▼ ROBOTER NACH FORMEN</div>
        </div>
      </section>

      <section class="section" id="formen">
        <div class="section-head">
          <div><div class="eyebrow">Katalog</div><h2>Roboter nach Formen</h2></div>
          <p>Jede Form erklärt – mit 3D-Ansicht. Auf jeder Karte: 📷 echtes Foto, 🎬 Video, 🧊 3D-Modell. Fotos nur mit freier Lizenz (Wikimedia Commons).</p>
        </div>
        <nav class="form-nav chips">${forms.map(f => `<a class="chip" href="#" data-jump="form-${f.typ}">${f.icon} ${f.titel} <b>${U.ROBOTS.filter(r => r.typ === f.typ).length}</b></a>`).join("")}
          <a class="chip" href="#" data-jump="lebensqualitaet">🌍 Lebensqualität</a></nav>
        ${forms.map(f => formSection(f, rankOf)).join("")}
      </section>

      <section class="section" id="lebensqualitaet">
        <div class="section-head">
          <div><div class="eyebrow">Wo Menschen am besten leben</div><h2>Lebensqualität weltweit</h2></div>
          <p>Wo verdient man am meisten, wo zahlt man die wenigsten Steuern, wo sind die Menschen am glücklichsten und sichersten? Deutschland ist zum Vergleich orange markiert.</p>
        </div>
        <div id="lqHost"></div>
      </section>
      <footer class="foot">RoboterWelt · Daten aus öffentlichen Quellen · Bewertungen sind redaktionelle Einschätzungen · Fotos: Wikimedia Commons (Autor + Lizenz am Bild) · 🔒 = vom Hersteller nicht veröffentlicht</footer>
    </div>`;

    const root = view.firstElementChild;
    U.bindMedia(root);
    root.addEventListener("click", e => {
      const j = e.target.closest("[data-jump]");
      if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" }); return; }
      if (e.target.closest("a, input, .media-tabs, canvas")) return;
      const o = e.target.closest("[data-open]"); if (o) { U.openRobot(o.dataset.open); return; }
      const c = e.target.closest(".card[data-id], .champion[data-id]"); if (c) U.openRobot(c.dataset.id);
    });
    root.addEventListener("keydown", e => {
      const c = e.target.closest(".card[data-id]");
      if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); U.openRobot(c.dataset.id); }
    });
    root.querySelector("#layerChips").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (b) setLayer(b.dataset.layer, true);
    });

    U.tilt(root);
    Robot3D.attach(root);

    LQmod.render(root.querySelector("#lqHost"), (r, k) => {
      if (!r) return;
      if (k && LQ_LAYERS.includes(k)) setLayer(k, false);
      else if (!LQ_LAYERS.includes(P.layer)) setLayer("index", false);
      World.setSpin(false);
      World.fly(r.lat, r.lon, 1.3);
    });
    LQmod.onWeights = () => { if (P.layer === "index") setLayer("index", false); };
    setLayer(P.layer, true);
  };

  P.unmount = function () { LQmod.onWeights = null; World.setSpin(true); };

  /* ---------- Bausteine ---------- */
  function championCard(x) {
    const r = x.r;
    const specs = [["hoehe_cm", "cm"], ["gewicht_kg", "kg"], ["dof", "DoF"], ["nutzlast_kg", "kg Last"]]
      .map(([k, u]) => U.spec(r, k) != null ? `<span>${U.esc(U.num(U.spec(r, k)))} ${u}</span>` : "").join("");
    return `<div class="panel champion interactive" data-id="${U.esc(r.id)}" style="cursor:pointer" title="Details öffnen">
      <div class="crown">👑 PLATZ 1 · BESTER ROBOTER</div>
      ${U.mediaBlock(r, { big: true })}
      <div class="champion-body">
        <div>
          <h2>${U.esc(r.name)}</h2>
          <div class="maker">${U.esc(r.hersteller)} · ${U.esc(r.land)}</div>
          <div class="badges"><span class="badge status-${U.esc(r.status)}">${U.esc(r.status)}</span><span class="badge">${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.typ)}</span></div>
          <div class="mini-specs">${specs}</div>
        </div>
        ${U.scoreRing(x.s)}
      </div>
      <div style="font-size:13px;color:var(--text-secondary)">${U.esc(r.neu || r.kurz || "")}</div>
      <div class="card-links">${U.mediaLinks(r)}</div>
    </div>`;
  }

  function classWinners(list, champ) {
    const seen = new Set(), out = [];
    list.forEach(x => { if (!seen.has(x.r.typ)) { seen.add(x.r.typ); if (!champ || x.r.id !== champ.r.id) out.push(x); } });
    if (!out.length) return "";
    return `<div class="interactive"><div class="eyebrow" style="margin-bottom:8px">Beste je Form</div>
      <div class="chips">${out.map(x => `<button class="chip" data-open="${U.esc(x.r.id)}" title="${U.esc(x.r.hersteller)}">${U.TYPE_ICON[x.r.typ] || ""} <span style="color:var(--text-muted)">${U.esc(x.r.typ)}:</span> ${U.esc(x.r.name)} <b>${x.s}</b></button>`).join("")}</div></div>`;
  }

  function formSection(f, rankOf) {
    const robots = U.ROBOTS.filter(r => r.typ === f.typ).sort((a, b) => U.score(b) - U.score(a));
    const best = robots.find(r => r.status !== "Eingestellt") || robots[0];
    const withPhoto = robots.filter(r => U.media(r.id).bilder.length).length;
    const withVideo = robots.filter(r => U.media(r.id).videos.length).length;
    return `<div class="form-block" id="form-${U.esc(f.typ)}">
      <div class="form-head panel">
        <div class="form-3d r3d-stage"><canvas class="r3d" data-r3d="${U.esc(best.id)}" aria-label="So sieht die Form ${U.esc(f.titel)} aus"></canvas>
          <div class="r3d-cap"><span>So sieht die Form aus</span><span class="sym">symbolisch · ziehen = drehen</span></div></div>
        <div class="form-text">
          <div class="eyebrow">${f.icon} Form</div>
          <h3>${U.esc(f.titel)} <span class="count">${robots.length}</span></h3>
          <p>${U.esc(f.text)}</p>
          <div class="badges">${f.merkmale.map(m => `<span class="badge">${U.esc(m)}</span>`).join("")}</div>
          <div class="form-stats">
            <div><b>${U.esc(best.name)}</b><small>Bester dieser Form (${U.score(best)} Pkt.)</small></div>
            <div><b>${withPhoto}/${robots.length}</b><small>mit echtem Foto</small></div>
            <div><b>${withVideo}/${robots.length}</b><small>mit Video</small></div>
          </div>
        </div>
      </div>
      <div class="rank-grid">${robots.map(r => rankCard(r, rankOf[r.id])).join("")}</div>
    </div>`;
  }

  function rankCard(r, x) {
    const s = U.score(r), rank = x ? x.rank : null, b = r.bewertung || {};
    const spec = (k, u) => U.spec(r, k) != null ? `<b>${U.esc(U.num(U.spec(r, k)))}</b><small>${u}</small>` : `<b class="lk">🔒</b><small>${u}</small>`;
    const news = U.newsFor(r.id);
    return `<article class="card ${rank && rank <= 3 ? "top3" : ""}" data-id="${U.esc(r.id)}" tabindex="0">
      <div class="shine"></div>
      ${rank ? `<div class="rank" title="Platz ${rank} von allen">#${rank}</div>` : ""}
      ${U.mediaBlock(r)}
      <div class="badges"><span class="badge">${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.typ)}</span><span class="badge status-${U.esc(r.status)}">${U.esc(r.status)}</span></div>
      <h4>${U.esc(r.name)}</h4>
      <p class="maker">${U.esc(r.hersteller)}<br><span class="where">📍 ${U.esc(r.stadt ? r.stadt + ", " : "")}${U.esc(r.land)} · seit ${U.esc((r.vorgestellt || "").slice(0, 4))}</span></p>
      <div class="scorebar"><div class="track"><div class="fill" style="width:${s}%"></div></div><b>${s}</b></div>
      <div class="spec-row">
        <div>${spec("hoehe_cm", "cm")}</div><div>${spec("gewicht_kg", "kg")}</div><div>${spec("dof", "DoF")}</div><div>${spec("nutzlast_kg", "kg Last")}</div>
      </div>
      <div class="mini-ratings">
        ${[["technik", "Technik"], ["ki", "KI"], ["reife", "Reife"], ["verfuegbarkeit", "Verfügb."]].map(([k, l]) =>
          `<div><span>${l}</span><i><em style="width:${(Number(b[k]) || 0) * 10}%"></em></i><span>${U.esc(b[k] ?? "–")}</span></div>`).join("")}
      </div>
      <div class="price">${r.preis_usd != null ? "💰 Preis: <b>" + U.esc(U.money(r.preis_usd)) + "</b>" : '<span class="lock">🔒 Preis nicht öffentlich</span>'}</div>
      ${r.kurz ? `<p class="kurz">${U.esc(r.kurz)}</p>` : ""}
      ${r.neu ? `<p class="neu">⚡ ${U.esc(r.neu)}</p>` : ""}
      ${news.length ? `<div class="latest"><p>📰 <span>${U.esc(U.ago(news[0].datum))}:</span> ${U.esc(news[0].titel)}</p></div>` : ""}
      <div class="card-links">${U.mediaLinks(r)}</div>
      <div class="card-foot"><span>🔓 ${U.openness(r)} % Daten</span><span>📰 ${news.length} News</span><span class="more">Details →</span></div>
    </article>`;
  }

  /* ---------- Globus-Ebenen ---------- */
  function setLayer(id, fly) {
    P.layer = id;
    document.querySelectorAll("#layerChips .chip").forEach(c => c.classList.toggle("on", c.dataset.layer === id));
    const L = LAYERS.find(l => l.id === id) || LAYERS[0];
    const note = document.getElementById("layerNote"), legend = document.getElementById("rampLegend");
    if (!note) return;
    note.textContent = L.note;
    const champ = U.ranked()[0];
    const html = champ && champ.r.lat != null ? [champMarker(champ)] : [];
    World.clear();

    if (id === "dichte") {
      legend.innerHTML = "";
      const max = Math.max(...U.DENSITY.map(d => d.dichte), 1);
      World.set({
        points: U.DENSITY.map(d => ({ lat: d.lat, lng: d.lon, alt: d.dichte / max * 0.2, rad: 1.0, color: ORANGE,
          tip: World.tip(d.land, `${U.num(d.dichte, 0)} Roboter pro 10.000 Beschäftigte (${U.esc(d.jahr)})`) })),
        labels: U.DENSITY.map(d => ({ lat: d.lat, lng: d.lon, text: d.land, size: 1.1, alt: d.dichte / max * 0.2 + 0.01 })),
        html
      });
      if (fly) World.fly(38, 60, 2.4);
    } else if (id === "hersteller") {
      legend.innerHTML = "";
      const groups = groupByPlace(U.ROBOTS);
      World.set({
        points: groups.map(g => ({ lat: g.lat, lng: g.lon, alt: 0.03 + g.items.length * 0.03, rad: 0.5, color: AQUA, items: g.items,
          tip: World.tip(g.place, g.items.map(r => `${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.name)} – <b>${U.score(r)}</b> Pkt. · ${U.esc(r.status)}`).join("<br>")) })),
        labels: groups.map(g => ({ lat: g.lat, lng: g.lon, text: [...new Set(g.items.map(r => r.hersteller))].join(", "), size: 0.8, alt: 0.04 + g.items.length * 0.03 })),
        html
      });
      World.onPoint = d => { if (d.items && d.items.length === 1) U.openRobot(d.items[0].id); else World.fly(d.lat, d.lng, 0.9); };
      if (fly) World.fly(35, 10, 2.6);
    } else {
      if (!LQmod.ROWS.length) { note.textContent = "Die Daten zur Lebensqualität werden gerade recherchiert …"; legend.innerHTML = ""; World.set({ html }); return; }
      World.set({ polygons: LQmod.polygons(id), html });
      World.onPolygon = d => { if (d.row) { World.setSpin(false); World.fly(d.row.lat, d.row.lon, 1.3); } };
      const m = LQmod.M[id];
      legend.innerHTML = `<span>schlechter</span>
        <i style="background:linear-gradient(90deg, ${LQmod.RAMP.join(",")})"></i>
        <span>besser${m && m.better === "niedrig" ? " (weniger)" : ""}</span>
        <span class="nodata"><i></i> keine Daten</span>`;
      if (fly) World.fly(35, 15, 2.3);
    }
  }

  function champMarker(x) {
    const el = document.createElement("div");
    el.innerHTML = `<div style="transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer;text-align:center;font:600 12px Inter,sans-serif;color:#ffd36b;text-shadow:0 0 10px #000">
      <div style="font-size:22px;filter:drop-shadow(0 0 8px #ffd36b)">👑</div>Nr. 1: ${U.esc(x.r.name)}</div>`;
    el.addEventListener("click", () => U.openRobot(x.r.id));
    return { lat: x.r.lat, lng: x.r.lon, alt: 0.06, el };
  }

  function groupByPlace(robots) {
    const m = new Map();
    robots.forEach(r => {
      if (r.lat == null || r.lon == null) return;
      const k = r.lat.toFixed(1) + "," + r.lon.toFixed(1);
      if (!m.has(k)) m.set(k, { lat: r.lat, lon: r.lon, place: (r.stadt ? r.stadt + ", " : "") + r.land, items: [] });
      m.get(k).items.push(r);
    });
    return [...m.values()];
  }

  window.PageTop = P;
})();
