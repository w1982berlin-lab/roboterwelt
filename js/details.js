/* Info-Fenster: Technik im Detail + Geschichte & Versionen (2000 bis heute) */
(function () {
  const TECH = () => window.ROBOT_TECH || {};
  const VERS = () => window.ROBOT_VERSIONS || {};

  // Felder der Detail-Technik: [Schlüssel, Symbol, Bezeichnung, Formatierung]
  const n = (v, u) => U.esc(U.num(v)) + (u ? " " + u : "");
  const FIELDS = [
    ["aktoren", "⚙️", "Antrieb / Aktoren", (v, t) => U.esc(v) + (t.aktoren_anzahl != null ? ` <small>(${U.esc(t.aktoren_anzahl)} Aktoren)</small>` : "")],
    ["max_drehmoment_nm", "💪", "Max. Drehmoment", v => n(v, "Nm")],
    ["akku_wh", "🔋", "Akku", (v, t) => [n(v, "Wh"), t.akku_spannung_v != null ? n(t.akku_spannung_v, "V") : "", t.akku_chemie ? U.esc(t.akku_chemie) : ""].filter(Boolean).join(" · ")],
    ["ladezeit_h", "⚡", "Ladezeit", (v, t) => n(v, "h") + (t.akku_wechselbar === true ? " · Akku wechselbar" : t.akku_wechselbar === false ? " · fest eingebaut" : "")],
    ["rechner", "🧠", "Rechner / Chip", v => U.esc(v)],
    ["kameras", "📷", "Kameras", v => U.esc(v)],
    ["sensoren", "📡", "Sensoren", v => Array.isArray(v) ? v.map(U.esc).join(" · ") : U.esc(v)],
    ["software", "💻", "Software", v => U.esc(v)],
    ["schnittstellen", "🔌", "Schnittstellen", v => U.esc(v)],
    ["schutzklasse", "💧", "Schutzklasse", v => U.esc(v)],
    ["reichweite_mm", "📏", "Reichweite", v => n(v, "mm")],
    ["wiederholgenauigkeit_mm", "🎯", "Wiederholgenauigkeit", v => "± " + n(v, "mm")],
    ["betriebstemperatur", "🌡️", "Betriebstemperatur", v => U.esc(v)],
    ["material", "🧱", "Material", v => U.esc(v)],
    ["zertifizierungen", "✅", "Zertifizierungen", v => U.esc(v)],
    ["wartung", "🔧", "Wartung & Service", v => U.esc(v)]
  ];
  const has = v => v != null && v !== "" && !(Array.isArray(v) && !v.length);

  U.tech = id => TECH()[id] || null;
  U.techCount = id => { const t = U.tech(id); return t ? FIELDS.filter(([k]) => has(t[k])).length : 0; };

  U.techBlock = r => {
    const t = U.tech(r.id);
    if (!window.ROBOT_TECH) return "";
    if (!t) return `<h3 style="margin:24px 0 8px">🔧 Technik im Detail</h3><p class="sub">Für diesen Roboter wurden noch keine Detaildaten gefunden.</p>`;
    const known = FIELDS.filter(([k]) => has(t[k]));
    const missing = FIELDS.filter(([k]) => !has(t[k]));
    const srcs = (t.quellen || []).filter(q => q && U.safeUrl(q.url));
    return `<h3 style="margin:24px 0 8px">🔧 Technik im Detail <small style="color:var(--text-muted);font-weight:400">${known.length} von ${FIELDS.length} Angaben veröffentlicht</small></h3>
      ${known.length ? `<div class="tech-grid">${known.map(([k, ic, l, f]) => `<div class="tg"><span class="ic">${ic}</span><div><small>${l}</small><div>${f(t[k], t)}</div></div></div>`).join("")}</div>` : ""}
      ${t.hinweis ? `<p class="source">ℹ️ ${U.esc(t.hinweis)}</p>` : ""}
      ${missing.length ? `<p class="source">🔒 Nicht veröffentlicht: ${missing.map(([, , l]) => l).join(", ")}</p>` : ""}
      ${srcs.length ? `<p class="source">Quellen: ${srcs.map(q => U.link(q.url, (q.art ? q.art + ": " : "") + (q.titel || new URL(q.url).hostname))).join(" · ")}</p>` : ""}`;
  };

  /* ---------- Geschichte & Versionen ---------- */
  U.versions = id => (VERS()[id] || []).filter(v => v && v.modell)
    .slice().sort((a, b) => (a.jahr || 0) - (b.jahr || 0) || String(a.datum || "").localeCompare(String(b.datum || "")));

  U.versionBlock = r => {
    const vs = U.versions(r.id);
    if (!vs.length) return "";
    const sp = s => s ? [["hoehe_cm", "cm"], ["gewicht_kg", "kg"], ["dof", "DoF"]].filter(([k]) => s[k] != null).map(([k, u]) => `<span>${U.esc(U.num(s[k]))} ${u}</span>`).join("") : "";
    return `<h3 style="margin:24px 0 10px">🕰️ Geschichte & Versionen <small style="color:var(--text-muted);font-weight:400">${vs.length} ${vs.length === 1 ? "Version" : "Versionen"} · ${U.esc(vs[0].jahr)}–${U.esc(vs[vs.length - 1].jahr)}</small></h3>
      <ol class="ver-line">${vs.map((v, i) => `<li class="${i === vs.length - 1 ? "now" : ""}">
        <span class="yr">${U.esc(v.jahr || "?")}</span>
        <div><b>${U.esc(v.modell)}</b>${v.datum ? ` <small>${U.esc(U.date(v.datum))}</small>` : ""}
          ${v.neu ? `<p>${U.esc(v.neu)}</p>` : ""}
          ${sp(v.specs) ? `<div class="mini-specs">${sp(v.specs)}</div>` : ""}
          ${U.safeUrl(v.quelle) ? `<small>${U.link(v.quelle, "Quelle ↗")}</small>` : ""}</div></li>`).join("")}</ol>`;
  };

  /* ---------- Zeitreise 2000 – heute (Kategorie-Seiten) ---------- */
  const year = r => Number(String(r.vorgestellt || "").slice(0, 4)) || null;
  U.timeTravel = robots => {
    const list = robots.filter(year).sort((a, b) => String(a.vorgestellt).localeCompare(String(b.vorgestellt)));
    if (!list.length) return "";
    const y0 = Math.min(2000, ...list.map(year)), y1 = Math.max(new Date().getFullYear(), ...list.map(year));
    const byYear = {};
    list.forEach(r => (byYear[year(r)] = byYear[year(r)] || []).push(r));
    const years = []; for (let y = y0; y <= y1; y++) years.push(y);
    return `<div class="time-travel" role="list">${years.map(y => `<div class="tt-year ${byYear[y] ? "has" : ""}" role="listitem">
        <div class="tt-robots">${(byYear[y] || []).map(r => {
          const b = U.media(r.id).bilder[0];
          return `<button class="tt-bot ${r.status === "Eingestellt" ? "off" : ""}" data-open="${U.esc(r.id)}" title="${U.esc(r.name)} · ${U.esc(r.hersteller)} · ${U.esc(r.status)}">
            ${b ? `<img src="${U.esc(b.thumb || b.url)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<span class="tt-ic">${U.TYPE_ICON[r.typ] || "🤖"}</span>`}
            <span class="tt-name">${U.esc(r.name)}</span></button>`;
        }).join("")}</div>
        <div class="tt-label">${y}</div></div>`).join("")}</div>`;
  };
})();
