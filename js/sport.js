/* Roboter-Sport: Wettkämpfe & Kämpfe (Roboter gegen Roboter) – Teil der Sport-Seite */
(function () {
  const S = { art: "Alle", vs: false };
  const ORANGE = "#e76624";
  const ICON = { Kampf: "🥊", Boxen: "🥊", "Fußball": "⚽", Tischtennis: "🏓", Basketball: "🏀", Leichtathletik: "🏃", Mehrkampf: "🏅", Sonstiges: "🎯" };
  S.list = () => (window.ROBOT_SPORT || []).filter(e => e && e.id && e.titel)
    .slice().sort((a, b) => String(b.datum || "").localeCompare(String(a.datum || "")));
  S.byId = id => S.list().find(e => e.id === id);
  S.icon = art => ((window.ROBOT_SPORT_ARTEN || {})[art] || {}).icon || ICON[art] || "🎯";
  const vids = e => (e.videos || []).filter(v => v && /^[\w-]{6,20}$/.test(v.youtube || ""));
  const srcs = e => (e.quellen || []).filter(q => q && U.safeUrl(q.url));
  const when = e => U.date(e.datum) + (e.datum_ende && e.datum_ende !== e.datum ? " – " + U.date(e.datum_ende) : "");

  /* ---------- Bereich auf der Sport-Seite ---------- */
  S.section = () => {
    const all = S.list();
    const arts = [...new Set(all.map(e => e.art).filter(Boolean))];
    const nVs = all.filter(e => e.robo_vs_robo).length;
    const arten = window.ROBOT_SPORT_ARTEN || {};
    return `<section class="section" id="wettkaempfe">
      <div class="section-head">
        <div><div class="eyebrow">🥊 Roboter gegen Roboter</div><h2>Wettkämpfe & Kämpfe</h2></div>
        <p>Turniere, Kämpfe und Spiele, in denen Roboter gegeneinander antreten – mit Ort, Teilnehmern, Sieger und Quellen. Orange Punkte auf dem Globus = Austragungsorte. Klick = Infos & Videos.</p>
      </div>
      ${all.length ? `
      <div class="sport-stats panel interactive">
        <div><b>${all.length}</b><small>Wettkämpfe</small></div>
        <div><b>${nVs}</b><small>Roboter gegen Roboter</small></div>
        <div><b>${new Set(all.map(e => e.land).filter(Boolean)).size}</b><small>Länder</small></div>
        <div><b>${all.filter(e => e.status === "geplant").length}</b><small>geplant</small></div>
      </div>
      ${Object.keys(arten).length ? `<div class="sport-arten">${Object.entries(arten).filter(([a]) => arts.includes(a)).map(([a, x]) =>
        `<div class="panel"><b>${U.esc(x.icon || S.icon(a))} ${U.esc(a)}</b><p>${U.esc(x.text || "")}</p></div>`).join("")}</div>` : ""}
      <nav class="form-nav chips" id="sportChips">
        ${["Alle"].concat(arts).map(a => `<button class="chip ${a === S.art ? "on" : ""}" data-filter="${U.esc(a)}">${a === "Alle" ? "◎" : S.icon(a)} ${U.esc(a)} <b>${a === "Alle" ? all.length : all.filter(e => e.art === a).length}</b></button>`).join("")}
        <button class="chip ${S.vs ? "on" : ""}" data-filter="__vs">🤖⚔️🤖 nur Roboter gegen Roboter</button>
      </nav>
      <div class="sport-grid" id="sportGrid"></div>`
      : `<div class="panel">Die Wettkämpfe werden gerade gesammelt.</div>`}
    </section>`;
  };

  function card(e) {
    const rs = (e.roboter_ids || []).map(U.byId).filter(Boolean);
    const v = vids(e).length;
    return `<article class="panel sport-card" data-event="${U.esc(e.id)}" tabindex="0">
      <div class="sc-top"><span class="sc-icon">${S.icon(e.art)}</span>
        <div><div class="sc-date">${U.esc(when(e))}</div><div class="sc-place">📍 ${U.esc([e.ort, e.land].filter(Boolean).join(", "))}</div></div>
        <span class="badge sc-status st-${U.esc(e.status || "")}">${U.esc(e.status || "")}</span></div>
      <h4>${U.esc(e.titel)}</h4>
      ${e.original && e.original !== e.titel ? `<div class="sc-orig">${U.esc(e.original)}</div>` : ""}
      <div class="badges">${e.robo_vs_robo ? '<span class="badge vs">🤖⚔️🤖 Roboter gegen Roboter</span>' : ""}${e.art ? `<span class="badge">${U.esc(e.art)}</span>` : ""}${e.steuerung ? `<span class="badge">🎮 ${U.esc(e.steuerung)}</span>` : ""}</div>
      ${e.sieger ? `<div class="sc-win">🏆 <b>Sieger:</b> ${U.esc(e.sieger)}</div>` : ""}
      ${e.kurz ? `<p class="sc-text">${U.esc(e.kurz)}</p>` : ""}
      ${rs.length ? `<div class="sc-robots">${rs.map(r => `<button class="tag" data-open="${U.esc(r.id)}">${U.TYPE_ICON[r.typ] || "🤖"} ${U.esc(r.name)}</button>`).join("")}</div>` : ""}
      <div class="card-foot"><span>📰 ${srcs(e).length} Quellen</span>${v ? `<span>🎬 ${v} Videos</span>` : ""}<span class="more">Infos${v ? " & Videos" : ""} →</span></div>
    </article>`;
  }

  S.bind = root => {
    const grid = root.querySelector("#sportGrid"); if (!grid) return;
    const draw = () => {
      const list = S.list().filter(e => (S.art === "Alle" || e.art === S.art) && (!S.vs || e.robo_vs_robo));
      grid.innerHTML = list.length ? list.map(card).join("") : '<div class="panel">Keine Wettkämpfe in dieser Auswahl.</div>';
    };
    draw();
    root.querySelector("#sportChips").addEventListener("click", ev => {
      const b = ev.target.closest("[data-filter]"); if (!b) return;
      if (b.dataset.filter === "__vs") { S.vs = !S.vs; b.classList.toggle("on", S.vs); }
      else { S.art = b.dataset.filter; root.querySelectorAll("#sportChips [data-filter]:not([data-filter='__vs'])").forEach(c => c.classList.toggle("on", c === b)); }
      draw();
    });
    grid.addEventListener("click", ev => {
      if (ev.target.closest("[data-open], a")) return;            // Roboter-Tag öffnet das Roboter-Profil
      const c = ev.target.closest("[data-event]"); if (c) S.open(c.dataset.event);
    });
    grid.addEventListener("keydown", ev => {
      const c = ev.target.closest("[data-event]");
      if (c && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); S.open(c.dataset.event); }
    });
  };

  /* ---------- Globus: Austragungsorte ---------- */
  S.points = () => S.list().filter(e => e.lat != null && e.lon != null).map(e => ({
    lat: e.lat, lng: e.lon, alt: 0.05, rad: 0.45, color: ORANGE, event: e.id,
    tip: World.tip(`${S.icon(e.art)} ${U.esc(e.titel)}`, `${U.esc(when(e))} · ${U.esc(e.ort || "")}${e.sieger ? "<br>🏆 " + U.esc(e.sieger) : ""}`)
  }));

  /* ---------- Info-Fenster eines Wettkampfs (hier sind die Videos) ---------- */
  S.open = id => {
    const e = S.byId(id); if (!e) return;
    const m = document.getElementById("modal");
    const embed = /^https?:/.test(location.protocol);
    const rs = (e.roboter_ids || []).map(U.byId).filter(Boolean);
    m.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true" aria-label="${U.esc(e.titel)}">
      <button class="close" aria-label="Schließen">✕</button>
      <div class="eyebrow">${S.icon(e.art)} ${U.esc(e.art || "Sport")} · ${U.esc(e.status || "")}${e.robo_vs_robo ? " · Roboter gegen Roboter" : ""}</div>
      <h2 style="font-family:var(--font-head);margin:6px 0 2px;font-size:28px">${U.esc(e.titel)}</h2>
      ${e.original && e.original !== e.titel ? `<div style="color:var(--text-muted)">${U.esc(e.original)}</div>` : ""}
      <div class="ev-facts">
        <div><small>Wann</small><b>${U.esc(when(e))}</b></div>
        <div><small>Wo</small><b>${U.esc([e.ort, e.land].filter(Boolean).join(", ") || "–")}</b></div>
        <div><small>Veranstalter</small><b>${U.esc(e.veranstalter || "–")}</b></div>
        <div><small>Steuerung</small><b>${U.esc(e.steuerung || "–")}</b></div>
        <div><small>Sieger</small><b>${e.sieger ? "🏆 " + U.esc(e.sieger) : "–"}</b></div>
      </div>
      ${e.kurz ? `<p style="color:var(--text-secondary)">${U.esc(e.kurz)}</p>` : ""}
      ${e.ergebnis ? `<p><b>Ergebnis:</b> ${U.esc(e.ergebnis)}</p>` : ""}
      ${(e.teilnehmer || []).length ? `<h3 style="margin:18px 0 8px">🤖 Teilnehmer</h3><div class="chips">${e.teilnehmer.map(t => `<span class="chip">${U.esc(t)}</span>`).join("")}</div>` : ""}
      ${rs.length ? `<h3 style="margin:18px 0 8px">Roboter aus unserer Datenbank</h3><div class="chips">${rs.map(r => `<button class="chip" data-robot="${U.esc(r.id)}">${U.TYPE_ICON[r.typ] || "🤖"} ${U.esc(r.name)} · Profil →</button>`).join("")}</div>` : ""}
      ${vids(e).length ? `<h3 style="margin:22px 0 10px">🎬 Videos</h3><div class="gallery">${vids(e).map(v => `<figure class="vid" data-yt="${U.esc(v.youtube)}" data-embed="${embed ? 1 : 0}">
          <a href="${U.esc(U.ytUrl(v))}" target="_blank" rel="noopener noreferrer" class="yt"><img src="${U.esc(U.ytThumb(v))}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="play">▶</span></a>
          <figcaption>${U.esc(v.titel || "")}<br><small>${v.offiziell ? "✔ offizieller Kanal: " : ""}${U.esc(v.kanal || "")}</small></figcaption></figure>`).join("")}</div>` : ""}
      ${srcs(e).length ? `<h3 style="margin:22px 0 8px">📰 Quellen</h3><ul class="ev-src">${srcs(e).map(q => `<li>${U.link(q.url, q.titel || q.url)}${q.quelle ? ` <small>· ${U.esc(q.quelle)}</small>` : ""}</li>`).join("")}</ul>` : ""}
    </div>`;
    m.hidden = false;
    m.querySelectorAll("figure.vid[data-embed='1'] a.yt").forEach(a => a.addEventListener("click", ev => {
      ev.preventDefault();
      const yid = a.closest("figure").dataset.yt;
      a.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yid)}?autoplay=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }));
    const close = () => { m.hidden = true; m.innerHTML = ""; document.removeEventListener("keydown", onKey); };
    const onKey = ev => { if (ev.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    m.onclick = ev => {
      const rb = ev.target.closest("[data-robot]"); if (rb) { U.openRobot(rb.dataset.robot); return; }
      if (ev.target === m || ev.target.closest(".close")) close();
    };
  };

  window.Sport = S;
})();
