// Theme toggle, active-section highlight and cursor spotlight. No dependencies.
(function () {
  var root = document.documentElement;

  var btn = document.querySelector(".theme");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Highlight the nav link for the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  if ("IntersectionObserver" in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          links.forEach(function (a) { a.classList.remove("active"); });
          byId[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  // Cursor spotlight: pointer devices only, off for reduced motion.
  var fine = matchMedia("(pointer: fine)").matches;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var spot = document.querySelector(".spotlight");
  if (spot && fine && !still) {
    var raf = 0;
    window.addEventListener("pointermove", function (ev) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        spot.style.setProperty("--x", ev.clientX + "px");
        spot.style.setProperty("--y", ev.clientY + "px");
        raf = 0;
      });
    }, { passive: true });
  }
})();
