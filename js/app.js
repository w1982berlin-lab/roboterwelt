/* Router: #/  #/industrie #/bedienung #/hobby #/sport #/medizin  #/karte  #/karte/<id>  #/technik  #/news */
(function () {
  const ROUTES = { "": ["top", window.PageTop], karte: ["karte", window.PageKarte], technik: ["technik", window.PageTechnik], firmen: ["firmen", window.PageFirmen], news: ["news", window.PageNews] };
  Object.entries(window.PageKategorie).forEach(([id, page]) => { ROUTES[id] = [id, page]; });
  let current = null;

  function go() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const [name, page] = ROUTES[parts[0]] || ROUTES[""];
    const param = parts[1] ? decodeURIComponent(parts[1]) : null;
    if (current && current.unmount) current.unmount();
    U.hideTip();
    const m = document.getElementById("modal"); m.hidden = true; m.innerHTML = "";
    document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("active", a.dataset.route === name));
    window.scrollTo({ top: 0, behavior: "instant" });
    const view = document.getElementById("view");
    current = page;
    page.mount(view, param);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const stand = window.ROBOTS_STAND || (U.EVENTS.length ? U.EVENTS[U.EVENTS.length - 1].datum : "");
    document.getElementById("stand").textContent = stand ? "Datenstand: " + U.date(stand) : "";
    World.init();
    Theme.init();
    addEventListener("hashchange", go);
    go();
  });
})();
