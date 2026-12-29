/* Seite 1: Top-Roboter – Platz 1 groß, darunter der Sieger jeder Kategorie */
(function () {
  const P = { layer: "hersteller" };
  const ORANGE = "#e76624";

  const LAYERS = [
    { id: "hersteller", l: "🏭 Wo Roboter gebaut werden", note: "Punkte = Sitz der Hersteller, Höhe = Anzahl Roboter. Klick = Details." },
    { id: "dichte", l: "🦾 Wo Roboter arbeiten", note: "Säulenhöhe = Industrieroboter pro 10.000 Beschäftigte (IFR World Robotics)." }
  ];

  P.mount = function (view) {
    document.body.className = "globe-right";
    World.shift(0.17);
    const list = U.ranked();
    const champ = list[0];
    const kats = Cards.KATS.map(k => ({ k, n: Cards.robotsOf(k.k).length, win: Cards.rankedIn(k.k)[0] }));

    view.innerHTML = `
    <div class="page enter">
      <section class="hero">
        <div class="hero-col">
          <div class="eyebrow">Die Welt der Roboter · ${U.ROBOTS.length} Roboter · ${Cards.KATS.length} Kategorien</div>
          <h1>Die besten Roboter der Welt</h1>
          <p class="lead">Automatisch gerankt nach Technik, KI, Reife und Verfügbarkeit – mit echten Fotos, Videos und Datenblättern. Der Globus zeigt, wo Roboter gebaut werden und wo sie arbeiten.</p>
          ${champ ? Cards.champion(champ, "👑 PLATZ 1 · BESTER ROBOTER DER WELT") : '<div class="panel">Noch keine Roboter-Daten geladen.</div>'}
          <div class="interactive">
            <div class="eyebrow" style="margin-bottom:8px">Globus zeigt</div>
            <div class="chips" id="layerChips">${LAYERS.map(l => `<button class="chip ${l.id === P.layer ? "on" : ""}" data-layer="${l.id}">${l.l}</button>`).join("")}</div>
            <div class="legend-note" id="layerNote"></div>
          </div>
          <div class="scroll-hint">▼ SIEGER JE KATEGORIE</div>
        </div>
      </section>

      <section class="section" id="sieger">
        <div class="section-head">
          <div><div class="eyebrow">Die Besten</div><h2>Sieger je Kategorie</h2></div>
          <p>Der beste Roboter aus jeder Kategorie. Alle anderen Roboter findest du auf den Kategorie-Seiten oben im Menü.</p>
        </div>
        <div class="rank-grid winner-grid">${kats.map(x => winnerCard(x, champ)).join("")}</div>
      </section>

      <footer class="foot">RoboterWelt · Daten aus öffentlichen Quellen · Bewertungen sind redaktionelle Einschätzungen · Fotos: Wikimedia Commons (Autor + Lizenz am Bild) · 🔒 = vom Hersteller nicht veröffentlicht</footer>
    </div>`;

    const root = view.firstElementChild;
    Cards.bind(root);
    root.querySelector("#layerChips").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (b) setLayer(b.dataset.layer, true);
    });


    setLayer(P.layer, true);
  };

  P.unmount = function () { World.setSpin(true); };

  /* ---------- Sieger-Karte einer Kategorie ---------- */
  function winnerCard(x, champ) {
    const k = x.k, link = `<a class="kat-more" href="#/${k.id}">Alle ${x.n} ${U.esc(k.titel)} ansehen →</a>`;
    const ribbon = `<a class="kat-ribbon" href="#/${k.id}"><span>${k.icon} ${U.esc(k.titel)}</span><b>${champ && x.win && x.win.r.id === champ.r.id ? "👑 Nr. 1 der Welt" : "🏆 Sieger"}</b></a>`;
    if (!x.win) return `<article class="card kat-empty">${ribbon}<p class="kurz">Für diese Kategorie werden gerade Roboter gesammelt.</p>${link}</article>`;
    return Cards.card(x.win.r, { noKat: true, ribbon, rank: x.win.rank, label: `PLATZ ${x.win.rank} VON ALLEN`,
      footer: `<div class="card-foot">${link}</div>` });
  }

  /* ---------- Globus-Ebenen ---------- */
  function setLayer(id, fly) {
    P.layer = id;
    document.querySelectorAll("#layerChips .chip").forEach(c => c.classList.toggle("on", c.dataset.layer === id));
    const L = LAYERS.find(l => l.id === id) || LAYERS[0];
    const note = document.getElementById("layerNote");
    if (!note) return;
    note.textContent = L.note;
    const champ = U.ranked()[0];
    const html = champ && champ.r.lat != null ? [Cards.marker(champ.r, "Nr. 1: " + champ.r.name)] : [];
    World.clear();

    if (id === "dichte") {
      const max = Math.max(...U.DENSITY.map(d => d.dichte), 1);
      World.set({
        points: U.DENSITY.map(d => ({ lat: d.lat, lng: d.lon, alt: d.dichte / max * 0.2, rad: 1.0, color: ORANGE,
          tip: World.tip(d.land, `${U.num(d.dichte, 0)} Roboter pro 10.000 Beschäftigte (${U.esc(d.jahr)})`) })),
        labels: U.DENSITY.map(d => ({ lat: d.lat, lng: d.lon, text: d.land, size: 1.1, alt: d.dichte / max * 0.2 + 0.01 })),
        html
      });
      if (fly) World.fly(38, 60, 2.4);
    } else {
      Cards.makerLayer(U.ROBOTS, champ && champ.r, champ ? "Nr. 1: " + champ.r.name : "");
      if (fly) World.fly(35, 10, 2.6);
    }
  }

  window.PageTop = P;
})();
