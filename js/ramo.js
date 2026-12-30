(function () {
  const M = window.MARCA;
  const main = document.getElementById("contenido");
  const vacio = () => ({ base: "mediano", color: "rosa", peluche: 0, items: [], nota: "" });
  let r = vacio(), paso = 0;
  const pasos = ["Tamaño", "Color", "Maquillaje", "Dedicatoria"];
  const base = () => db.buscar("presentaciones", r.base);
  const piezas = () => db.listar("productos").filter(p => p.pieza);
  const total = () => base().precio + (r.peluche ? M.datos.peluche.precio : 0) + r.items.reduce((s, id) => s + precioPor(db.buscar("productos", id), r.items.filter(x => x === id).length), 0);

  const dibujo = x => ({ tipo: db.buscar("presentaciones", x.base).tipo, color: x.color, items: x.items, peluche: x.peluche });
  function pintarEscena() {
    const c = document.getElementById("escena");
    Armado.montar(c, dibujo(r));
    const e = c.firstElementChild;
    let n = e.querySelector(".notita");
    if (!r.nota) return void n?.remove();
    if (!n) { n = document.createElement("p"); n.className = "notita"; e.append(n); }
    n.textContent = r.nota.length > 60 ? r.nota.slice(0, 60) + "…" : r.nota;
  }

  const cuerpo = [
    () => `<div class="op-lista">${db.listar("presentaciones").map(b => `<button class="op" data-base="${b.id}" aria-pressed="${r.base === b.id}" title="Elige ${esc(b.nombre.toLowerCase())}"><b>${esc(b.nombre)}</b><span>Hasta ${b.cupo} productos</span><i>${q(b.precio)}</i></button>`).join("")}</div><p class="muestra">Precios de armado de demostración.</p>`,
    () => `<div class="op-colores">${M.datos.colores.map(c => `<button data-color="${c.id}" aria-pressed="${r.color === c.id}" title="Pone la envoltura en ${esc(c.nombre.toLowerCase())}"><span style="--c:${c.muestra}"></span>${esc(c.nombre)}</button>`).join("")}</div>
      <button class="op oso-op" data-peluche aria-pressed="${!!r.peluche}" title="${r.peluche ? "Quita" : "Agrega"} el osito"><img src="img/piezas/peluche.webp" alt="" width="64" height="48"><b>${esc(M.datos.peluche.nombre)}</b><i>+${q(M.datos.peluche.precio)}</i></button>`,
    () => `<p class="cupo">${r.items.length} de ${base().cupo} espacios ocupados</p><div class="op-maquillaje">${piezas().map(p => {
      const n = r.items.filter(x => x === p.id).length, lleno = r.items.length >= base().cupo;
      return `<div class="mk${n ? " puesto" : ""}"><img src="img/piezas/${p.pieza}.webp" alt="" loading="lazy"><div><b>${esc(p.nombre)}</b><span>${q(precioPor(p, n || 1))}</span></div>
      ${n ? `<button data-quita="${p.id}" title="Quita un ${esc(p.nombre)}" aria-label="Quitar ${esc(p.nombre)}">${ic("menos")}</button><output>${n}</output>` : ""}<button data-pone="${p.id}" ${lleno ? "disabled" : ""} title="${lleno ? "Sin espacio: elija un tamaño mayor" : "Agrega " + esc(p.nombre)}" aria-label="Agregar ${esc(p.nombre)}">${ic("mas")}</button></div>`;
    }).join("")}</div>`,
    () => `<label class="campo"><span>Texto de la tarjeta</span><textarea id="nota" rows="3" maxlength="140" title="Escriba la dedicatoria">${esc(r.nota)}</textarea></label>
      <ul class="resumen"><li><span>${esc(base().nombre)}, ${esc(M.datos.colores.find(c => c.id === r.color).nombre.toLowerCase())}</span><b>${q(base().precio)}</b></li>
      ${r.peluche ? `<li><span>${esc(M.datos.peluche.nombre)}</span><b>${q(M.datos.peluche.precio)}</b></li>` : ""}
      ${[...new Set(r.items)].map(id => { const p = db.buscar("productos", id), n = r.items.filter(x => x === id).length; return `<li><span>${n > 1 ? n + " " : ""}${esc(p.nombre)}</span><b>${q(precioPor(p, n) * n)}</b></li>`; }).join("")}</ul>`
  ];

  function pintarPaso() {
    document.getElementById("paso").innerHTML = cuerpo[paso]();
    document.querySelectorAll("[data-paso]").forEach((b, i) => { b.setAttribute("aria-current", i === paso ? "step" : "false"); });
    document.getElementById("ramo-total").textContent = q(total());
    const s = document.getElementById("ramo-sigue");
    s.innerHTML = paso < 3 ? `<span>Siguiente: ${pasos[paso + 1].toLowerCase()}</span>` : "<span>Agregar a la bolsa</span>";
    s.disabled = paso === 3 && !r.items.length;
    s.title = s.disabled ? "Elija al menos un producto" : paso < 3 ? "Pasa al siguiente paso" : "Agrega este armado a la bolsa";
  }
  function vista() {
    main.innerHTML = `<section class="arma">
      <div class="arma-vista"><div id="escena"></div></div>
      <div class="arma-panel">
        <h1>Armar un ramo</h1>
        <div class="arma-pasos">${pasos.map((n, i) => `<button data-paso="${i}" title="Abre el paso ${n.toLowerCase()}">${n}</button>`).join("")}</div>
        <div id="paso"></div>
        <div class="arma-pie"><p><small>Total</small><b id="ramo-total"></b></p><button class="boton grande" id="ramo-sigue"></button></div>
      </div></section>`;
    pintarEscena(); pintarPaso();
  }

  main.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || !document.getElementById("escena")) return;
    const d = b.dataset;
    if (d.paso) { paso = +d.paso; return pintarPaso(); }
    if (b.id === "ramo-sigue") {
      if (paso < 3) { paso++; return pintarPaso(); }
      Bolsa.agregarRamo({ ...r, items: [...r.items], precio: total(), nombre: base().nombre });
      r = vacio(); paso = 0; return vista();
    }
    let cambio = true;
    if (d.base) { r.base = d.base; r.items = r.items.slice(0, base().cupo); }
    else if (d.color) r.color = d.color;
    else if (d.peluche !== undefined) r.peluche = r.peluche ? 0 : 1;
    else if (d.pone) r.items.push(d.pone);
    else if (d.quita) r.items.splice(r.items.lastIndexOf(d.quita), 1);
    else cambio = false;
    if (!cambio) return;
    pintarEscena(); pintarPaso();
    const sel = d.base ? `[data-base="${d.base}"]` : d.color ? `[data-color="${d.color}"]` : d.pone ? `[data-pone="${d.pone}"]` : d.quita ? `[data-pone="${d.quita}"]` : "[data-peluche]";
    document.querySelector(sel)?.focus({ preventScroll: true });
  });
  main.addEventListener("input", e => { if (e.target.id === "nota") { r.nota = e.target.value; pintarEscena(); } });

  window.Ramo = { vista, dibujo, cargar(idea) { r = { ...vacio(), ...idea, items: [...idea.items] }; paso = 2; } };
})();
