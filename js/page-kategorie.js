/* Kategorie-Seiten: Industrie, Bedienung, Hobby, Sport, Medizin – je eine eigene Seite */
(function () {
  function makePage(kat) {
    const P = { form: "Alle", zeit: "alle" };

    P.mount = function (view) {
      document.body.className = "globe-right";
      World.shift(0.17);
      const robots = Cards.robotsOf(kat.k);
      const ranked = Cards.rankedIn(kat.k);
      const winner = ranked[0];
      const forms = [...new Set(robots.map(r => r.typ))];
      if (!forms.includes(P.form)) P.form = "Alle";
      const n = robots.length;
      const makers = new Set(robots.map(r => r.hersteller)).size;
      const lands = new Set(robots.map(r => r.land)).size;
      const withPhoto = robots.filter(r => U.media(r.id).bilder.length).length;
      const withVideo = robots.filter(r => U.media(r.id).videos.length).length;
      const prices = robots.map(r => r.preis_usd).filter(p => p != null);
      const others = Cards.KATS.filter(k => k.id !== kat.id);

      view.innerHTML = `
      <div class="page enter kat-page">
        <section class="hero">
          <div class="hero-col">
            <div class="eyebrow">Kategorie ${Cards.KATS.indexOf(kat) + 1}/${Cards.KATS.length} · ${n} Roboter</div>
            <h1>${kat.icon} ${U.esc(kat.titel)}</h1>
            <p class="lead">${U.esc(kat.text)}</p>
            <div class="badges">${kat.merkmale.map(m => `<span class="badge">${U.esc(m)}</span>`).join("")}</div>
            ${winner ? Cards.champion(winner, `👑 PLATZ 1 · BESTER ${U.esc(kat.titel.toUpperCase())}`)
                     : '<div class="panel">Für diese Kategorie werden gerade Roboter gesammelt.</div>'}
            <div class="panel kat-stats interactive">
              <div><b>${n}</b><small>Roboter</small></div>
              <div><b>${makers}</b><small>Hersteller</small></div>
              <div><b>${lands}</b><small>Länder</small></div>
              <div><b>${withPhoto}/${n}</b><small>mit Foto</small></div>
              <div><b>${withVideo}/${n}</b><small>mit Video</small></div>
              <div><b>${prices.length ? U.esc(U.money(Math.min(...prices))) : "🔒"}</b><small>günstigster Preis</small></div>
            </div>
            <div class="interactive">
              <div class="eyebrow" style="margin-bottom:8px">Andere Kategorien</div>
              <div class="chips">${others.map(k => `<a class="chip" href="#/${k.id}">${k.icon} ${U.esc(k.titel)} <b>${Cards.robotsOf(k.k).length}</b></a>`).join("")}</div>
            </div>
            ${kat.id === "sport" ? `<div class="interactive"><a class="btn" href="#" data-jump="wettkaempfe">🥊 Wettkämpfe & Kämpfe – Roboter gegen Roboter ↓</a></div>` : ""}
            <div class="scroll-hint">▼ ALLE ${U.esc(kat.titel.toUpperCase())}</div>
          </div>
        </section>

        <section class="section" id="zeitreise">
          <div class="section-head">
            <div><div class="eyebrow">🕰️ 2000 bis heute</div><h2>Zeitreise: ${U.esc(kat.titel)}</h2></div>
            <p>Wann welcher Roboter vorgestellt wurde – von links (2000) nach rechts (heute). Graue Roboter sind eingestellt (Geschichte). Klick = Profil mit Technik und allen Versionen.</p>
          </div>
          <div class="panel tt-wrap interactive">${U.timeTravel ? U.timeTravel(robots) : ""}</div>
        </section>

        <section class="section" id="liste">
          <div class="section-head">
            <div><div class="eyebrow">${kat.icon} Rangliste</div><h2>Alle ${U.esc(kat.titel)}</h2></div>
            <p>Sortiert nach Punkten (Technik, KI, Reife, Verfügbarkeit). Jeder Roboter mit eigenem Profil: 📷 Foto (oder 🧊 3D-Modell), Daten, Bewertung, 📘 Anleitung. Videos gibt es im Info-Fenster (ℹ️).</p>
          </div>
          ${forms.length > 1 ? `<nav class="form-nav chips" id="formChips">${["Alle"].concat(forms).map(f =>
            `<button class="chip ${f === P.form ? "on" : ""}" data-filter="${U.esc(f)}">${f === "Alle" ? "◎ Alle" : (U.TYPE_ICON[f] || "") + " " + U.esc(f)} <b>${f === "Alle" ? n : robots.filter(r => r.typ === f).length}</b></button>`).join("")}</nav>` : ""}
          ${robots.some(r => r.status === "Eingestellt") ? `<nav class="chips zeit-chips" id="zeitChips">
            <button class="chip on" data-filter="alle">◎ Alle Jahre</button>
            <button class="chip" data-filter="aktiv">🟢 Heute aktiv <b>${robots.filter(r => r.status !== "Eingestellt").length}</b></button>
            <button class="chip" data-filter="alt">🕰️ Geschichte (eingestellt) <b>${robots.filter(r => r.status === "Eingestellt").length}</b></button>
          </nav>` : ""}
          <div class="rank-grid" id="katGrid"></div>
        </section>

        ${kat.id === "sport" && window.Sport ? Sport.section() : ""}

        <footer class="foot">RoboterWelt · ${U.esc(kat.titel)} · Daten aus öffentlichen Quellen · Bewertungen sind redaktionelle Einschätzungen · Fotos: Wikimedia Commons (Autor + Lizenz am Bild) · 🔒 = vom Hersteller nicht veröffentlicht</footer>
      </div>`;

      const root = view.firstElementChild;
      const grid = root.querySelector("#katGrid");
      const draw = () => {
        const rankOf = Object.fromEntries(ranked.map(x => [x.r.id, x]));
        const list = robots.filter(r => (P.form === "Alle" || r.typ === P.form) &&
            (P.zeit === "alle" || (P.zeit === "alt") === (r.status === "Eingestellt")))
          .sort((a, b) => (rankOf[a.id] ? rankOf[a.id].katRank : 1e9) - (rankOf[b.id] ? rankOf[b.id].katRank : 1e9) || a.name.localeCompare(b.name));
        grid.innerHTML = list.length ? list.map(r => {
          const x = rankOf[r.id];
          return Cards.card(r, { noKat: true, rank: x && x.katRank,
            label: x ? `${x.katRank === 1 ? "👑 " : ""}PLATZ ${x.katRank} IN ${U.esc(kat.kurz.toUpperCase())} <span class="crown-sub">· ${x.rank}. von allen</span>` : `🕰️ GESCHICHTE <span class="crown-sub">· ${U.esc((r.vorgestellt || "").slice(0, 4))} vorgestellt, eingestellt</span>` });
        }).join("") : (robots.length ? '<div class="panel">Keine Roboter in dieser Auswahl.</div>' : '<div class="panel">Roboter für diese Kategorie werden gerade gesammelt.</div>');
        U.tilt(grid);
        Robot3D.attach(grid);
      };
      Cards.bind(root);
      draw();
      if (kat.id === "sport" && window.Sport) Sport.bind(root);
      const zc = root.querySelector("#zeitChips");
      if (zc) zc.addEventListener("click", e => {
        const b = e.target.closest("[data-filter]"); if (!b) return;
        P.zeit = b.dataset.filter;
        zc.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
        draw();
      });
      const fc = root.querySelector("#formChips");
      if (fc) fc.addEventListener("click", e => {
        const b = e.target.closest("[data-filter]"); if (!b) return;
        P.form = b.dataset.filter;
        fc.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
        draw();
      });

      Cards.makerLayer(robots, winner && winner.r, `Nr. 1 ${kat.kurz}: ${winner ? winner.r.name : ""}`, undefined,
        kat.id === "sport" && window.Sport ? Sport.points() : []);
      World.fly(35, 10, 2.6);
    };

    P.unmount = function () { World.setSpin(true); };
    return P;
  }

  window.PageKategorie = Object.fromEntries(Cards.KATS.map(k => [k.id, makePage(k)]));
})();
