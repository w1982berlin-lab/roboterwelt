/* Seite 3: Technische Daten – soweit öffentlich */
(function () {
  const P = { type: "Alle", q: "", sort: "score", dir: -1, metric: "dof" };

  const COLS = [
    { k: "name", l: "Roboter", get: r => r.name, txt: true },
    { k: "hersteller", l: "Hersteller", get: r => r.hersteller, txt: true },
    { k: "kat", l: "Kategorie", get: r => Cards.kat(r), txt: true },
    { k: "typ", l: "Form", get: r => r.typ, txt: true },
    { k: "score", l: "Punkte", get: r => U.score(r) },
    ...U.SPECS.map(s => ({ k: s.k, l: s.l.replace("Hand-Freiheitsgrade", "Hand-DoF").replace("Freiheitsgrade", "DoF") + (s.u && s.u !== "DoF" ? ` (${s.u})` : ""), get: r => U.spec(r, s.k), spec: s })),
    { k: "preis", l: "Preis (USD)", get: r => r.preis_usd, money: true },
    { k: "open", l: "Offenheit", get: r => U.openness(r), open: true }
  ];

  P.mount = function (view) {
    document.body.className = "globe-dim";
    World.shift(0);
    World.clear();
    World.fly(20, 0, 3.2, 2000);
    const types = ["Alle"].concat([...new Set(U.ROBOTS.map(r => r.typ))]);
    const total = U.ROBOTS.length * (U.SPECS.length + U.TEXT_SPECS.length + 1);
    const known = U.ROBOTS.reduce((a, r) => a + Math.round(U.openness(r) / 100 * (U.SPECS.length + U.TEXT_SPECS.length + 1)), 0);

    view.innerHTML = `
    <div class="page enter">
      <section class="section tech-head">
        <div class="section-head">
          <div><div class="eyebrow">Datenblatt</div><h2>Technische Daten</h2></div>
          <p>Alle Werte stammen aus offiziellen Angaben der Hersteller oder seriöser Presse. Wo ein Hersteller nichts veröffentlicht, steht <span class="lock">🔒 nicht öffentlich</span> – wir raten nicht.</p>
        </div>
        <div class="stats">
          <div class="panel stat"><div class="v">${U.ROBOTS.length}</div><div class="l">Roboter im Datenblatt</div></div>
          <div class="panel stat"><div class="v">${known}</div><div class="l">veröffentlichte Werte</div></div>
          <div class="panel stat"><div class="v" style="color:var(--locked)">${total - known}</div><div class="l">🔒 Werte geheim gehalten</div></div>
          <div class="panel stat"><div class="v small">${mostOpen()}</div><div class="l">offenster Hersteller</div></div>
        </div>

        <div class="toolbar">
          <input class="search" id="q" placeholder="🔎 Roboter oder Hersteller suchen…" value="${U.esc(P.q)}">
          <div class="chips" id="tchips">${types.map(t => `<button class="chip ${t === P.type ? "on" : ""}" data-t="${U.esc(t)}">${U.TYPE_ICON[t] || "◎"} ${U.esc(t)}</button>`).join("")}</div>
        </div>
        <div class="panel table-wrap"><table class="tech" id="tbl"></table></div>
        <p class="source">Klick auf eine Spaltenüberschrift = sortieren · Klick auf eine Zeile = alle Details · Offenheit = Anteil der veröffentlichten Werte</p>
      </section>

      <section class="section">
        <div class="panel">
          <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:6px">
            <h3 style="margin:0">Vergleich:</h3>
            <select class="sel" id="metric">${U.SPECS.map(s => `<option value="${s.k}" ${s.k === P.metric ? "selected" : ""}>${s.l} (${s.u})</option>`).join("")}</select>
          </div>
          <p class="sub" id="cmpNote"></p>
          <div id="cmp"></div>
        </div>
      </section>
      <footer class="foot">🔒 = vom Hersteller nicht veröffentlicht · Daten ohne Gewähr · Quellen in den Details jedes Roboters</footer>
    </div>`;

    view.querySelector("#q").addEventListener("input", e => { P.q = e.target.value; drawTable(); drawCompare(); });
    view.querySelector("#tchips").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      P.type = b.dataset.t;
      view.querySelectorAll("#tchips .chip").forEach(c => c.classList.toggle("on", c === b));
      drawTable(); drawCompare();
    });
    view.querySelector("#metric").addEventListener("change", e => { P.metric = e.target.value; drawCompare(); });
    drawTable(); drawCompare();
  };
  P.unmount = function () { };

  function rows() {
    const q = P.q.trim().toLowerCase();
    return U.ROBOTS.filter(r => (P.type === "Alle" || r.typ === P.type) &&
      (!q || (r.name + " " + r.hersteller + " " + r.land).toLowerCase().includes(q)));
  }

  function drawTable() {
    const col = COLS.find(c => c.k === P.sort) || COLS.find(c => c.k === "score");
    const list = rows().sort((a, b) => {
      const va = col.get(a), vb = col.get(b);
      if (va == null && vb == null) return 0;
      if (va == null) return 1;            // "nicht öffentlich" immer unten
      if (vb == null) return -1;
      return (col.txt ? String(va).localeCompare(String(vb)) : va - vb) * P.dir;
    });
    const tbl = document.getElementById("tbl");
    tbl.innerHTML = `<thead><tr>${COLS.map(c => `<th data-k="${c.k}" class="${c.k === P.sort ? "sorted" : ""}">${U.esc(c.l)}${c.k === P.sort ? (P.dir > 0 ? " ▲" : " ▼") : ""}</th>`).join("")}</tr></thead>
      <tbody>${list.map(r => `<tr data-id="${U.esc(r.id)}">${COLS.map(c => `<td class="${c.k === "name" ? "name" : ""}">${cell(r, c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
    if (!list.length) tbl.innerHTML += `<tbody><tr><td colspan="${COLS.length}" style="text-align:center;color:var(--text-muted)">Kein Roboter gefunden.</td></tr></tbody>`;
    tbl.querySelectorAll("th").forEach(th => th.onclick = () => {
      if (P.sort === th.dataset.k) P.dir *= -1; else { P.sort = th.dataset.k; P.dir = COLS.find(c => c.k === th.dataset.k).txt ? 1 : -1; }
      drawTable();
    });
    tbl.querySelectorAll("tbody tr[data-id]").forEach(tr => tr.onclick = () => U.openRobot(tr.dataset.id));
  }

  function cell(r, c) {
    const v = c.get(r);
    if (c.k === "name") return `${U.TYPE_ICON[r.typ] || ""} ${U.esc(v)}`;
    if (c.k === "kat") return `${Cards.KAT_BY_K[v].icon} ${U.esc(v)}`;
    if (c.open) return `<span class="open-meter"><span class="track"><span class="fill" style="width:${v}%;display:block"></span></span>${v} %</span>`;
    if (v == null) return U.LOCK_SHORT;
    if (c.money) return U.esc(U.money(v));
    if (c.txt) return U.esc(v);
    return U.esc(U.num(v));
  }

  function drawCompare() {
    const s = U.SPECS.find(x => x.k === P.metric);
    const list = rows();
    const withV = list.filter(r => U.spec(r, s.k) != null).sort((a, b) => U.spec(b, s.k) - U.spec(a, s.k));
    const hidden = list.length - withV.length;
    document.getElementById("cmpNote").innerHTML =
      `${withV.length} Roboter mit veröffentlichtem Wert · <span class="lock">🔒 ${hidden} nicht öffentlich</span>`;
    Charts.hbar(document.getElementById("cmp"),
      withV.map(r => ({ label: r.name, value: U.spec(r, s.k), sub: r.hersteller, onClick: () => U.openRobot(r.id) })),
      { unit: s.u, labelW: 170, width: 900, labelHead: "Roboter", valueHead: s.l, title: "Vergleich " + s.l });
  }

  function mostOpen() {
    const by = {};
    U.ROBOTS.forEach(r => { (by[r.hersteller] = by[r.hersteller] || []).push(U.openness(r)); });
    let best = "–", bv = -1;
    Object.entries(by).forEach(([h, a]) => { const v = a.reduce((x, y) => x + y, 0) / a.length; if (v > bv) { bv = v; best = h; } });
    return U.esc(best);
  }

  window.PageTechnik = P;
})();
