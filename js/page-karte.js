/* Seite 2: Geburtskarte – wann und wo neue Roboter "geboren" werden */
(function () {
  const P = { timer: null, idx: 0, months: [], sel: null, tab: "events" };

  const monthKey = d => d.slice(0, 7);
  function buildMonths() {
    const now = new Date();
    const end = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");
    let start = U.EVENTS.length ? monthKey(U.EVENTS[0].datum) : "2020-01";
    if (start < "2015-01") start = "2015-01";
    const out = [];
    let [y, m] = start.split("-").map(Number);
    const last = U.EVENTS.length && monthKey(U.EVENTS[U.EVENTS.length - 1].datum) > end ? monthKey(U.EVENTS[U.EVENTS.length - 1].datum) : end;
    while ((y + "-" + String(m).padStart(2, "0")) <= last) {
      out.push(y + "-" + String(m).padStart(2, "0"));
      m++; if (m > 12) { m = 1; y++; }
    }
    return out;
  }
  const monthsBetween = (a, b) => { const [y1, m1] = a.split("-").map(Number), [y2, m2] = b.split("-").map(Number); return (y2 - y1) * 12 + (m2 - m1); };

  P.mount = function (view, param) {
    document.body.className = "globe-left";
    World.shift(-0.12);
    P.months = buildMonths();
    P.idx = P.months.length - 1;
    P.sel = null;
    const counts = P.months.map(mk => U.EVENTS.filter(e => monthKey(e.datum) === mk).length);
    const maxC = Math.max(...counts, 1);
    const years = [...new Set(P.months.map(m => m.slice(0, 4)))];

    view.innerHTML = `
    <div class="page enter map-page">
      <div class="panel map-legend">
        <div class="eyebrow">Live-Karte</div>
        <h1>Roboter-Geburten</h1>
        <p class="sub" style="margin-bottom:10px">Wann und wo neue Roboter vorgestellt, in Serie gebaut oder eingesetzt werden. Ziehe die Zeitleiste oder drücke ▶.</p>
        ${Object.values(U.GROUPS).map(g => `<div class="legend-row"><i class="swatch" style="background:${g.color}"></i>${g.label}</div>`).join("")}
        <div class="legend-row"><i class="swatch" style="background:transparent;border:2px solid #fff"></i>Pulsierende Ringe = in den letzten 4 Monaten</div>
        <div class="stats" style="margin:14px 0 0;grid-template-columns:1fr 1fr 1fr" id="mapStats"></div>
      </div>

      <div class="panel map-side">
        <div class="tabs">
          <button data-tab="events" class="${P.tab === "events" ? "on" : ""}">EREIGNISSE (${U.EVENTS.length})</button>
          <button data-tab="news" class="${P.tab === "news" ? "on" : ""}">NEWS (${U.NEWS.length})</button>
        </div>
        <div class="feed" id="feed"></div>
      </div>

      <div id="focusHost"></div>

      <div class="panel timeline">
        <button class="play" id="play" aria-label="Abspielen">▶</button>
        <div class="tl-track">
          <div class="tl-hist" id="hist">${counts.map((c, i) => `<i data-i="${i}" style="height:${c ? 10 + c / maxC * 90 : 3}%" title="${U.esc(P.months[i])}: ${c}"></i>`).join("")}</div>
          <input type="range" class="tl" id="slider" min="0" max="${P.months.length - 1}" value="${P.idx}" aria-label="Zeitleiste">
          <div class="tl-years">${years.map(y => { const i = P.months.indexOf(y + "-01"); return i < 0 ? "" : `<span style="left:${i / Math.max(1, P.months.length - 1) * 100}%">${y}</span>`; }).join("")}</div>
        </div>
        <div class="tl-date" id="tlDate"></div>
      </div>
    </div>`;

    view.querySelector("#slider").addEventListener("input", e => { stop(); P.idx = Number(e.target.value); render(); });
    view.querySelector("#play").addEventListener("click", () => P.timer ? stop() : play());
    view.querySelector(".tabs").addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      P.tab = b.dataset.tab;
      view.querySelectorAll(".tabs button").forEach(x => x.classList.toggle("on", x === b));
      drawFeed();
    });
    view.querySelector("#feed").addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const it = e.target.closest(".ev"); if (!it) return;
      if (it.dataset.ev != null) select(U.EVENTS[Number(it.dataset.ev)]);
      else if (it.dataset.news != null) {
        const n = U.NEWS[Number(it.dataset.news)];
        if (n && n.lat != null) { World.setSpin(false); World.fly(n.lat, n.lon, 1.0); }
      }
    });
    World.onPoint = d => d.ev && select(d.ev);

    render();
    drawFeed();
    World.fly(28, 20, 2.5);

    // Direktlink: #/karte/<roboter-id>
    if (param) {
      const r = U.byId(param);
      const evs = U.EVENTS.filter(e => e.robotId === param);
      if (evs.length) select(evs[evs.length - 1]);
      else if (r && r.lat != null) { World.setSpin(false); World.fly(r.lat, r.lon, 1.0); focusRobot(r); }
    }
  };

  P.unmount = function () { stop(); World.setSpin(true); };

  function play() {
    if (P.idx >= P.months.length - 1) P.idx = 0;
    document.getElementById("play").textContent = "❚❚";
    World.setSpin(true);
    P.timer = setInterval(() => {
      if (P.idx >= P.months.length - 1) { stop(); return; }
      P.idx++; document.getElementById("slider").value = P.idx; render();
    }, 380);
  }
  function stop() {
    clearInterval(P.timer); P.timer = null;
    const b = document.getElementById("play"); if (b) b.textContent = "▶";
  }

  function render() {
    const cur = P.months[P.idx];
    const [y, m] = cur.split("-");
    document.getElementById("tlDate").innerHTML = `${U.MONTHS[Number(m) - 1]} ${y}<small>Zeitpunkt der Karte</small>`;
    document.querySelectorAll("#hist i").forEach((el, i) => el.classList.toggle("past", i <= P.idx));

    const past = U.EVENTS.filter(e => monthKey(e.datum) <= cur && e.lat != null && e.lon != null);
    const recent = past.filter(e => monthsBetween(monthKey(e.datum), cur) < 4);
    const points = past.map(e => {
      const g = U.GROUPS[U.EVENT_GROUP(e.typ)];
      const isNew = recent.includes(e);
      const r = e.robotId ? U.byId(e.robotId) : null;
      return { lat: e.lat, lng: e.lon, alt: isNew ? 0.08 : 0.015, rad: isNew ? 0.55 : 0.32, color: g.color, ev: e,
        tip: World.tip(e.titel, `${U.esc(U.date(e.datum))} · ${U.esc(e.ort || "")}${r ? "<br>🤖 " + U.esc(r.name) : ""}`) };
    });
    const rings = recent.map(e => ({ lat: e.lat, lng: e.lon, color: U.GROUPS[U.EVENT_GROUP(e.typ)].color, maxR: 5, speed: 2, period: 900 }));
    if (P.sel && P.sel.lat != null && monthKey(P.sel.datum) <= cur) rings.push({ lat: P.sel.lat, lng: P.sel.lon, color: "#ffffff", maxR: 8, speed: 3, period: 700 });
    const seenLbl = new Set();
    const labels = recent.slice().reverse().filter(e => {   // pro Roboter nur das neueste Ereignis beschriften
      const k = e.robotId || e.titel; if (seenLbl.has(k)) return false; seenLbl.add(k); return true;
    }).map(e => {
      const r = e.robotId ? U.byId(e.robotId) : null;
      return { lat: e.lat, lng: e.lon, text: r ? r.name : e.titel.slice(0, 28), size: 0.9, alt: 0.09 };
    });
    World.set({ points, rings, labels });

    const yr = cur.slice(0, 4);
    const born = past.filter(e => e.typ === "Geburt").length;
    const thisYear = past.filter(e => e.datum.startsWith(yr) && e.typ === "Geburt").length;
    document.getElementById("mapStats").innerHTML = [
      [born, "Geburten gesamt"], [thisYear, "Geburten " + yr], [recent.length, "aktiv (4 Mon.)"]
    ].map(([v, l]) => `<div><div style="font-family:var(--font-head);font-size:22px;font-weight:700">${v}</div><div style="font-size:11px;color:var(--text-secondary)">${l}</div></div>`).join("");

    if (P.tab === "events") markFuture();
  }

  function drawFeed() {
    const feed = document.getElementById("feed");
    if (P.tab === "events") {
      const items = U.EVENTS.map((e, i) => ({ e, i })).reverse();
      feed.innerHTML = items.map(({ e, i }) => {
        const g = U.GROUPS[U.EVENT_GROUP(e.typ)];
        const r = e.robotId ? U.byId(e.robotId) : null;
        return `<div class="ev ${P.sel === e ? "sel" : ""}" data-ev="${i}" data-m="${monthKey(e.datum)}">
          <i class="dot" style="background:${g.color}"></i>
          <div><div class="d">${U.esc(U.date(e.datum))} · ${U.esc(e.typ)}</div>
          <div class="t">${U.esc(e.titel)}</div>
          <div class="x">${U.esc(e.text || "")}</div>
          <div class="o">📍 ${U.esc(e.ort || "")}${r ? " · 🤖 " + U.esc(r.name) : ""}</div></div></div>`;
      }).join("") || '<p class="sub">Noch keine Ereignisse.</p>';
      markFuture();
    } else {
      const stand = window.ROBOT_NEWS_STAND ? `<p class="sub" style="padding:4px 8px;margin:0">Zuletzt gesammelt: ${U.esc(window.ROBOT_NEWS_STAND)} · neu sammeln mit <b>news-sammeln.bat</b></p>` : "";
      feed.innerHTML = U.NEWS.length ? stand + U.NEWS.map((n, i) => {
        const r = n.robotId ? U.byId(n.robotId) : null;
        return `<div class="ev" data-news="${i}">
          <i class="dot" style="background:${n.lat != null ? "#4fd1ff" : "#6b7895"}"></i>
          <div><div class="d">${U.esc(U.date(n.datum))} · ${U.esc(n.quelle || "")}</div>
          <div class="t">${U.esc(n.titel)}</div>
          <div class="o">${r ? "🤖 " + U.esc(r.name) + " · " : ""}${n.ort ? "📍 " + U.esc(n.ort) + " · " : ""}${U.link(n.link, "Artikel lesen ↗")}</div></div></div>`;
      }).join("") : `<p class="sub" style="padding:10px">Noch keine News gesammelt.<br><br>Starte <b>news-sammeln.bat</b> im Ordner der Webseite – das Programm holt neue Roboter-Meldungen aus öffentlichen Nachrichten-Feeds.</p>`;
    }
  }

  function markFuture() {
    const cur = P.months[P.idx];
    document.querySelectorAll("#feed .ev[data-m]").forEach(el => el.classList.toggle("future", el.dataset.m > cur));
  }

  function select(e) {
    if (!e) return;
    stop();
    P.sel = e;
    // Zeitleiste mindestens bis zu diesem Ereignis
    const i = P.months.indexOf(monthKey(e.datum));
    if (i > P.idx) { P.idx = i; document.getElementById("slider").value = i; }
    render();
    if (P.tab === "events") {
      document.querySelectorAll("#feed .ev").forEach(el => el.classList.toggle("sel", U.EVENTS[Number(el.dataset.ev)] === e));
      const s = document.querySelector("#feed .ev.sel"); if (s) s.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
    if (e.lat != null) { World.setSpin(false); World.fly(e.lat, e.lon, 1.1); }
    const r = e.robotId ? U.byId(e.robotId) : null;
    const g = U.GROUPS[U.EVENT_GROUP(e.typ)];
    const host = document.getElementById("focusHost");
    host.innerHTML = `<div class="panel focus-card">
      <button class="close" aria-label="Schließen">✕</button>
      <div class="eyebrow" style="color:${g.color}">${U.esc(e.typ)} · ${U.esc(U.date(e.datum))}</div>
      <h3 style="margin:6px 0">${U.esc(e.titel)}</h3>
      <p class="sub" style="margin:0 0 8px">${U.esc(e.text || "")}</p>
      <div style="font-size:13px;color:var(--text-secondary)">📍 ${U.esc(e.ort || "")}</div>
      ${r ? robotMini(r) : ""}
      <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        ${r ? `<button class="btn" data-robot="${U.esc(r.id)}">🤖 ${U.esc(r.name)} – Details</button>` : ""}
        ${U.safeUrl(e.quelle) ? `<a class="btn ghost" href="${U.esc(e.quelle)}" target="_blank" rel="noopener noreferrer">Quelle ↗</a>` : ""}
      </div></div>`;
    bindFocus(host);
  }

  // Kurzinfo zum Roboter in der Info-Karte
  function robotMini(r) {
    const sp = [["hoehe_cm", "cm"], ["gewicht_kg", "kg"], ["dof", "DoF"], ["nutzlast_kg", "kg Last"]]
      .map(([k, u]) => `<span>${U.spec(r, k) != null ? U.esc(U.num(U.spec(r, k))) + " " + u : "🔒 " + u}</span>`).join("");
    const n = U.newsFor(r.id)[0];
    return `<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <b>${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.name)}</b>
        <span class="badge" style="font-family:var(--font-head)">${U.score(r)} Punkte</span></div>
      <div style="font-size:12px;color:var(--text-muted)">${U.esc(r.hersteller)} · ${U.esc(r.status)} · seit ${U.esc((r.vorgestellt || "").slice(0, 4))}</div>
      <div class="mini-specs" style="margin:8px 0 0">${sp}</div>
      ${n ? `<div style="margin-top:8px">${U.newsItem(n, false)}</div>` : ""}
    </div>`;
  }

  function focusRobot(r) {
    const host = document.getElementById("focusHost");
    host.innerHTML = `<div class="panel focus-card"><button class="close" aria-label="Schließen">✕</button>
      <div class="eyebrow">${U.TYPE_ICON[r.typ] || ""} Geburtsort</div><h3 style="margin:6px 0">${U.esc(r.name)}</h3>
      <p class="sub">${U.esc(r.hersteller)} · ${U.esc(r.stadt || "")} ${U.esc(r.land)} · vorgestellt ${U.esc(U.date(r.vorgestellt))}</p>
      <button class="btn" data-robot="${U.esc(r.id)}">Details</button></div>`;
    bindFocus(host);
  }
  function bindFocus(host) {
    host.querySelector(".close").onclick = () => { host.innerHTML = ""; P.sel = null; World.setSpin(true); render(); };
    const b = host.querySelector("[data-robot]"); if (b) b.onclick = () => U.openRobot(b.dataset.robot);
  }

  window.PageKarte = P;
})();
