/* Farbwähler: Farbthema der Seite + Aussehen des Globus (wird im Browser gespeichert) */
(function () {
  const THEMES = [
    { id: "blau",   name: "Neon-Blau",   c: "#4fd1ff", atmos: "#3aa0ff" },
    { id: "lila",   name: "Cyber-Lila",  c: "#c77dff", atmos: "#9d4edd" },
    { id: "gruen",  name: "Matrix-Grün", c: "#39ff88", atmos: "#22c55e" },
    { id: "gold",   name: "Sonnen-Gold", c: "#ffb547", atmos: "#ff8c1a" },
    { id: "rot",    name: "Alarm-Rot",   c: "#ff4d6d", atmos: "#ff2d55" },
    { id: "silber", name: "Silber",      c: "#dce6f5", atmos: "#9fb4d8" }
  ];
  const GLOBES = [
    { id: "nacht",  name: "Nacht",       file: "earth-night.jpg" },
    { id: "tag",    name: "Tag",         file: "earth-day.jpg" },
    { id: "marmor", name: "Blaue Murmel", file: "earth-blue-marble.jpg" },
    { id: "dunkel", name: "Dunkel",      file: "earth-dark.jpg" }
  ];
  const TEX = "https://cdn.jsdelivr.net/npm/three-globe@2.45.0/example/img/";
  const store = {
    get: k => { try { return localStorage.getItem("rw-" + k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem("rw-" + k, v); } catch (e) { /* privat-Modus */ } }
  };

  const T = { THEMES, GLOBES };
  T.theme = store.get("theme") || "blau";
  T.globe = store.get("globe") || "nacht";

  T.apply = function () {
    const th = THEMES.find(t => t.id === T.theme) || THEMES[0];
    const gl = GLOBES.find(g => g.id === T.globe) || GLOBES[0];
    if (th.id === "blau") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", th.id);
    if (window.World && World.ok) {
      World.g.atmosphereColor(th.atmos).globeImageUrl(TEX + gl.file);
    }
  };

  T.init = function () {
    const btn = document.getElementById("themeBtn");
    const pop = document.getElementById("themePop");
    const draw = () => {
      pop.innerHTML = `
        <h4>FARBE DER SEITE</h4>
        <div class="theme-grid">${THEMES.map(t => `<button class="theme-opt ${t.id === T.theme ? "on" : ""}" data-theme="${t.id}">
          <i style="background:${t.c};box-shadow:0 0 12px ${t.c}"></i>${t.name}</button>`).join("")}</div>
        <h4>AUSSEHEN DES GLOBUS</h4>
        <div class="theme-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:0">${GLOBES.map(g => `<button class="theme-opt globe-opt ${g.id === T.globe ? "on" : ""}" data-globe="${g.id}">
          <i style="background-image:url('${TEX + g.file}')"></i>${g.name}</button>`).join("")}</div>
        <p class="source" style="margin:12px 0 0">Die Farben der Daten (blau/orange/grün) bleiben gleich, damit Grafiken lesbar bleiben.</p>`;
    };
    draw();
    btn.addEventListener("click", e => { e.stopPropagation(); pop.hidden = !pop.hidden; });
    pop.addEventListener("click", e => {
      e.stopPropagation();
      const t = e.target.closest("[data-theme]"), g = e.target.closest("[data-globe]");
      if (t) { T.theme = t.dataset.theme; store.set("theme", T.theme); }
      if (g) { T.globe = g.dataset.globe; store.set("globe", T.globe); }
      if (t || g) { T.apply(); draw(); }
    });
    document.addEventListener("click", () => { pop.hidden = true; });
    T.apply();
  };

  window.Theme = T;
})();
