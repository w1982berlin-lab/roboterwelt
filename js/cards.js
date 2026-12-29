/* Gemeinsame Bausteine: Kategorien, Roboter-Karten, Globus-Punkte */
(function () {
  const C = {};
  const AQUA = "#00a888";

  /* ---------- Die 5 Kategorien (Einsatzbereich) – jede hat eine eigene Seite ---------- */
  C.KATS = [
    { id: "industrie", k: "Industrie", icon: "🏭", titel: "Industrie-Roboter", kurz: "Industrie",
      text: "Arbeiten in Fabriken, Lagern und auf Baustellen: Roboterarme und Cobots, Humanoide am Fließband und Vierbeiner, die Anlagen prüfen.",
      merkmale: ["Fabrik & Lager", "Inspektion", "24/7 im Einsatz"] },
    { id: "bedienung", k: "Bedienung", icon: "🍽️", titel: "Bedien-Roboter", kurz: "Bedienung",
      text: "Roboter, die Menschen bedienen: Kellner- und Servierroboter im Restaurant, Liefer- und Empfangsroboter im Hotel, Helfer im Haushalt und in der Pflege.",
      merkmale: ["Restaurant & Hotel", "Haushalt", "Pflege & Empfang"] },
    { id: "hobby", k: "Hobby", icon: "🎮", titel: "Hobby-Roboter", kurz: "Hobby",
      text: "Für Zuhause zum Spielen, Lernen und Programmieren: Roboterhunde, Roboter-Haustiere, Bausätze und günstige Humanoide für Bastler.",
      merkmale: ["Spielen & Lernen", "programmierbar", "für Privatleute"] },
    { id: "sport", k: "Sport", icon: "⚽", titel: "Sport-Roboter", kurz: "Sport",
      text: "Roboter, die Sport machen oder trainieren: Fußball (RoboCup), Boxen, Tischtennis, Basketball und die Wettkämpfe der Robot Games.",
      merkmale: ["Fußball & Boxen", "Tischtennis & Ball", "Wettkämpfe"] },
    { id: "medizin", k: "Medizin", icon: "⚕️", titel: "Medizin-Roboter", kurz: "Medizin",
      text: "Roboter in Klinik und Therapie: Chirurgie-Roboter, die ein Arzt steuert, und Exoskelette, die Menschen wieder laufen lassen.",
      merkmale: ["Operationen", "Reha & Exoskelett", "höchste Präzision"] }
  ];
  C.KAT_BY_K = Object.fromEntries(C.KATS.map(k => [k.k, k]));
  C.KAT_BY_ID = Object.fromEntries(C.KATS.map(k => [k.id, k]));

  // Kategorie eines Roboters (Feld "kategorie"; sonst grob aus der Form abgeleitet)
  C.kat = r => {
    if (r.kategorie && C.KAT_BY_K[r.kategorie]) return r.kategorie;
    return { Service: "Bedienung", Medizin: "Medizin" }[r.typ] || "Industrie";
  };
  C.robotsOf = k => U.ROBOTS.filter(r => C.kat(r) === k);
  // Rangliste innerhalb einer Kategorie (ohne eingestellte Roboter)
  C.rankedIn = k => U.ranked().filter(x => C.kat(x.r) === k).map((x, i) => Object.assign({}, x, { katRank: i + 1 }));
  C.katBadge = r => { const k = C.KAT_BY_K[C.kat(r)]; return `<a class="badge kat" href="#/${k.id}" title="Zur Seite ${U.esc(k.titel)}">${k.icon} ${U.esc(k.kurz)}</a>`; };

  /* ---------- Große Sieger-Karte ---------- */
  C.champion = (x, crown) => {
    const r = x.r;
    const specs = [["hoehe_cm", "cm"], ["gewicht_kg", "kg"], ["dof", "DoF"], ["nutzlast_kg", "kg Last"]]
      .map(([k, u]) => U.spec(r, k) != null ? `<span>${U.esc(U.num(U.spec(r, k)))} ${u}</span>` : "").join("");
    return `<div class="panel champion interactive" data-id="${U.esc(r.id)}" style="cursor:pointer" title="Details öffnen">
      <div class="crown">${crown}</div>
      ${U.mediaBlock(r, { big: true, own: true })}
      <div class="champion-body">
        <div>
          <h2>${U.esc(r.name)}</h2>
          <div class="maker">${U.esc(r.hersteller)} · ${U.esc(r.land)}</div>
          <div class="badges"><span class="badge status-${U.esc(r.status)}">${U.esc(r.status)}</span>${C.katBadge(r)}${r.typ !== C.kat(r) ? `<span class="badge">${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.typ)}</span>` : ""}</div>
          <div class="mini-specs">${specs}</div>
        </div>
        ${U.scoreRing(x.s)}
      </div>
      <div style="font-size:13px;color:var(--text-secondary)">${U.esc(r.neu || r.kurz || "")}</div>
      <div class="card-links">${U.mediaLinks(r)}</div>
    </div>`;
  };

  /* ---------- Roboter-Profil (wie die Platz-1-Karte, mit eigenem Foto) ---------- */
  // opts.rank = Platz, opts.label = Text der Kopfzeile, opts.ribbon = Kategorie-Kopf, opts.footer = eigene Fußzeile
  C.card = (r, opts = {}) => {
    const s = U.score(r), b = r.bewertung || {}, rank = opts.rank, md = U.media(r.id);
    const specs = [["hoehe_cm", "cm"], ["gewicht_kg", "kg"], ["dof", "DoF"], ["nutzlast_kg", "kg Last"], ["laufzeit_h", "h Akku"], ["geschwindigkeit_kmh", "km/h"]]
      .map(([k, u]) => U.spec(r, k) != null ? `<span>${U.esc(U.num(U.spec(r, k)))} ${u}</span>` : "").join("");
    const news = U.newsFor(r.id);
    return `<article class="card profile ${rank && rank <= 3 ? "top3" : ""}" data-id="${U.esc(r.id)}" tabindex="0">
      <div class="shine"></div>
      ${opts.ribbon || ""}
      ${opts.label ? `<div class="crown">${opts.label}</div>` : ""}
      ${U.mediaBlock(r, { big: true })}
      <div class="champion-body">
        <div>
          <h3 class="p-name">${U.esc(r.name)}</h3>
          <div class="maker">${U.esc(r.hersteller)}<br><span class="where">📍 ${U.esc(r.stadt ? r.stadt + ", " : "")}${U.esc(r.land)} · seit ${U.esc((r.vorgestellt || "").slice(0, 4))}</span></div>
          <div class="badges"><span class="badge status-${U.esc(r.status)}">${U.esc(r.status)}</span>${opts.noKat ? "" : C.katBadge(r)}${r.typ !== C.kat(r) ? `<span class="badge">${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.typ)}</span>` : ""}</div>
        </div>
        ${U.scoreRing(s, 84)}
      </div>
      <div class="mini-specs">${specs || '<span class="lock">🔒 Maße nicht veröffentlicht</span>'}</div>
      <div class="mini-ratings">
        ${[["technik", "Technik"], ["ki", "KI"], ["reife", "Reife"], ["verfuegbarkeit", "Verfügb."]].map(([k, l]) =>
          `<div><span>${l}</span><i><em style="width:${(Number(b[k]) || 0) * 10}%"></em></i><span>${U.esc(b[k] ?? "–")}</span></div>`).join("")}
      </div>
      <div class="price">${r.preis_usd != null ? "💰 Preis: <b>" + U.esc(U.money(r.preis_usd)) + "</b>" : '<span class="lock">🔒 Preis nicht öffentlich</span>'}</div>
      ${r.kurz ? `<p class="kurz">${U.esc(r.kurz)}</p>` : ""}
      ${r.neu ? `<p class="neu">⚡ ${U.esc(r.neu)}</p>` : ""}
      ${news.length ? `<div class="latest"><p>📰 <span>${U.esc(U.ago(news[0].datum))}:</span> ${U.esc(news[0].titel)}</p></div>` : ""}
      <div class="card-links">${U.mediaLinks(r)}<button class="info-btn" data-open="${U.esc(r.id)}">ℹ️ Infos${md.videos.length ? ` & ${md.videos.length} Videos` : ""}</button></div>
      ${opts.footer || `<div class="card-foot"><span>🔓 ${U.openness(r)} % Daten</span><span>📰 ${news.length} News</span>${U.techCount && U.techCount(r.id) ? `<span>🔧 ${U.techCount(r.id)} Technik</span>` : ""}${U.versions && U.versions(r.id).length > 1 ? `<span>🕰️ ${U.versions(r.id).length} Versionen</span>` : ""}<span class="more">Profil öffnen →</span></div>`}
    </article>`;
  };

  /* ---------- Klicks auf Karten / Sprungmarken ---------- */
  C.bind = root => {
    U.bindMedia(root);
    root.addEventListener("click", e => {
      const j = e.target.closest("[data-jump]");
      if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 100, behavior: "smooth" }); return; }
      if (e.target.closest("a, input, .media-tabs, canvas, [data-filter]")) return;
      const o = e.target.closest("[data-open]"); if (o) { U.openRobot(o.dataset.open); return; }
      const c = e.target.closest(".card[data-id], .champion[data-id]"); if (c) U.openRobot(c.dataset.id);
    });
    root.addEventListener("keydown", e => {
      const c = e.target.closest(".card[data-id]");
      if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); U.openRobot(c.dataset.id); }
    });
    U.tilt(root);
    Robot3D.attach(root);
  };

  /* ---------- Globus: Hersteller-Punkte ---------- */
  C.groupByPlace = robots => {
    const m = new Map();
    robots.forEach(r => {
      if (r.lat == null || r.lon == null) return;
      const k = r.lat.toFixed(1) + "," + r.lon.toFixed(1);
      if (!m.has(k)) m.set(k, { lat: r.lat, lon: r.lon, place: (r.stadt ? r.stadt + ", " : "") + r.land, items: [] });
      m.get(k).items.push(r);
    });
    return [...m.values()];
  };
  C.marker = (r, text) => {
    const el = document.createElement("div");
    el.innerHTML = `<div style="transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer;text-align:center;font:600 12px Inter,sans-serif;color:#ffd36b;text-shadow:0 0 10px #000">
      <div style="font-size:22px;filter:drop-shadow(0 0 8px #ffd36b)">👑</div>${U.esc(text)}</div>`;
    el.addEventListener("click", () => U.openRobot(r.id));
    return { lat: r.lat, lng: r.lon, alt: 0.06, el };
  };
  C.makerLayer = (robots, winner, winnerText, color = AQUA, extra = []) => {
    const groups = C.groupByPlace(robots);
    World.clear();
    World.set({
      points: extra.concat(groups.map(g => ({ lat: g.lat, lng: g.lon, alt: 0.03 + g.items.length * 0.03, rad: 0.5, color, items: g.items,
        tip: World.tip(g.place, g.items.map(r => `${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.name)} – <b>${U.score(r)}</b> Pkt. · ${U.esc(r.status)}`).join("<br>")) }))),
      labels: groups.map(g => ({ lat: g.lat, lng: g.lon, text: [...new Set(g.items.map(r => r.hersteller))].join(", "), size: 0.8, alt: 0.04 + g.items.length * 0.03 })),
      html: winner && winner.lat != null ? [C.marker(winner, winnerText)] : []
    });
    World.onPoint = d => { if (d.event && window.Sport) { Sport.open(d.event); return; } if (d.items && d.items.length === 1) U.openRobot(d.items[0].id); else World.fly(d.lat, d.lng, 0.9); };
  };

  window.Cards = C;
})();
