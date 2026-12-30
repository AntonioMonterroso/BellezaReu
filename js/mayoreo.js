(function () {
  const main = document.getElementById("contenido"), F = window.FIGURA;
  const p = () => db.buscar("productos", "gloss-pastelito");
  let n = 1, tocado = false, ojo, turnos = [];
  const vista = () => `<section class="mayoreo" id="mayoreo">
      <div class="my-cab">
        <h2>Mayoreo</h2>
        <h3>Precio según la cantidad</h3>
        <p>El descuento se aplica de forma automática en la bolsa.</p>
      </div>
      <div class="figura" id="figura">${F.svg}</div>
      <div class="my-ctl">
        <div class="my-lectura" aria-live="polite"><p><strong id="my-precio"></strong><span>por unidad</span></p><p><b id="my-total"></b><span id="my-cuantos"></span></p></div>
        <label class="my-rango"><span class="oculto">Cantidad de gloss</span><input type="range" id="my-n" min="1" max="${F.tope}" step="1" value="${n}" title="Desliza para cambiar la cantidad"></label>
        <div class="tramos" role="group" aria-label="Cantidades de mayoreo">${p().precios.map(([d, v]) => `<button data-my="${d}" title="Muestra el precio con ${d} ${d > 1 ? "unidades" : "unidad"}"><span>${d > 1 ? "Desde " + d : "1 unidad"}</span><b>${q(v)}</b></button>`).join("")}</div>
        <a class="boton grande" href="#catalogo" title="Abre el catálogo con sus precios por cantidad">Comprar por mayoreo</a>
        <p class="muestra">Ejemplo con el gloss pastelito. Precios de mayoreo de demostración.</p>
      </div>
    </section>`;
  function pon(x) {
    const antes = n;
    n = Math.min(F.tope, Math.max(1, x));
    const f = document.getElementById("figura");
    if (!f) return;
    const v = precioPor(p(), n), activo = p().precios.reduce((a, [d]) => n >= d ? d : a, 1);
    f.style.setProperty("--plato", F.hunde * n / F.tope + "px");
    f.style.setProperty("--resorte", 1 - (1 - F.encoge) * n / F.tope);
    f.style.setProperty("--aguja", -120 + 240 * n / F.tope + "deg");
    f.style.setProperty("--cx", F.paso[0] * (n - 1) + "px");
    f.style.setProperty("--cy", F.paso[1] * (n - 1) + "px");
    f.style.setProperty("--etiqueta", -v * F.porQ + "px");
    f.querySelectorAll(".frasco").forEach(g => {
      const k = +g.dataset.n;
      g.style.setProperty("--d", (k > antes ? Math.min(k - antes - 1, 23) * 32 : 0) + "ms");
      g.classList.toggle("puesto", k <= n);
    });
    f.querySelector('[data-fig="precio"]').textContent = q(v);
    document.getElementById("my-precio").textContent = q(v);
    document.getElementById("my-total").textContent = q(v * n);
    document.getElementById("my-cuantos").textContent = n === 1 ? "1 unidad" : `${n} unidades`;
    const r = document.getElementById("my-n");
    r.value = n;
    r.style.setProperty("--lleno", (n - 1) / (F.tope - 1) * 100 + "%");
    r.setAttribute("aria-valuetext", `${n} unidades, ${q(v)} cada una`);
    document.querySelectorAll("[data-my]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.my === activo));
  }
  const parar = () => { tocado = true; turnos.forEach(clearTimeout); };
  function listo() {
    ojo?.disconnect();
    turnos.forEach(clearTimeout);
    if (tocado || Movimiento.quieto()) return pon(tocado ? n : 6);
    pon(1);
    ojo = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      ojo.disconnect();
      if (!tocado) turnos = p().precios.slice(1).map(([d], k) => setTimeout(() => pon(d), 900 + k * 2600));
    }, { threshold: .55 });
    ojo.observe(document.getElementById("figura"));
  }
  main.addEventListener("input", e => { if (e.target.id === "my-n") { parar(); pon(+e.target.value); } });
  main.addEventListener("click", e => { const b = e.target.closest("[data-my]"); if (b) { parar(); pon(+b.dataset.my); } });
  window.Mayoreo = { vista, listo, pon };
})();
