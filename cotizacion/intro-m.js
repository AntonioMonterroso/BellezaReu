(() => {
  const raiz = document.documentElement, capa = document.getElementById("intro");
  if (!raiz.classList.contains("con-intro")) { capa.remove(); return; }
  const m = capa.querySelector(".intro-m"), destino = document.querySelector("#firma .logo-m");
  const suave = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const gestos = ["pointerdown", "keydown", "wheel", "touchmove"];
  let reloj, saliendo = false, fin = false;
  function termina() {
    if (fin) return;
    fin = true;
    clearTimeout(reloj);
    gestos.forEach(g => removeEventListener(g, termina));
    raiz.classList.remove("con-intro");
    capa.remove();
  }
  function llega() {
    if (saliendo || fin) return;
    saliendo = true;
    const d = destino.getBoundingClientRect(), o = m.getBoundingClientRect();
    const vuela = !suave && d.bottom > 0 && d.top < innerHeight;
    const dura = vuela ? 760 : 260;
    setTimeout(() => raiz.classList.add("llegando"), vuela ? 460 : 0);
    capa.animate([{ opacity: 1 }, { opacity: 0 }], { duration: vuela ? 460 : dura, easing: "cubic-bezier(.23, 1, .32, 1)", fill: "forwards", pseudoElement: "::before" });
    const paso = vuela
      ? m.animate([{ transform: "none" }, { transform: `translate(${d.left - o.left}px, ${d.top - o.top}px) scale(${d.width / o.width})` }], { duration: dura, easing: "cubic-bezier(.65, 0, .2, 1)", fill: "forwards" })
      : m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dura, easing: "cubic-bezier(.23, 1, .32, 1)", fill: "forwards" });
    paso.onfinish = termina;
    reloj = setTimeout(termina, dura + 400);
  }
  function empieza() {
    if (fin) return;
    capa.querySelectorAll("svg").forEach(s => s.setCurrentTime(0));
    capa.classList.add("va");
    reloj = setTimeout(llega, suave ? 500 : 2080);
  }
  gestos.forEach(g => addEventListener(g, termina, { passive: true }));
  Promise.race([Promise.all([fetch("img/m-trazo.svg").catch(() => 0), document.fonts.ready]), new Promise(r => setTimeout(r, 1200))]).then(() => requestAnimationFrame(empieza));
})();
