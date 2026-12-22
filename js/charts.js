/* Schlanke SVG-Diagramme: Balken (horizontal) + Säulen, mit Hover-Tooltip und Tabellenansicht */
(function () {
  const C = {};
  const NS = "http://www.w3.org/2000/svg";

  // rows: [{label, value, sub?}]  opts: {color, unit, digits, width, labelW}
  C.hbar = function (host, rows, opts = {}) {
    const color = opts.color || "var(--series-1)";
    const W = opts.width || 520, labelW = opts.labelW || 130, valW = 70;
    const rowH = 30, barH = 14, top = 6;
    const H = top + rows.length * rowH;
    const max = Math.max(...rows.map(r => r.value), 0) || 1;
    const plotW = W - labelW - valW;
    const fmt = v => U.num(v, opts.digits) + (opts.unit ? " " + opts.unit : "");

    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${U.esc(opts.title || "Balkendiagramm")}">`;
    // dezentes Raster bei 25/50/75/100 %
    [0.25, 0.5, 0.75, 1].forEach(f => {
      const x = labelW + plotW * f;
      s += `<line class="grid" x1="${x}" x2="${x}" y1="0" y2="${H}"/>`;
    });
    rows.forEach((r, i) => {
      const y = top + i * rowH;
      const w = Math.max(8, plotW * r.value / max);
      const by = y + (rowH - barH) / 2;
      // Datenende abgerundet (4px), Basis an der Achse eckig
      const path = `M${labelW},${by} h${w - 4} a4,4 0 0 1 4,4 v${barH - 8} a4,4 0 0 1 -4,4 h${-(w - 4)} z`;
      s += `<g class="row" data-i="${i}">
        <rect class="hit" x="0" y="${y}" width="${W}" height="${rowH}"/>
        <text x="${labelW - 10}" y="${y + rowH / 2 + 4}" text-anchor="end" class="${r.highlight ? "" : "muted"}">${U.esc(r.label)}</text>
        <path class="bar" d="${path}" fill="${r.color || color}"/>
        <text x="${labelW + w + 8}" y="${y + rowH / 2 + 4}">${U.esc(fmt(r.value))}</text>
      </g>`;
    });
    s += `</svg>`;
    host.innerHTML = s + tableView(rows, opts, fmt);
    bindTips(host, rows, (r) => `<b>${U.esc(r.label)}</b>${U.esc(fmt(r.value))}${r.sub ? `<div class="tt-sub">${U.esc(r.sub)}</div>` : ""}`);
  };

  // Säulen (z.B. Roboter-Geburten pro Jahr)
  C.columns = function (host, rows, opts = {}) {
    const color = opts.color || "var(--series-1)";
    const W = opts.width || 520, H = opts.height || 200, bottom = 24, topPad = 18;
    const max = Math.max(...rows.map(r => r.value), 0) || 1;
    const n = rows.length, gap = 2;
    const bw = (W - gap * (n - 1)) / n;
    const fmt = v => U.num(v, 0) + (opts.unit ? " " + opts.unit : "");
    let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${U.esc(opts.title || "Säulendiagramm")}">`;
    s += `<line class="grid" x1="0" x2="${W}" y1="${H - bottom}" y2="${H - bottom}"/>`;
    rows.forEach((r, i) => {
      const x = i * (bw + gap);
      const h = Math.max(r.value ? 2 : 0, (H - bottom - topPad) * r.value / max);
      const y = H - bottom - h;
      const rr = Math.min(4, bw / 2, h);
      const path = h ? `M${x},${H - bottom} v${-(h - rr)} a${rr},${rr} 0 0 1 ${rr},${-rr} h${bw - 2 * rr} a${rr},${rr} 0 0 1 ${rr},${rr} v${h - rr} z` : "";
      s += `<g class="row" data-i="${i}">
        <rect class="hit" x="${x}" y="0" width="${bw + gap}" height="${H}"/>
        <path class="bar" d="${path}" fill="${color}"/>
        ${r.value ? `<text x="${x + bw / 2}" y="${y - 5}" text-anchor="middle">${r.value}</text>` : ""}
        <text x="${x + bw / 2}" y="${H - 7}" text-anchor="middle" class="muted">${U.esc(r.label)}</text>
      </g>`;
    });
    s += `</svg>`;
    host.innerHTML = s + tableView(rows, opts, fmt);
    bindTips(host, rows, r => `<b>${U.esc(r.label)}</b>${U.esc(fmt(r.value))}${r.sub ? `<div class="tt-sub">${U.esc(r.sub)}</div>` : ""}`);
  };

  function tableView(rows, opts, fmt) {
    return `<details class="table-view"><summary>Als Tabelle anzeigen</summary>
      <table class="simple"><thead><tr><th>${U.esc(opts.labelHead || "Name")}</th><th>${U.esc(opts.valueHead || "Wert")}</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${U.esc(r.label)}</td><td class="n">${U.esc(fmt(r.value))}</td></tr>`).join("")}</tbody></table></details>`;
  }

  function bindTips(host, rows, html) {
    host.querySelectorAll("g.row").forEach(g => {
      const r = rows[Number(g.dataset.i)];
      g.addEventListener("pointerenter", e => U.showTip(html(r), e));
      g.addEventListener("pointermove", U.moveTip);
      g.addEventListener("pointerleave", U.hideTip);
      if (r.onClick) { g.style.cursor = "pointer"; g.addEventListener("click", r.onClick); }
    });
  }

  window.Charts = C;
})();
