(function () {
  const calma = matchMedia("(prefers-reduced-motion: reduce)");
  const ojo = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    ojo.unobserve(e.target);
    e.target.classList.add("llega");
    e.target.classList.remove("espera");
  }), { rootMargin: "0px 0px -8% 0px" });
  const grupos = ".zona-titulo, .nuevos .prod, .tz-escena, .tz-panel, .regalo-texto > *, .video, .local ul li";
  function mirar() {
    document.querySelectorAll(grupos).forEach(e => {
      if (e.classList.contains("llega") || e.classList.contains("espera") || e.getBoundingClientRect().top < innerHeight) return;
      e.style.setProperty("--orden", Math.min(4, [...e.parentElement.children].indexOf(e)));
      e.classList.add("espera");
      ojo.observe(e);
    });
  }
  window.Movimiento = { mirar, quieto: () => calma.matches };
})();
