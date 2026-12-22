/* Seite 1: Top-Roboter – der beste steht immer ganz oben + "Wo Menschen leben" */
(function () {
  const P = { layer: "menschen", filter: "Alle" };
  const BLUE = "#338ced", ORANGE = "#e76624", AQUA = "#00a888";

  P.mount = function (view) {
    document.body.className = "globe-right";
    World.shift(0.17);
    const list = U.ranked();
    const champ = list[0];
    const types = ["Alle"].concat([...new Set(U.ROBOTS.map(r => r.typ))]);

    view.innerHTML = `
    <div class="page enter">
      <section class="hero">
        <div class="hero-col">
          <div class="eyebrow">Die Welt der Roboter · ${U.ROBOTS.length} Roboter erfasst</div>
          <h1>Die besten Roboter der Welt</h1>
          <p class="lead">Automatisch gerankt nach Technik, KI, Reife und Verfügbarkeit. Der Globus zeigt, wo die Menschen leben – und wo Roboter arbeiten.</p>
          ${champ ? championCard(champ) : '<div class="panel">Noch keine Roboter-Daten geladen.</div>'}
          ${classWinners(list, champ)}
          <div class="interactive">
            <div class="chips" id="layerChips">
              ${chip("menschen", BLUE, "Wo Menschen leben")}
              ${chip("dichte", ORANGE, "Wo Roboter arbeiten")}
              ${chip("hersteller", AQUA, "Wo Roboter gebaut werden")}
            </div>
            <div class="legend-note" id="layerNote"></div>
          </div>
          <div class="scroll-hint">▼ RANGLISTE</div>
        </div>
      </section>

      <section class="section" id="rangliste">
        <div class="section-head">
          <div><div class="eyebrow">Rangliste</div><h2>Alle Roboter nach Punkten</h2></div>
          <p>Punkte = Technik 30 % + KI 30 % + Reife 20 % + Verfügbarkeit 20 %. Ändern sich die Daten, rückt der Beste automatisch nach oben.</p>
        </div>
        <div class="chips" id="typeChips" style="margin-bottom:18px">
          ${types.map(t => `<button class="chip ${t === P.filter ? "on" : ""}" data-t="${U.esc(t)}">${U.TYPE_ICON[t] || "◎"} ${U.esc(t)}</button>`).join("")}
        </div>
        <div class="rank-grid" id="rankGrid"></div>
      </section>

      <section class="section">
        <div class="section-head">
          <div><div class="eyebrow">Grafiken</div><h2>Wo Menschen leben – wo Roboter sind</h2></div>
          <p>Klick auf eine Zeile – der Globus fliegt dorthin.</p>
        </div>
        <div class="stats" id="stats"></div>
        <div class="chart-grid">
          <div class="panel"><h3>Menschen nach Kontinent</h3><p class="sub">Milliarden Einwohner, 2025</p><div id="chCont"></div>
            <p class="source">Quelle: UN World Population Prospects 2024 (ca.-Werte)</p></div>
          <div class="panel"><h3>Die größten Städte der Welt</h3><p class="sub">Millionen Einwohner im Ballungsraum</p><div id="chCity"></div>
            <p class="source">Quelle: UN World Urbanization Prospects 2025</p></div>
          <div class="panel"><h3>Roboterdichte</h3><p class="sub">Industrieroboter pro 10.000 Beschäftigte in der Fertigung</p><div id="chDens"></div>
            <p class="source" id="densSrc"></p></div>
          <div class="panel"><h3>Wo die erfassten Roboter herkommen</h3><p class="sub">Anzahl Roboter nach Land des Herstellers</p><div id="chMaker"></div></div>
        </div>
      </section>
      <footer class="foot">RoboterWelt · Daten aus öffentlichen Quellen · Bewertungen sind redaktionelle Einschätzungen · 🔒 = vom Hersteller nicht veröffentlicht</footer>
    </div>`;

    // Champion
    const cc = view.querySelector(".champion");
    if (cc) cc.addEventListener("click", () => U.openRobot(champ.r.id));
    view.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => U.openRobot(b.dataset.open)));

    // Rangliste
    const drawGrid = () => {
      const grid = view.querySelector("#rankGrid");
      const rows = list.filter(x => (P.filter === "Alle" || x.r.typ === P.filter) && (P.filter !== "Alle" || x.rank > 1));
      grid.innerHTML = rows.map(rankCard).join("") || '<div class="panel">Keine Roboter in dieser Kategorie.</div>';
      grid.querySelectorAll(".card").forEach(c => {
        c.addEventListener("click", () => U.openRobot(c.dataset.id));
        c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); U.openRobot(c.dataset.id); } });
      });
      U.tilt(grid);
      Robot3D.attach(grid);
    };
    view.querySelector("#typeChips").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      P.filter = b.dataset.t;
      view.querySelectorAll("#typeChips .chip").forEach(c => c.classList.toggle("on", c === b));
      drawGrid();
    });
    drawGrid();

    // Globus-Ebenen
    view.querySelector("#layerChips").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      setLayer(b.dataset.layer, true);
    });
    setLayer(P.layer, true);

    drawStats(view, list);
    drawCharts(view);
    U.tilt(view.querySelector(".hero"), 6);
    Robot3D.attach(view.querySelector(".hero"));
  };

  P.unmount = function () { };

  /* ---------- Bausteine ---------- */
  function chip(id, color, label) {
    return `<button class="chip ${P.layer === id ? "on" : ""}" data-layer="${id}"><i class="swatch" style="background:${color}"></i>${label}</button>`;
  }

  function championCard(x) {
    const r = x.r;
    const specs = [["hoehe_cm", "cm"], ["gewicht_kg", "kg"], ["dof", "DoF"], ["nutzlast_kg", "kg Last"]]
      .map(([k, u]) => U.spec(r, k) != null ? `<span>${U.esc(U.num(U.spec(r, k)))} ${u}</span>` : "").join("");
    return `<div class="panel champion tilt interactive" style="cursor:pointer" title="Details öffnen">
      <div class="crown">👑 PLATZ 1 · BESTER ROBOTER</div>
      <div class="r3d-stage big"><canvas data-r3d="${U.esc(r.id)}" data-big aria-label="3D-Modell ${U.esc(r.name)}"></canvas>
        <div class="r3d-cap">${Robot3D.caption(r)}<span class="sym">symbolisches 3D-Modell · ziehen = drehen</span></div></div>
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
    </div>`;
  }

  // Bester Roboter je Kategorie (Humanoid, Vierbeiner, ...)
  function classWinners(list, champ) {
    const seen = new Set(), out = [];
    list.forEach(x => { if (!seen.has(x.r.typ)) { seen.add(x.r.typ); if (!champ || x.r.id !== champ.r.id) out.push(x); } });
    if (!out.length) return "";
    return `<div class="interactive"><div class="eyebrow" style="margin-bottom:8px">Beste je Kategorie</div>
      <div class="chips">${out.map(x => `<button class="chip" data-open="${U.esc(x.r.id)}" title="${U.esc(x.r.hersteller)}">${U.TYPE_ICON[x.r.typ] || ""} <span style="color:var(--text-muted)">${U.esc(x.r.typ)}:</span> ${U.esc(x.r.name)} <b>${x.s}</b></button>`).join("")}</div></div>`;
  }

  function rankCard(x) {
    const r = x.r, b = r.bewertung || {};
    const spec = (k, u) => U.spec(r, k) != null ? `<b>${U.esc(U.num(U.spec(r, k)))}</b><small>${u}</small>` : `<b class="lk">🔒</b><small>${u}</small>`;
    const news = U.newsFor(r.id);
    return `<article class="card ${x.rank <= 3 ? "top3" : ""}" data-id="${U.esc(r.id)}" tabindex="0">
      <div class="shine"></div>
      <div class="rank">#${x.rank}</div>
      <div class="r3d-stage"><canvas class="r3d" data-r3d="${U.esc(r.id)}" aria-label="3D-Modell ${U.esc(r.name)}"></canvas>
        <div class="r3d-cap">${Robot3D.caption(r)}</div></div>
      <div class="badges"><span class="badge">${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.typ)}</span><span class="badge status-${U.esc(r.status)}">${U.esc(r.status)}</span></div>
      <h4>${U.esc(r.name)}</h4>
      <p class="maker">${U.esc(r.hersteller)}<br><span class="where">📍 ${U.esc(r.stadt ? r.stadt + ", " : "")}${U.esc(r.land)} · seit ${U.esc((r.vorgestellt || "").slice(0, 4))}</span></p>
      <div class="scorebar"><div class="track"><div class="fill" style="width:${x.s}%"></div></div><b>${x.s}</b></div>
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
      <div class="card-foot"><span>🔓 ${U.openness(r)} % Daten öffentlich</span><span>📰 ${news.length} News</span><span class="more">Details →</span></div>
    </article>`;
  }

  /* ---------- Globus-Ebenen ---------- */
  function setLayer(id, fly) {
    P.layer = id;
    document.querySelectorAll("#layerChips .chip").forEach(c => c.classList.toggle("on", c.dataset.layer === id));
    const note = document.getElementById("layerNote");
    const champ = U.ranked()[0];
    const html = champ && champ.r.lat != null ? [champMarker(champ)] : [];
    World.clear();

    if (id === "menschen") {
      const cities = window.MEGACITIES || [];
      World.set({
        points: cities.map(c => ({ lat: c.lat, lng: c.lon, alt: c.mio / 42 * 0.16, rad: 0.7, color: BLUE,
          tip: World.tip(c.stadt + ", " + c.land, `ca. ${U.num(c.mio)} Mio. Menschen`) })),
        rings: cities.map(c => ({ lat: c.lat, lng: c.lon, color: BLUE, maxR: 4, speed: 1.2, period: 1800 + c.mio * 20 })),
        labels: cities.map(c => ({ lat: c.lat, lng: c.lon, text: c.stadt, size: 1.3, alt: c.mio / 42 * 0.16 + 0.01 })),
        html
      });
      note.innerHTML = "Leuchtende Flächen = Stadtlichter bei Nacht (NASA). Säulen = die 10 größten Städte, Höhe = Einwohner.";
      if (fly) World.fly(22, 95, 2.3);
    } else if (id === "dichte") {
      const max = Math.max(...U.DENSITY.map(d => d.dichte), 1);
      World.set({
        points: U.DENSITY.map(d => ({ lat: d.lat, lng: d.lon, alt: d.dichte / max * 0.2, rad: 1.0, color: ORANGE,
          tip: World.tip(d.land, `${U.num(d.dichte, 0)} Roboter pro 10.000 Beschäftigte (${U.esc(d.jahr)})`) })),
        labels: U.DENSITY.map(d => ({ lat: d.lat, lng: d.lon, text: d.land, size: 1.1, alt: d.dichte / max * 0.2 + 0.01 })),
        html
      });
      note.innerHTML = "Säulenhöhe = Industrieroboter pro 10.000 Beschäftigte (IFR).";
      if (fly) World.fly(38, 60, 2.4);
    } else {
      const groups = groupByPlace(U.ROBOTS);
      World.set({
        points: groups.map(g => ({ lat: g.lat, lng: g.lon, alt: 0.03 + g.items.length * 0.03, rad: 0.5, color: AQUA, items: g.items,
          tip: World.tip(g.place, g.items.map(r => `${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.name)} – <b>${U.score(r)}</b> Pkt. · ${U.esc(r.status)}`).join("<br>")) })),
        labels: groups.map(g => ({ lat: g.lat, lng: g.lon, text: [...new Set(g.items.map(r => r.hersteller))].join(", "), size: 0.8, alt: 0.04 + g.items.length * 0.03 })),
        html
      });
      World.onPoint = d => { if (d.items && d.items.length === 1) U.openRobot(d.items[0].id); else World.fly(d.lat, d.lng, 0.9); };
      note.innerHTML = "Punkte = Sitz der Hersteller. Höhe = Anzahl Roboter. Klick = Details.";
      if (fly) World.fly(35, 10, 2.6);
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

  /* ---------- Kennzahlen + Diagramme ---------- */
  function drawStats(view, list) {
    const year = new Date().getFullYear();
    const births = U.EVENTS.filter(e => e.typ === "Geburt" && e.datum.startsWith(String(year))).length;
    const countries = new Set(U.ROBOTS.map(r => r.land)).size;
    const avgOpen = U.ROBOTS.length ? Math.round(U.ROBOTS.reduce((a, r) => a + U.openness(r), 0) / U.ROBOTS.length) : 0;
    const humanoids = U.ROBOTS.filter(r => r.typ === "Humanoid").length;
    view.querySelector("#stats").innerHTML = [
      [U.ROBOTS.length, "Roboter erfasst"], [humanoids, "davon Humanoide"],
      [countries, "Hersteller-Länder"], [births, `neue Roboter-Geburten ${year}`],
      [avgOpen + " %", "technische Daten öffentlich (Ø)"]
    ].map(([v, l]) => `<div class="panel stat"><div class="v">${U.esc(v)}</div><div class="l">${U.esc(l)}</div></div>`).join("");
  }

  function drawCharts(view) {
    Charts.hbar(view.querySelector("#chCont"),
      (window.CONTINENTS || []).map(c => ({ label: c.name, value: c.mrd, onClick: () => { setLayer("menschen"); World.fly(c.lat, c.lon, 2.0); } })),
      { unit: "Mrd.", digits: 2, labelHead: "Kontinent", valueHead: "Einwohner", title: "Menschen nach Kontinent" });

    Charts.hbar(view.querySelector("#chCity"),
      (window.MEGACITIES || []).map(c => ({ label: c.stadt, value: c.mio, sub: c.land, onClick: () => { setLayer("menschen"); World.fly(c.lat, c.lon, 0.9); } })),
      { unit: "Mio.", labelHead: "Stadt", valueHead: "Einwohner", title: "Größte Städte" });

    const dens = U.DENSITY.slice().sort((a, b) => b.dichte - a.dichte).slice(0, 15);
    Charts.hbar(view.querySelector("#chDens"),
      dens.map(d => ({ label: d.land, value: d.dichte, sub: "Jahr " + d.jahr + (d.installationen ? ` · ${U.num(d.installationen, 0)} Neuinstallationen` : ""),
        onClick: () => { setLayer("dichte"); World.fly(d.lat, d.lon, 1.2); } })),
      { color: "var(--series-2)", digits: 0, labelHead: "Land", valueHead: "Roboter / 10.000", title: "Roboterdichte" });
    const src = window.ROBOT_DENSITY_SOURCE || "International Federation of Robotics (IFR), World Robotics";
    view.querySelector("#densSrc").textContent = "Quelle: " + src;

    const byLand = {};
    U.ROBOTS.forEach(r => { byLand[r.land] = (byLand[r.land] || 0) + 1; });
    const makers = Object.entries(byLand).sort((a, b) => b[1] - a[1]).slice(0, 10);
    Charts.hbar(view.querySelector("#chMaker"),
      makers.map(([land, n]) => {
        const r = U.ROBOTS.find(x => x.land === land);
        return { label: land, value: n, onClick: () => { setLayer("hersteller"); if (r) World.fly(r.lat, r.lon, 1.3); } };
      }),
      { color: "var(--series-3)", digits: 0, labelHead: "Land", valueHead: "Anzahl Roboter", title: "Roboter nach Land" });
  }

  window.PageTop = P;
})();
