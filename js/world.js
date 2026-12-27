/* Die 3D-Welt: ein Globus (globe.gl / three.js), den alle Seiten gemeinsam nutzen */
(function () {
  const TEX = "https://cdn.jsdelivr.net/npm/three-globe@2.45.0/example/img/";
  const W = { g: null, ok: false, spin: true, onPoint: null };

  W.init = function () {
    const el = document.getElementById("globe");
    if (typeof window.Globe !== "function") {
      el.innerHTML = '<div class="globe-fallback">3D-Globus konnte nicht geladen werden (Internetverbindung nötig).</div>';
      return;
    }
    try {
      W.g = new window.Globe(el, { animateIn: true })
        .globeImageUrl(TEX + "earth-night.jpg")        // Stadtlichter = wo Menschen leben
        .bumpImageUrl(TEX + "earth-topology.png")
        .backgroundImageUrl(TEX + "night-sky.png")
        .showAtmosphere(true).atmosphereColor("#3aa0ff").atmosphereAltitude(0.2)
        .width(innerWidth).height(innerHeight)
        .pointsMerge(false)
        .pointAltitude("alt").pointRadius("rad").pointColor("color")
        .pointLabel(d => d.tip || "")
        .onPointClick(d => W.onPoint && W.onPoint(d))
        .onPointHover(d => { el.style.cursor = d ? "pointer" : ""; })
        .ringColor(d => t => hexA(d.color, 1 - t))
        .ringMaxRadius("maxR").ringPropagationSpeed("speed").ringRepeatPeriod("period")
        .labelText("text").labelSize("size").labelColor(() => "rgba(238,243,255,.85)")
        .labelDotRadius(0.25).labelAltitude("alt").labelResolution(2).labelIncludeDot(false)
        .htmlElement(d => d.el).htmlAltitude(d => d.alt || 0.05)
        // Länderflächen (Lebensqualität)
        .polygonCapColor(d => d.color).polygonSideColor(() => "rgba(0,0,0,0.25)")
        .polygonStrokeColor(() => "rgba(170,205,255,0.28)")
        .polygonAltitude(d => d === W.hoverPoly ? 0.04 : 0.008)
        .polygonLabel(d => d.tip || "")
        .polygonsTransitionDuration(400)
        .onPolygonHover(d => { W.hoverPoly = d; W.g.polygonAltitude(W.g.polygonAltitude()); el.style.cursor = d ? "pointer" : ""; })
        .onPolygonClick(d => W.onPolygon && W.onPolygon(d));
      const c = W.g.controls();
      c.autoRotate = true; c.autoRotateSpeed = 0.35;
      c.enableZoom = false;  // Mausrad scrollt die Seite; Zoom über Knöpfe
      W.g.pointOfView({ lat: 25, lng: 40, altitude: 2.4 });
      W.ok = true;
    } catch (err) {
      console.error(err);
      el.innerHTML = '<div class="globe-fallback">3D-Darstellung (WebGL) wird von diesem Browser nicht unterstützt.</div>';
      return;
    }
    addEventListener("resize", () => { W.g.width(innerWidth).height(innerHeight); applyOffset(); });

    document.getElementById("zoomIn").onclick = () => W.zoom(0.7);
    document.getElementById("zoomOut").onclick = () => W.zoom(1.4);
    document.getElementById("spinToggle").onclick = () => { W.setSpin(!W.spin); };
  };

  /* Globus seitlich versetzen über die Kamera (kein Rand-Streifen wie bei CSS-Verschiebung) */
  let offCur = 0, offTarget = 0, offAnim = null;
  function applyOffset() {
    if (!W.ok) return;
    const cam = W.g.camera(), w = innerWidth, h = innerHeight;
    if (Math.abs(offCur) < 0.5) cam.clearViewOffset(); else cam.setViewOffset(w, h, -offCur, 0, w, h);
    cam.updateProjectionMatrix();
  }
  W.shift = frac => {   // frac: Anteil der Bildschirmbreite, + = nach rechts
    offTarget = innerWidth < 900 ? 0 : frac * innerWidth;
    cancelAnimationFrame(offAnim);
    const step = () => {
      offCur += (offTarget - offCur) * 0.08;
      if (Math.abs(offTarget - offCur) < 0.5) offCur = offTarget; else offAnim = requestAnimationFrame(step);
      applyOffset();
    };
    step();
  };

  W.zoom = f => {
    if (!W.ok) return;
    const p = W.g.pointOfView();
    W.g.pointOfView({ altitude: Math.max(0.35, Math.min(5, p.altitude * f)) }, 600);
  };
  W.setSpin = on => { W.spin = on; if (W.ok) W.g.controls().autoRotate = on; };
  W.fly = (lat, lng, altitude = 1.6, ms = 1500) => { if (W.ok) W.g.pointOfView({ lat, lng, altitude }, ms); };

  W.clear = () => {
    if (!W.ok) return;
    W.onPoint = null; W.onPolygon = null;
    W.g.pointsData([]).ringsData([]).labelsData([]).htmlElementsData([]).polygonsData([]);
  };
  W.set = ({ points = [], rings = [], labels = [], html = [], polygons = [] }) => {
    if (!W.ok) return;
    W.g.pointsData(points).ringsData(rings).labelsData(labels).htmlElementsData(html).polygonsData(polygons);
  };

  W.tip = (title, sub) => `<div class="globe-tip"><b>${U.esc(title)}</b>${sub ? `<small>${sub}</small>` : ""}</div>`;

  function hexA(hex, a) {
    const h = (hex || "#4fd1ff").replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map(x => x + x).join("") : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, a).toFixed(3)})`;
  }
  W.hexA = hexA;

  window.World = W;
})();
