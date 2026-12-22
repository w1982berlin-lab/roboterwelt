/* Seite 4: News & öffentliche Infos über Roboter */
(function () {
  const P = { q: "", lang: "alle", days: "alle", robot: "alle", source: "alle", shown: 48 };
  const PAGE = 48;

  P.mount = function (view, param) {
    document.body.className = "globe-dim";
    World.shift(0);
    World.clear();
    World.fly(25, 30, 2.8, 2000);
    P.robot = param && U.byId(param) ? param : "alle";
    P.shown = PAGE;

    const robotsWithNews = U.ROBOTS.map(r => ({ r, n: U.newsFor(r.id).length })).filter(x => x.n).sort((a, b) => b.n - a.n);
    const sources = Object.entries(U.NEWS.reduce((m, n) => (m[n.quelle || "?"] = (m[n.quelle || "?"] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]);
    const week = U.NEWS.filter(n => U.ago(n.datum).match(/heute|gestern|vor [1-7] Tagen/)).length;
    const withWiki = U.ROBOTS.filter(r => U.wikiFor(r.id)).length;
    const stand = window.ROBOT_NEWS_STAND || "";

    view.innerHTML = `
    <div class="page enter">
      <section class="section tech-head">
        <div class="section-head">
          <div><div class="eyebrow">Öffentliche Quellen</div><h2>News &amp; Infos</h2></div>
          <p>Alle gesammelten Nachrichten über Roboter aus öffentlichen Quellen (IEEE Spectrum, Google News u.a.) und öffentliche Infos aus Wikipedia.
          ${stand ? `<br><span class="source">Zuletzt gesammelt: ${U.esc(stand)} · neu sammeln mit <b>news-sammeln.bat</b></span>` : ""}</p>
        </div>
        <div class="stats">
          <div class="panel stat"><div class="v">${U.NEWS.length}</div><div class="l">Nachrichten gesammelt</div></div>
          <div class="panel stat"><div class="v">${week}</div><div class="l">aus den letzten 7 Tagen</div></div>
          <div class="panel stat"><div class="v">${robotsWithNews.length}</div><div class="l">Roboter mit eigenen News</div></div>
          <div class="panel stat"><div class="v">${sources.length}</div><div class="l">verschiedene Quellen</div></div>
          <div class="panel stat"><div class="v">${withWiki}</div><div class="l">Roboter mit Wikipedia-Infos</div></div>
        </div>

        <div class="toolbar">
          <input class="search" id="nq" placeholder="🔎 In Nachrichten suchen…" value="${U.esc(P.q)}">
          <select class="sel" id="nrobot" aria-label="Roboter">
            <option value="alle">🤖 Alle Roboter</option>
            ${robotsWithNews.map(x => `<option value="${U.esc(x.r.id)}" ${x.r.id === P.robot ? "selected" : ""}>${U.esc(x.r.name)} (${x.n})</option>`).join("")}
          </select>
          <select class="sel" id="nsource" aria-label="Quelle">
            <option value="alle">📰 Alle Quellen</option>
            ${sources.slice(0, 40).map(([s, n]) => `<option value="${U.esc(s)}">${U.esc(s)} (${n})</option>`).join("")}
          </select>
          <div class="chips" id="nlang">
            ${[["alle", "🌐 Alle Sprachen"], ["de", "Deutsch"], ["en", "Englisch"]].map(([k, l]) => `<button class="chip ${P.lang === k ? "on" : ""}" data-k="${k}">${l}</button>`).join("")}
          </div>
          <div class="chips" id="ndays">
            ${[["7", "7 Tage"], ["30", "30 Tage"], ["alle", "Alles"]].map(([k, l]) => `<button class="chip ${P.days === k ? "on" : ""}" data-k="${k}">${l}</button>`).join("")}
          </div>
        </div>

        <div class="news-layout">
          <div>
            <p class="sub" id="ncount"></p>
            <div class="news-grid" id="ngrid"></div>
            <div style="text-align:center;margin-top:18px"><button class="btn ghost" id="nmore">Mehr anzeigen</button></div>
          </div>
          <aside class="side-sticky">
            <div class="panel"><h3>Roboter im Gespräch</h3><p class="sub">Anzahl Nachrichten pro Roboter · Klick = filtern</p><div id="nchart"></div></div>
            <div class="panel" id="nwiki"></div>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div><div class="eyebrow">Wissen</div><h2>Öffentliche Infos zu jedem Roboter</h2></div>
          <p>Zusammenfassungen aus Wikipedia (frei verfügbar) und die offizielle Quelle des Herstellers. Klick = alle Details.</p>
        </div>
        <div class="wiki-grid" id="wgrid"></div>
      </section>
      <footer class="foot">Nachrichten gehören den jeweiligen Verlagen – hier nur Überschrift + Link · Wikipedia-Texte unter CC BY-SA</footer>
    </div>`;

    const $ = s => view.querySelector(s);
    const refresh = () => { P.shown = PAGE; drawList(view); drawSide(view); };
    $("#nq").addEventListener("input", e => { P.q = e.target.value; refresh(); });
    $("#nrobot").addEventListener("change", e => { P.robot = e.target.value; refresh(); });
    $("#nsource").addEventListener("change", e => { P.source = e.target.value; refresh(); });
    [["#nlang", "lang"], ["#ndays", "days"]].forEach(([sel, key]) => $(sel).addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      P[key] = b.dataset.k;
      view.querySelectorAll(sel + " .chip").forEach(c => c.classList.toggle("on", c === b));
      refresh();
    }));
    $("#nmore").addEventListener("click", () => { P.shown += PAGE; drawList(view); });
    view.firstElementChild.addEventListener("click", e => {
      if (e.target.closest("a")) return;            // Links (Artikel, Wikipedia) normal öffnen
      const t = e.target.closest("[data-open]"); if (t) U.openRobot(t.dataset.open);
    });

    Charts.hbar($("#nchart"), robotsWithNews.slice(0, 12).map(x => ({
      label: x.r.name.length > 18 ? x.r.name.slice(0, 17) + "…" : x.r.name, value: x.n, sub: x.r.hersteller,
      onClick: () => { P.robot = x.r.id; $("#nrobot").value = x.r.id; refresh(); window.scrollTo({ top: $("#ngrid").offsetTop - 120, behavior: "smooth" }); }
    })), { digits: 0, width: 420, labelW: 140, labelHead: "Roboter", valueHead: "Nachrichten", title: "Roboter im Gespräch" });

    drawList(view);
    drawSide(view);
    drawWiki(view);
  };
  P.unmount = function () { };

  function filtered() {
    const q = P.q.trim().toLowerCase();
    const cutoff = P.days === "alle" ? "" : new Date(Date.now() - Number(P.days) * 864e5).toISOString().slice(0, 10);
    return U.NEWS.filter(n =>
      (P.robot === "alle" || n.robotId === P.robot) &&
      (P.source === "alle" || n.quelle === P.source) &&
      (P.lang === "alle" || n.sprache === P.lang) &&
      (!cutoff || (n.datum || "") >= cutoff) &&
      (!q || (n.titel + " " + (n.quelle || "")).toLowerCase().includes(q)));
  }

  function drawList(view) {
    const list = filtered();
    const grid = view.querySelector("#ngrid");
    view.querySelector("#ncount").textContent = `${list.length} Nachrichten gefunden` + (list.length > P.shown ? ` · ${P.shown} angezeigt` : "");
    const today = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
    grid.innerHTML = list.slice(0, P.shown).map(n => {
      const r = n.robotId ? U.byId(n.robotId) : null;
      const url = U.safeUrl(n.link);
      return `<article class="news-card ${(n.datum || "") >= today ? "hot" : ""}">
        <div class="d"><span>${U.FLAG[n.sprache] || "📰"} ${U.esc(n.quelle || "")}</span><span>${U.esc(U.ago(n.datum))}</span></div>
        ${url ? `<a class="t" href="${U.esc(url)}" target="_blank" rel="noopener noreferrer">${U.esc(n.titel)}</a>` : `<div class="t">${U.esc(n.titel)}</div>`}
        <div class="o">${r ? `<button class="tag" data-open="${U.esc(r.id)}">${U.TYPE_ICON[r.typ] || "🤖"} ${U.esc(r.name)}</button>` : ""}
          ${n.ort ? `<span>📍 ${U.esc(n.ort)}</span>` : ""}${url ? `<span style="margin-left:auto">${U.link(url, "Lesen ↗")}</span>` : ""}</div>
      </article>`;
    }).join("") || `<div class="panel">Keine Nachrichten für diese Auswahl.${U.NEWS.length ? "" : " Starte <b>news-sammeln.bat</b>, um Nachrichten zu holen."}</div>`;
    view.querySelector("#nmore").style.display = list.length > P.shown ? "" : "none";
  }

  // Seitenleiste: Infos zum gewählten Roboter (oder Hinweis)
  function drawSide(view) {
    const box = view.querySelector("#nwiki");
    const r = P.robot !== "alle" ? U.byId(P.robot) : null;
    if (!r) {
      box.innerHTML = `<h3>📚 Öffentliche Infos</h3><p class="sub" style="margin:0">Wähle oben einen Roboter – dann stehen hier seine Wikipedia-Infos und die offizielle Quelle.</p>`;
      return;
    }
    const w = U.wikiFor(r.id);
    box.innerHTML = `<h3>${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.name)}</h3>
      <p class="sub">${U.esc(r.hersteller)} · ${U.esc(r.land)} · ${U.score(r)} Punkte</p>
      ${w ? U.wikiBox(w) : `<p class="sub">Kein passender Wikipedia-Artikel gefunden.</p>`}
      <p style="font-size:13px;margin:10px 0">${U.esc(r.kurz || "")}</p>
      <button class="btn" data-open="${U.esc(r.id)}">Alle Details</button>`;
  }

  function drawWiki(view) {
    const items = U.ranked().map(x => x.r).concat(U.ROBOTS.filter(r => r.status === "Eingestellt"));
    view.querySelector("#wgrid").innerHTML = items.map(r => {
      const w = U.wikiFor(r.id);
      const n = U.newsFor(r.id).length;
      return `<div class="panel wiki-card" data-open="${U.esc(r.id)}">
        <div class="eyebrow" style="margin-bottom:8px">${U.TYPE_ICON[r.typ] || ""} ${U.esc(r.name)} · ${U.esc(r.hersteller)}</div>
        ${w ? U.wikiBox(w) : `<p class="sub" style="margin:0 0 6px">${U.esc(r.kurz || "")}</p>`}
        <div class="badges" style="margin-top:10px"><span class="badge">📰 ${n} Nachrichten</span>
          <span class="badge">🔓 ${U.openness(r)} % Daten öffentlich</span>
          ${w ? "" : '<span class="badge">kein Wikipedia-Artikel</span>'}</div>
      </div>`;
    }).join("");
  }

  window.PageNews = P;
})();
