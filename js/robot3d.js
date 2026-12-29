/* 3D-Roboter: symbolische, drehbare 3D-Modelle je Roboter-Art (eigene Gestaltung, keine Hersteller-Nachbauten).
   Größe aus den echten Daten (hoehe_cm), daneben ein Mensch (1,75 m) zum Größenvergleich.
   Ein gemeinsamer WebGL-Renderer zeichnet alle Karten (Browser erlauben nur wenige 3D-Flächen gleichzeitig). */
(function () {
  const R3 = {};
  const HUMAN = 1.75;                       // Vergleichsmensch in Metern
  const CARD_W = 560, CARD_H = 340;          // interne Auflösung der Karten-Bilder
  const views = new Set();
  let shared = null, loopOn = false, io = null;

  const ready = fn => window.THREE ? fn() : addEventListener("three-ready", fn, { once: true });

  /* ---------- Farben je Roboter (aus der ID abgeleitet, immer gleich) ---------- */
  const BODIES = ["#eef1f5", "#2a2f38", "#c8ced8", "#f4f4f2", "#3a3f4a", "#dfe3ea"];
  const ACCENTS = ["#4fd1ff", "#ff8a3d", "#39ff88", "#c77dff", "#ffd36b", "#ff4d6d", "#5b8cff"];
  function hash(s) { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }

  /* ---------- Modellbau ---------- */
  function mats(r) {
    const T = THREE, h = hash(r.hersteller || r.id);
    return {
      body: new T.MeshStandardMaterial({ color: BODIES[h % BODIES.length], metalness: 0.35, roughness: 0.38 }),
      dark: new T.MeshStandardMaterial({ color: "#1a1d24", metalness: 0.5, roughness: 0.5 }),
      joint: new T.MeshStandardMaterial({ color: "#5a606c", metalness: 0.7, roughness: 0.3 }),
      glow: new T.MeshStandardMaterial({ color: ACCENTS[h % ACCENTS.length], emissive: ACCENTS[h % ACCENTS.length], emissiveIntensity: 1.6 })
    };
  }
  const box = (w, h, d, m) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  const cap = (r, len, m) => new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 12), m);
  const sph = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), m);
  const cyl = (rt, rb, h, m, seg = 24) => new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m);
  const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

  // Humanoid, gebaut für 1,75 m und dann auf die echte Höhe skaliert
  function humanoid(M, opts = {}) {
    const g = new THREE.Group(), anim = {};
    if (opts.wheels) {               // Oberkörper auf fahrbarer Basis
      g.add(at(cyl(0.3, 0.34, 0.22, M.dark), 0, 0.11, 0));
      g.add(at(cyl(0.06, 0.08, 0.6, M.joint), 0, 0.52, 0));
      const tor = at(new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.015, 8, 40), M.glow), 0, 0.22, 0);
      tor.rotation.x = Math.PI / 2; g.add(tor);
    } else {
      [-1, 1].forEach(s => {
        const leg = new THREE.Group(); leg.position.set(0.1 * s, 0.9, 0);
        leg.add(at(cap(0.07, 0.3, M.body), 0, -0.2, 0));
        leg.add(at(sph(0.065, M.joint), 0, -0.42, 0));
        leg.add(at(cap(0.055, 0.32, M.body), 0, -0.62, 0));
        leg.add(at(box(0.12, 0.06, 0.26, M.dark), 0, -0.87, 0.04));
        g.add(leg); anim["leg" + s] = leg;
      });
      g.add(at(box(0.32, 0.14, 0.2, M.dark), 0, 0.92, 0));
    }
    const torso = at(box(0.42, 0.46, 0.24, M.body), 0, 1.2, 0); g.add(torso);
    g.add(at(box(0.2, 0.05, 0.01, M.glow), 0, 1.3, 0.125));              // Brust-Leuchtstreifen
    g.add(at(cyl(0.05, 0.06, 0.08, M.joint), 0, 1.47, 0));
    const head = new THREE.Group(); head.position.set(0, 1.62, 0);
    const skull = sph(0.13, M.body); skull.scale.set(0.9, 1.05, 0.95); head.add(skull);
    head.add(at(box(0.19, 0.055, 0.03, M.glow), 0, 0.01, 0.115));        // Visier
    g.add(head); anim.head = head;
    [-1, 1].forEach(s => {
      const arm = new THREE.Group(); arm.position.set(0.28 * s, 1.4, 0);
      arm.add(sph(0.065, M.joint));
      arm.add(at(cap(0.05, 0.22, M.body), 0.02 * s, -0.17, 0));
      arm.add(at(sph(0.05, M.joint), 0.02 * s, -0.33, 0));
      arm.add(at(cap(0.045, 0.2, M.body), 0.02 * s, -0.48, 0.02));
      arm.add(at(box(0.07, 0.12, 0.04, M.dark), 0.02 * s, -0.66, 0.03));
      g.add(arm); anim["arm" + s] = arm;
    });
    g.userData.tick = t => {
      const w = Math.sin(t * 2.2);
      if (anim["arm-1"]) { anim["arm-1"].rotation.x = w * 0.35; anim["arm1"].rotation.x = -w * 0.35; }
      if (anim["leg-1"]) { anim["leg-1"].rotation.x = -w * 0.18; anim["leg1"].rotation.x = w * 0.18; }
      anim.head.rotation.y = Math.sin(t * 0.7) * 0.35;
    };
    return { g, natural: 1.75 };
  }

  // Vierbeiner (Laufroboter)
  function quadruped(M) {
    const g = new THREE.Group(), legs = [];
    g.add(at(box(0.9, 0.2, 0.32, M.body), 0, 0.62, 0));
    g.add(at(box(0.16, 0.12, 0.26, M.dark), 0.5, 0.64, 0));
    g.add(at(box(0.02, 0.05, 0.2, M.glow), 0.585, 0.65, 0));
    g.add(at(box(0.5, 0.02, 0.18, M.glow), 0, 0.725, 0));
    [[0.36, 1], [0.36, -1], [-0.36, 1], [-0.36, -1]].forEach(([x, s], i) => {
      const hip = new THREE.Group(); hip.position.set(x, 0.58, 0.19 * s);
      hip.add(sph(0.06, M.joint));
      const up = new THREE.Group(); up.rotation.z = 0.5; hip.add(up);
      up.add(at(cap(0.045, 0.2, M.body), 0, -0.15, 0));
      const knee = new THREE.Group(); knee.position.set(0, -0.3, 0); knee.rotation.z = -1.0; up.add(knee);
      knee.add(sph(0.045, M.joint));
      knee.add(at(cap(0.03, 0.22, M.dark), 0, -0.15, 0));
      knee.add(at(sph(0.04, M.dark), 0, -0.29, 0));
      g.add(hip); legs.push({ up, knee, ph: i === 0 || i === 3 ? 0 : Math.PI });
    });
    g.userData.tick = t => legs.forEach(l => { const w = Math.sin(t * 3 + l.ph); l.up.rotation.z = 0.5 + w * 0.18; l.knee.rotation.z = -1.0 - Math.max(0, w) * 0.3; });
    return { g, natural: 0.72 };
  }

  // Roboterarm (Cobot / Industrie), optional auf fahrbarer Basis
  function arm(M, opts = {}) {
    const g = new THREE.Group();
    let y0 = 0;
    if (opts.mobile) { g.add(at(box(0.7, 0.35, 0.6, M.dark), 0, 0.175, 0)); g.add(at(box(0.72, 0.03, 0.62, M.glow), 0, 0.36, 0)); y0 = 0.37; }
    g.add(at(cyl(0.12, 0.14, 0.1, M.dark), 0, y0 + 0.05, 0));
    const j1 = new THREE.Group(); j1.position.y = y0 + 0.1; g.add(j1);
    j1.add(at(cyl(0.08, 0.08, 0.22, M.body), 0, 0.11, 0));
    j1.add(at(cyl(0.085, 0.085, 0.02, M.glow), 0, 0.2, 0));
    const j2 = new THREE.Group(); j2.position.y = 0.26; j1.add(j2);
    j2.add(sph(0.085, M.joint));
    j2.add(at(cyl(0.06, 0.06, 0.42, M.body), 0, 0.21, 0));
    const j3 = new THREE.Group(); j3.position.y = 0.42; j2.add(j3);
    j3.add(sph(0.07, M.joint));
    j3.add(at(cyl(0.05, 0.05, 0.36, M.body), 0, 0.18, 0));
    const j4 = new THREE.Group(); j4.position.y = 0.36; j3.add(j4);
    j4.add(sph(0.055, M.joint));
    j4.add(at(cyl(0.04, 0.04, 0.1, M.glow), 0, 0.06, 0));
    j4.add(at(box(0.03, 0.09, 0.02, M.dark), 0.035, 0.15, 0));
    j4.add(at(box(0.03, 0.09, 0.02, M.dark), -0.035, 0.15, 0));
    g.userData.tick = t => { j1.rotation.y = Math.sin(t * 0.6) * 1.1; j2.rotation.z = 0.35 + Math.sin(t * 0.9) * 0.25; j3.rotation.z = 1.1 + Math.sin(t * 1.1) * 0.3; j4.rotation.z = 0.5 + Math.sin(t * 1.4) * 0.3; };
    return { g, natural: opts.mobile ? 1.6 : 1.1, noHeight: true };
  }

  // Haushalts-/Saugroboter
  function service(M) {
    const g = new THREE.Group();
    g.add(at(cyl(0.175, 0.175, 0.08, M.body, 40), 0, 0.05, 0));
    g.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.176, 0.008, 8, 48), M.glow), 0, 0.06, 0));
    g.children[1].rotation.x = Math.PI / 2;
    const lidar = at(cyl(0.04, 0.04, 0.03, M.dark), 0.05, 0.105, 0); g.add(lidar);
    const a = new THREE.Group(); a.position.set(-0.08, 0.1, 0); g.add(a);
    a.add(at(cyl(0.012, 0.012, 0.12, M.joint), 0, 0.06, 0));
    a.add(at(box(0.04, 0.015, 0.03, M.dark), 0.02, 0.12, 0));
    g.userData.tick = t => { lidar.rotation.y = t * 4; a.rotation.z = Math.sin(t * 1.5) * 0.6; };
    return { g, natural: 0.12, noHeight: true, small: true };
  }

  // OP-Roboter: Patientenwagen mit vier Armen
  function medical(M) {
    const g = new THREE.Group(), arms = [];
    g.add(at(box(0.8, 0.25, 0.8, M.body), 0, 0.125, 0));
    g.add(at(box(0.18, 1.4, 0.18, M.body), 0, 0.95, 0));
    g.add(at(box(0.9, 0.08, 0.2, M.dark), 0, 1.65, 0));
    g.add(at(box(0.6, 0.02, 0.02, M.glow), 0, 1.6, 0.11));
    [-0.4, -0.14, 0.14, 0.4].forEach((x, i) => {
      const a = new THREE.Group(); a.position.set(x, 1.6, 0.05); g.add(a);
      a.add(sph(0.04, M.joint));
      a.add(at(cyl(0.025, 0.025, 0.45, M.body), 0, -0.22, 0.12));
      a.children[1].rotation.x = 0.5;
      a.add(at(cyl(0.008, 0.008, 0.35, M.dark), 0, -0.6, 0.22));
      a.add(at(sph(0.02, M.glow), 0, -0.78, 0.22));
      arms.push({ a, ph: i });
    });
    g.userData.tick = t => arms.forEach(({ a, ph }) => { a.rotation.x = Math.sin(t * 1.2 + ph) * 0.12; a.rotation.z = Math.sin(t * 0.8 + ph * 1.7) * 0.08; });
    return { g, natural: 1.75, noHeight: true };
  }

  // Vergleichsmensch (durchsichtige Silhouette, 1,75 m)
  function person() {
    const m = new THREE.MeshBasicMaterial({ color: "#9fc4ff", transparent: true, opacity: 0.10, depthWrite: false });
    const e = new THREE.MeshBasicMaterial({ color: "#9fc4ff", transparent: true, opacity: 0.12, wireframe: true });
    const g = new THREE.Group();
    const parts = [[sph(0.11, m), 0, 1.63], [cap(0.15, 0.4, m), 0, 1.2], [cap(0.06, 0.75, m), -0.09, 0.45], [cap(0.06, 0.75, m), 0.09, 0.45],
      [cap(0.045, 0.55, m), -0.23, 1.15], [cap(0.045, 0.55, m), 0.23, 1.15]];
    parts.forEach(([o, x, y]) => { g.add(at(o, x, y, 0)); const w = o.clone(); w.material = e; w.scale.multiplyScalar(1.005); g.add(w); });
    return g;
  }

  function build(r) {
    const M = mats(r), id = r.id || "";
    let model;
    if (r.typ === "Vierbeiner") model = quadruped(M);
    else if (r.typ === "Industrie") model = arm(M, { mobile: /stretch/.test(id) });
    else if (r.typ === "Service") model = service(M);
    else if (r.typ === "Medizin") model = medical(M);
    else model = humanoid(M, { wheels: /galbot/.test(id) });
    const realH = r.specs && r.specs.hoehe_cm ? r.specs.hoehe_cm / 100 : null;
    const target = realH && !model.noHeight ? realH : model.natural;
    model.g.scale.setScalar(target / model.natural);
    return { group: model.g, height: target, known: !!(realH && !model.noHeight), small: model.small };
  }

  /* ---------- Szene je Ansicht ---------- */
  function makeScene(r, withHuman) {
    const T = THREE, scene = new T.Scene();
    scene.add(new T.HemisphereLight("#cfe6ff", "#20242c", 1.4));
    const key = new T.DirectionalLight("#ffffff", 2.4); key.position.set(2, 4, 3); scene.add(key);
    const rim = new T.DirectionalLight(ACCENTS[hash(r.hersteller || r.id) % ACCENTS.length], 2.2); rim.position.set(-3, 2, -3); scene.add(rim);

    const b = build(r);
    const stage = new T.Group(); scene.add(stage);
    stage.add(b.group);
    let human = null;
    const span = Math.max(b.height, withHuman ? HUMAN : 0);
    if (withHuman) {
      human = person();
      human.position.x = Math.max(0.55, b.height * 0.42) + 0.15;
      scene.add(human);
      b.group.position.x = -Math.max(0.25, b.height * 0.18);
    }
    // Plattform mit Leuchtring
    const R = Math.max(0.45, span * 0.42);
    const disc = new T.Mesh(new T.CylinderGeometry(R, R * 1.03, 0.03, 48), new T.MeshStandardMaterial({ color: "#0d1422", metalness: 0.6, roughness: 0.4 }));
    disc.position.set(b.group.position.x, -0.016, 0); scene.add(disc);
    const ring = new T.Mesh(new T.TorusGeometry(R * 1.02, 0.008 * Math.max(1, span), 8, 64), new T.MeshBasicMaterial({ color: ACCENTS[hash(r.hersteller || r.id) % ACCENTS.length] }));
    ring.rotation.x = Math.PI / 2; ring.position.copy(disc.position); scene.add(ring);

    // Kamera passend zum Inhalt
    const cam = new T.PerspectiveCamera(30, CARD_W / CARD_H, 0.01, 100);
    const width = withHuman ? (human.position.x + 0.35) - (b.group.position.x - R) : R * 2.2;
    const h = span * 1.3, fit = Math.max(h, width / cam.aspect);
    const dist = fit / (2 * Math.tan(T.MathUtils.degToRad(cam.fov / 2))) * 1.08;
    const cx = withHuman ? ((human.position.x + 0.35) + (b.group.position.x - R)) / 2 : 0;
    cam.position.set(cx, span * 0.62, dist);
    cam.lookAt(cx, span * 0.43, 0);
    return { scene, cam, model: b.group, info: b };
  }

  /* ---------- gemeinsamer Renderer + Schleife ---------- */
  function getShared() {
    if (shared) return shared;
    shared = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    shared.setPixelRatio(1);
    shared.setSize(CARD_W, CARD_H, false);
    return shared;
  }
  function loop() {
    if (!loopOn) return;
    const t = performance.now() / 1000;
    for (const v of views) {
      if (!v.canvas.isConnected) { views.delete(v); if (v.own) v.own.dispose(); continue; }
      if (!v.visible || document.hidden) continue;
      if (!v.dragging) v.angle += (v.hover ? 0.02 : 0.006);
      v.stage.rotation.y = v.angle;
      if (v.model.userData.tick) v.model.userData.tick(t + v.phase);
      if (v.own) v.own.render(v.scene, v.cam);
      else {
        const rd = getShared();
        rd.render(v.scene, v.cam);
        v.ctx.clearRect(0, 0, CARD_W, CARD_H);
        v.ctx.drawImage(rd.domElement, 0, 0, CARD_W, CARD_H);
      }
    }
    if (!views.size) { loopOn = false; return; }
    requestAnimationFrame(loop);
  }
  function start() { if (!loopOn) { loopOn = true; requestAnimationFrame(loop); } }

  function addView(canvas, r, big) {
    let s;
    try { s = makeScene(r, true); } catch (e) { console.error(e); return; }
    const v = { canvas, scene: s.scene, cam: s.cam, model: s.model, stage: null, angle: -0.5, phase: hash(r.id) % 10, visible: !(io && !big), hover: false, dragging: false };
    v.stage = s.model;   // nur der Roboter dreht sich, der Vergleichsmensch bleibt stehen
    if (big) {
      v.own = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      v.own.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      v.own.setSize(canvas.clientWidth || 480, canvas.clientHeight || 260, false);
      v.cam.aspect = (canvas.clientWidth || 480) / (canvas.clientHeight || 260); v.cam.updateProjectionMatrix();
    } else {
      canvas.width = CARD_W; canvas.height = CARD_H;
      v.ctx = canvas.getContext("2d");
      if (io) io.observe(canvas);
    }
    canvas._r3d = v;
    // Ziehen = drehen (ohne dabei die Karte zu öffnen)
    let sx = 0, moved = false;
    canvas.addEventListener("pointerdown", e => { v.dragging = true; sx = e.clientX; moved = false; canvas.setPointerCapture(e.pointerId); e.stopPropagation(); });
    canvas.addEventListener("pointermove", e => { if (v.dragging) { const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; v.angle += dx * 0.012; sx = e.clientX; } });
    canvas.addEventListener("pointerup", () => { v.dragging = false; });
    canvas.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
    const card = canvas.closest(".card, .champion");
    if (card) { card.addEventListener("pointerenter", () => v.hover = true); card.addEventListener("pointerleave", () => v.hover = false); }
    views.add(v);
    start();
  }

  // Alle <canvas data-r3d="id"> in einem Bereich mit 3D-Robotern füllen
  R3.attach = function (root) {
    ready(() => {
      if (!io && "IntersectionObserver" in window) {
        io = new IntersectionObserver(es => es.forEach(e => { if (e.target._r3d) e.target._r3d.visible = e.isIntersecting; }), { rootMargin: "120px" });
      }
      root.querySelectorAll("canvas[data-r3d]").forEach(c => {
        if (c._r3d) return;
        const r = U.byId(c.dataset.r3d); if (!r) return;
        addView(c, r, c.hasAttribute("data-big"));
      });
    });
  };

  // Text unter dem Bild: Größenvergleich
  R3.caption = r => {
    const h = r.specs && r.specs.hoehe_cm;
    const nh = ["Industrie", "Service", "Medizin"].includes(r.typ);
    return `<span>👤 Mensch 1,75 m</span><span>${U.TYPE_ICON[r.typ] || "🤖"} ${h && !nh ? U.esc(U.num(h)) + " cm" : nh ? "Größe symbolisch" : "Höhe 🔒"}</span>`;
  };

  window.Robot3D = R3;
})();
