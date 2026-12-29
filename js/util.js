/* Hilfsfunktionen, Bewertung, Tooltip, 3D-Neigung, Detail-Fenster */
(function () {
  const U = {};

  U.ROBOTS = Array.isArray(window.ROBOTS) ? window.ROBOTS : [];
  U.EVENTS = (Array.isArray(window.ROBOT_EVENTS) ? window.ROBOT_EVENTS : [])
    .filter(e => e && e.datum).sort((a, b) => a.datum.localeCompare(b.datum));
  U.DENSITY = Array.isArray(window.ROBOT_DENSITY) ? window.ROBOT_DENSITY : [];
  U.NEWS = (Array.isArray(window.ROBOT_NEWS) ? window.ROBOT_NEWS : [])
    .filter(n => n && n.titel).sort((a, b) => String(b.datum || "").localeCompare(String(a.datum || "")));
  U.INFOS = (window.ROBOT_INFOS && typeof window.ROBOT_INFOS === "object") ? window.ROBOT_INFOS : {};
  U.newsFor = id => U.NEWS.filter(n => n.robotId === id);
  /* ---------- Medien: echte Fotos (Wikimedia Commons, freie Lizenz), YouTube, Kataloge ---------- */
  U.media = id => {
    const m = (window.ROBOT_MEDIA && window.ROBOT_MEDIA[id]) || {};
    const ok = x => x && U.safeUrl(x.url || x.thumb || "");
    return {
      bilder: (m.bilder || []).filter(ok),
      videos: (m.videos || []).filter(v => v && /^[\w-]{6,20}$/.test(v.youtube || "")),
      katalog: (m.katalog || []).filter(k => k && U.safeUrl(k.url))
    };
  };
  U.ytUrl = v => "https://www.youtube.com/watch?v=" + encodeURIComponent(v.youtube);
  U.ytThumb = v => "https://i.ytimg.com/vi/" + encodeURIComponent(v.youtube) + "/hqdefault.jpg";
  U.credit = b => `Foto: ${U.esc(b.autor || "unbekannt")} · ${U.safeUrl(b.lizenz_url) ? `<a href="${U.esc(b.lizenz_url)}" target="_blank" rel="noopener noreferrer">${U.esc(b.lizenz || "Lizenz")}</a>` : U.esc(b.lizenz || "")} · ${U.link(b.quelle, "Wikimedia Commons")}`;
  // Medien-Feld einer Karte: eigenes Foto / 3D (umschaltbar). Videos nur im Info-Fenster.
  U.mediaBlock = (r, opts = {}) => {
    const m = U.media(r.id);
    const mode = opts.mode || (m.bilder.length ? "foto" : "3d");
    return `<div class="media ${opts.big ? "big" : ""}" data-id="${U.esc(r.id)}" data-mode="${mode}" ${opts.own ? "data-own" : ""}>
      <div class="media-view">${U.mediaView(r, mode, opts)}</div>
      <div class="media-tabs" role="tablist">
        ${m.bilder.length ? `<button data-mode="foto" class="${mode === "foto" ? "on" : ""}" title="Echtes Foto">📷</button>` : ""}
        <button data-mode="3d" class="${mode === "3d" ? "on" : ""}" title="3D-Modell (symbolisch)">🧊</button>
      </div></div>`;
  };
  U.mediaView = (r, mode, opts = {}) => {
    const m = U.media(r.id);
    if (mode === "foto" && m.bilder[0]) {
      const b = m.bilder[0];
      return `<img src="${U.esc(b.thumb || b.url)}" alt="${U.esc(r.name)} – ${U.esc(b.titel || "Foto")}" loading="lazy" referrerpolicy="no-referrer">
        ${b.vorgaenger || /Vorgänger|frühere Generation|Modellreihe/i.test(b.titel || "") ? `<span class="pre-badge" title="${U.esc(b.titel || "")}">⚠ Foto zeigt Vorgängermodell</span>` : ""}
        <div class="credit">${U.credit(b)}</div>`;
    }
    if (mode === "video" && m.videos[0]) {
      const v = m.videos[0];
      return `<a class="yt" href="${U.esc(U.ytUrl(v))}" target="_blank" rel="noopener noreferrer" title="${U.esc(v.titel || "")}">
        <img src="${U.esc(U.ytThumb(v))}" alt="Video: ${U.esc(v.titel || r.name)}" loading="lazy" referrerpolicy="no-referrer">
        <span class="play">▶</span><span class="yt-cap">${v.offiziell ? "✔ " : ""}${U.esc(v.kanal || "YouTube")} · ${U.esc(v.titel || "")}</span></a>`;
    }
    return `<canvas class="r3d" data-r3d="${U.esc(r.id)}" ${opts.own ? "data-big" : ""} aria-label="3D-Modell ${U.esc(r.name)}"></canvas>
      <div class="r3d-cap">${window.Robot3D ? Robot3D.caption(r) : ""}<span class="sym">symbolisch · ziehen = drehen</span></div>`;
  };
  // Klick auf 📷/🎬/🧊 in einem Bereich behandeln
  U.bindMedia = root => {
    root.addEventListener("click", e => {
      const b = e.target.closest(".media-tabs button"); if (!b) return;
      e.stopPropagation(); e.preventDefault();
      const box = b.closest(".media"), r = U.byId(box.dataset.id);
      box.dataset.mode = b.dataset.mode;
      box.querySelector(".media-view").innerHTML = U.mediaView(r, b.dataset.mode, { big: box.classList.contains("big"), own: box.hasAttribute("data-own") });
      box.querySelectorAll(".media-tabs button").forEach(x => x.classList.toggle("on", x === b));
      if (b.dataset.mode === "3d" && window.Robot3D) Robot3D.attach(box);
    }, true);
  };
  U.mediaLinks = r => {
    const m = U.media(r.id), out = [];
    const man = m.katalog.find(k => k.typ === "anleitung" && k.format === "pdf") || m.katalog.find(k => k.typ === "anleitung");
    if (man) out.push(`<a class="manual" href="${U.esc(man.url)}" target="_blank" rel="noopener noreferrer" title="${U.esc(man.titel || "Anleitung")}">📘 Anleitung</a>`);
    const pdf = m.katalog.find(k => k.typ === "pdf"); if (pdf) out.push(`<a href="${U.esc(pdf.url)}" target="_blank" rel="noopener noreferrer">📄 Datenblatt</a>`);
    const page = m.katalog.find(k => k.typ === "seite") || (U.safeUrl(r.quelle) ? { url: r.quelle } : null);
    if (page) out.push(`<a href="${U.esc(page.url)}" target="_blank" rel="noopener noreferrer">🌐 Produktseite</a>`);
    return out.join("");
  };
  U.wikiFor = id => (U.INFOS[id] && U.INFOS[id].wiki) || null;
  U.FLAG = { de: '<span class="lang">DE</span>', en: '<span class="lang">EN</span>' };
  U.ago = iso => {
    if (!iso) return "";
    const d = Math.round((Date.now() - new Date(iso + "T12:00:00").getTime()) / 864e5);
    return d <= 0 ? "heute" : d === 1 ? "gestern" : d < 31 ? `vor ${d} Tagen` : U.date(iso);
  };
  U.newsItem = (n, withRobot = true) => {
    const r = withRobot && n.robotId ? U.byId(n.robotId) : null;
    const url = U.safeUrl(n.link);
    return `<article class="news-item">
      <div class="d">${U.FLAG[n.sprache] || "📰"} ${U.esc(U.ago(n.datum))} · ${U.esc(n.quelle || "")}</div>
      ${url ? `<a class="t" href="${U.esc(url)}" target="_blank" rel="noopener noreferrer">${U.esc(n.titel)} ↗</a>` : `<div class="t">${U.esc(n.titel)}</div>`}
      ${r || n.ort ? `<div class="o">${r ? `<button class="tag" data-open="${U.esc(r.id)}">${U.TYPE_ICON[r.typ] || "🤖"} ${U.esc(r.name)}</button>` : ""}${n.ort ? ` 📍 ${U.esc(n.ort)}` : ""}</div>` : ""}
    </article>`;
  };
  U.wikiBox = w => w ? `<div class="wiki">
      ${U.safeUrl(w.bild) ? `<img src="${U.esc(w.bild)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ""}
      <div><b>${U.esc(w.titel)}</b> <span class="badge">Wikipedia ${U.esc((w.sprache || "").toUpperCase())}</span>
      <p>${U.esc(w.text || "")}</p>${U.link(w.url, "Ganzen Artikel lesen ↗")}</div></div>` : "";

  // Text sicher in HTML einsetzen (auch News aus fremden Feeds)
  U.esc = s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  U.safeUrl = u => (typeof u === "string" && /^https?:\/\//i.test(u)) ? u : null;
  U.link = (u, label) => {
    const s = U.safeUrl(u);
    return s ? `<a href="${U.esc(s)}" target="_blank" rel="noopener noreferrer">${U.esc(label || "Quelle ↗")}</a>` : "";
  };

  const nf1 = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 1 });
  const nf0 = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 });
  const nfCache = {};
  U.num = (v, d) => {
    if (v == null || v === "") return null;
    if (d === undefined) return nf1.format(v);
    if (d === 0) return nf0.format(v);
    return (nfCache[d] = nfCache[d] || new Intl.NumberFormat("de-DE", { maximumFractionDigits: d })).format(v);
  };
  U.money = v => v == null ? null : new Intl.NumberFormat("de-DE", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
  const MONTHS = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
  U.MONTHS = MONTHS;
  U.date = iso => {
    if (!iso) return "";
    const [y, m, d] = iso.split("-");
    if (!m) return y;
    return (d && d !== "01" ? Number(d) + ". " : "") + MONTHS[Number(m) - 1] + " " + y;
  };

  /* ---------- Bewertung: der beste Roboter steht automatisch oben ---------- */
  U.WEIGHTS = { technik: 0.30, ki: 0.30, reife: 0.20, verfuegbarkeit: 0.20 };
  U.score = r => {
    const b = r.bewertung || {};
    let s = 0;
    for (const k in U.WEIGHTS) s += (Number(b[k]) || 0) * U.WEIGHTS[k];
    return Math.round(s * 10);
  };
  U.ranked = () => U.ROBOTS
    .filter(r => r.status !== "Eingestellt")
    .map(r => ({ r, s: U.score(r) }))
    .sort((a, b) => b.s - a.s || a.r.name.localeCompare(b.r.name))
    .map((x, i) => Object.assign(x, { rank: i + 1 }));
  U.byId = id => U.ROBOTS.find(r => r.id === id);

  /* ---------- Technische Daten ---------- */
  U.SPECS = [
    { k: "hoehe_cm", l: "Höhe", u: "cm" },
    { k: "gewicht_kg", l: "Gewicht", u: "kg" },
    { k: "dof", l: "Freiheitsgrade", u: "DoF" },
    { k: "hand_dof", l: "Hand-Freiheitsgrade", u: "DoF" },
    { k: "nutzlast_kg", l: "Nutzlast", u: "kg" },
    { k: "laufzeit_h", l: "Akkulaufzeit", u: "h" },
    { k: "geschwindigkeit_kmh", l: "Geschwindigkeit", u: "km/h" }
  ];
  U.TEXT_SPECS = [
    { k: "ki", l: "KI / Steuerung" }, { k: "sensoren", l: "Sensoren" }, { k: "antrieb", l: "Antrieb" }
  ];
  U.spec = (r, k) => (r.specs && r.specs[k] != null && r.specs[k] !== "") ? r.specs[k] : null;
  // Offenheit: wie viele technische Daten hat der Hersteller veröffentlicht?
  U.openness = r => {
    const keys = U.SPECS.map(s => s.k).concat(U.TEXT_SPECS.map(s => s.k));
    const known = keys.filter(k => U.spec(r, k) != null).length + (r.preis_usd != null ? 1 : 0);
    return Math.round(known / (keys.length + 1) * 100);
  };
  U.LOCK = '<span class="lock" title="Vom Hersteller nicht veröffentlicht">🔒 nicht öffentlich</span>';
  U.LOCK_SHORT = '<span class="lock" title="Vom Hersteller nicht veröffentlicht">🔒</span>';
  U.fmtSpec = (r, s) => { const v = U.spec(r, s.k); return v == null ? U.LOCK : U.esc(U.num(v)) + " " + s.u; };

  U.TYPE_ICON = { Humanoid: "🤖", Vierbeiner: "🐕", Industrie: "🦾", Service: "🛎️", Medizin: "⚕️" };
  // Ereignis-Arten auf der Karte: max. 3 Farben (validierte Slots 1–3)
  U.EVENT_GROUP = t => t === "Geburt" ? "geburt" : (t === "Update" ? "update" : "einsatz");
  U.GROUPS = {
    geburt:  { label: "Geburt – neuer Roboter vorgestellt", color: "#338ced" },
    einsatz: { label: "Serienstart / erster Einsatz", color: "#e76624" },
    update:  { label: "Update / neue Version", color: "#00a888" }
  };

  /* ---------- Tooltip ---------- */
  const tt = () => document.getElementById("tooltip");
  U.showTip = (html, ev) => {
    const t = tt(); t.innerHTML = html; t.classList.add("show"); U.moveTip(ev);
  };
  U.moveTip = ev => {
    const t = tt(); if (!ev) return;
    const x = Math.min(ev.clientX + 14, innerWidth - t.offsetWidth - 10);
    const y = Math.min(ev.clientY + 14, innerHeight - t.offsetHeight - 10);
    t.style.left = x + "px"; t.style.top = y + "px";
  };
  U.hideTip = () => tt().classList.remove("show");

  /* ---------- 3D-Neigung für Karten ---------- */
  U.tilt = (root, max = 10) => {
    root.querySelectorAll(".card, .tilt").forEach(card => {
      if (card._tilt) return; card._tilt = true;
      card.addEventListener("pointermove", e => {
        const b = card.getBoundingClientRect();
        const px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
        card.style.transform = `perspective(900px) rotateY(${(px - .5) * max}deg) rotateX(${(.5 - py) * max}deg) translateZ(6px)`;
        card.style.setProperty("--mx", px * 100 + "%"); card.style.setProperty("--my", py * 100 + "%");
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  };

  U.scoreRing = (s, size = 108) => {
    const r = 46, c = 2 * Math.PI * r, off = c * (1 - s / 100), gid = "rg" + (U._rg = (U._rg || 0) + 1);
    return `<div class="score-ring" style="width:${size}px;height:${size}px">
      <svg viewBox="0 0 108 108" aria-hidden="true">
        <defs><linearGradient id="${gid}" x1="0" x2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset="1" stop-color="#4fd1ff"/></linearGradient></defs>
        <circle cx="54" cy="54" r="${r}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8"/>
        <circle cx="54" cy="54" r="${r}" fill="none" stroke="url(#${gid})" stroke-width="8" stroke-linecap="round"
          stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
      </svg>
      <div class="num">${s}<small>PUNKTE</small></div></div>`;
  };

  /* ---------- Detail-Fenster ---------- */
  U.openRobot = id => {
    const r = U.byId(id); if (!r) return;
    const s = U.score(r);
    const rk = U.ranked().find(x => x.r.id === id);
    const b = r.bewertung || {};
    const evs = U.EVENTS.filter(e => e.robotId === id);
    const m = document.getElementById("modal");
    m.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${U.esc(r.name)}">
        <button class="close" aria-label="Schließen">✕</button>
        <div class="eyebrow">${window.Cards ? (k => k.icon + " " + U.esc(k.titel) + " · ") (Cards.KAT_BY_K[Cards.kat(r)]) : ""}${window.Cards && Cards.kat(r) === r.typ ? "" : (U.TYPE_ICON[r.typ] || "") + " " + U.esc(r.typ) + " · "}${rk ? "Rang " + rk.rank : U.esc(r.status)}</div>
        <div style="display:flex;gap:22px;align-items:center;margin-top:8px;flex-wrap:wrap">
          ${U.scoreRing(s, 96)}
          <div style="flex:1;min-width:220px">
            <h2 style="font-family:var(--font-head);margin:0;font-size:30px">${U.esc(r.name)}</h2>
            <div style="color:var(--text-secondary)">${U.esc(r.hersteller)} · ${U.esc(r.stadt || "")}${r.stadt ? ", " : ""}${U.esc(r.land)}</div>
            <div class="badges" style="margin-top:10px">
              <span class="badge status-${U.esc(r.status)}">${U.esc(r.status)}</span>
              <span class="badge">Vorgestellt: ${U.esc(U.date(r.vorgestellt))}</span>
              <span class="badge">Offenheit der Daten: ${U.openness(r)} %</span>
            </div>
          </div>
        </div>
        <p style="margin:18px 0 0">${U.esc(r.kurz || "")}</p>
        ${r.neu ? `<p style="margin:8px 0 0;color:var(--glow)">⚡ ${U.esc(r.neu)}</p>` : ""}
        <div class="modal-grid">
          <div>
            <h3 style="margin:0 0 8px">Technische Daten</h3>
            <div class="spec-list">
              ${U.SPECS.map(sp => `<div>${sp.l}</div><div>${U.fmtSpec(r, sp)}</div>`).join("")}
              <div>Preis</div><div>${r.preis_usd != null ? U.esc(U.money(r.preis_usd)) : U.LOCK}</div>
            </div>
            ${U.TEXT_SPECS.map(sp => `<p style="font-size:13px;margin:10px 0 0"><span style="color:var(--text-secondary)">${sp.l}:</span> ${U.spec(r, sp.k) != null ? U.esc(U.spec(r, sp.k)) : U.LOCK}</p>`).join("")}
          </div>
          <div>
            <h3 style="margin:0 0 8px">Bewertung (${s} Punkte)</h3>
            ${[["technik", "Technik"], ["ki", "KI"], ["reife", "Reife"], ["verfuegbarkeit", "Verfügbarkeit"]].map(([k, l]) => `
              <div class="rating-row"><span>${l} <small style="color:var(--text-muted)">×${U.WEIGHTS[k] * 100}%</small></span>
              <div class="track"><div class="fill" style="width:${(Number(b[k]) || 0) * 10}%"></div></div><b>${U.esc(b[k] ?? "–")}</b></div>`).join("")}
            <p class="source">Punkte = (Technik×30 % + KI×30 % + Reife×20 % + Verfügbarkeit×20 %) × 10</p>
            ${evs.length ? `<h3 style="margin:18px 0 6px">Lebenslauf</h3>
              ${evs.map(e => `<div style="font-size:13px;margin:6px 0"><span style="color:var(--text-muted)">${U.esc(U.date(e.datum))}</span> – ${U.esc(e.titel)} <span style="color:var(--text-muted)">(${U.esc(e.ort || "")})</span></div>`).join("")}` : ""}
          </div>
        </div>
        ${U.techBlock ? U.techBlock(r) : ""}
        ${U.versionBlock ? U.versionBlock(r) : ""}
        ${(() => {
          const md = U.media(id);
          const embed = /^https?:/.test(location.protocol);
          return `<h3 style="margin:24px 0 10px">🎞️ Bilder, Videos, Kataloge & Anleitungen</h3>
            <div class="gallery">
              ${md.bilder.map(b => `<figure><a href="${U.esc(U.safeUrl(b.quelle) || b.url)}" target="_blank" rel="noopener noreferrer"><img src="${U.esc(b.thumb || b.url)}" alt="${U.esc(b.titel || r.name)}" loading="lazy" referrerpolicy="no-referrer"></a>
                <figcaption>${U.esc(b.titel || "")}<br><small>${U.credit(b)}</small></figcaption></figure>`).join("")}
              ${md.videos.map(v => `<figure class="vid" data-yt="${U.esc(v.youtube)}" data-embed="${embed ? 1 : 0}">
                <a href="${U.esc(U.ytUrl(v))}" target="_blank" rel="noopener noreferrer" class="yt"><img src="${U.esc(U.ytThumb(v))}" alt="" loading="lazy" referrerpolicy="no-referrer"><span class="play">▶</span></a>
                <figcaption>${U.esc(v.titel || "")}<br><small>${v.offiziell ? "✔ offizieller Kanal: " : ""}${U.esc(v.kanal || "")}${v.datum ? " · " + U.esc(U.date(v.datum)) : ""}</small></figcaption></figure>`).join("")}
              ${!md.bilder.length && !md.videos.length ? `<div class="r3d-stage" style="max-width:420px"><canvas class="r3d" data-r3d="${U.esc(id)}"></canvas><div class="r3d-cap">${window.Robot3D ? Robot3D.caption(r) : ""}<span class="sym">kein freies Foto gefunden – symbolisches 3D-Modell</span></div></div>` : ""}
            </div>
            ${md.katalog.length ? `<div class="catalog">${md.katalog.slice().sort((x, y) => (x.typ === "anleitung" ? 0 : 1) - (y.typ === "anleitung" ? 0 : 1)).map(k => `<a class="btn ghost" href="${U.esc(k.url)}" target="_blank" rel="noopener noreferrer">${k.typ === "anleitung" ? "📘" : k.typ === "pdf" ? "📄" : "🌐"} ${U.esc(k.titel || (k.typ === "anleitung" ? "Anleitung" : "Katalog"))} ↗</a>`).join("")}</div>` : ""}`;
        })()}
        ${(() => {
          const w = U.wikiFor(id), ns = U.newsFor(id).slice(0, 6);
          return `<div class="modal-grid">
            <div><h3 style="margin:0 0 8px">📚 Öffentliche Infos</h3>
              ${w ? U.wikiBox(w) : `<p class="sub">Noch kein passender Wikipedia-Artikel gefunden.</p>`}
              ${U.safeUrl(r.quelle) ? `<p style="font-size:13px;margin:10px 0 0">🏭 Offizielle Seite / Quelle: ${U.link(r.quelle, new URL(r.quelle).hostname + " ↗")}</p>` : ""}
            </div>
            <div><h3 style="margin:0 0 8px">📰 Neueste Nachrichten (${U.newsFor(id).length})</h3>
              ${ns.length ? ns.map(n => U.newsItem(n, false)).join("") : `<p class="sub">Noch keine Nachrichten gesammelt – <b>news-sammeln.bat</b> starten.</p>`}
              ${U.newsFor(id).length > 6 ? `<a class="btn ghost" style="margin-top:8px" href="#/news/${encodeURIComponent(id)}">Alle Nachrichten zu ${U.esc(r.name)} →</a>` : ""}
            </div></div>`;
        })()}
        <div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap">
          <a class="btn" href="#/karte/${encodeURIComponent(r.id)}">🌍 Auf der Geburtskarte zeigen</a>
          ${U.safeUrl(r.quelle) ? `<a class="btn ghost" href="${U.esc(r.quelle)}" target="_blank" rel="noopener noreferrer">Offizielle Quelle ↗</a>` : ""}
        </div>
      </div>`;
    m.hidden = false;
    if (window.Robot3D) Robot3D.attach(m);
    // Video im Fenster abspielen (nur über http möglich, nicht per Doppelklick/file://)
    m.querySelectorAll("figure.vid[data-embed='1'] a.yt").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      const id = a.closest("figure").dataset.yt;
      a.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    }));
    const close = () => { m.hidden = true; m.innerHTML = ""; document.removeEventListener("keydown", onKey); };
    const onKey = e => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    m.onclick = e => { if (e.target === m || e.target.closest(".close") || e.target.closest("a[href^='#']")) close(); };
  };

  window.U = U;
})();
