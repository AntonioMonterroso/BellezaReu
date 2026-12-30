(function () {
  const M = window.MARCA;
  const caja = document.getElementById("bolsa"), aviso = document.getElementById("aviso"), boton = document.getElementById("abrir-bolsa");
  const lineas = () => db.listar("carrito");
  const unidades = () => lineas().reduce((s, l) => s + l.n, 0);
  const deProducto = id => lineas().filter(l => l.producto_id === id).reduce((s, l) => s + l.n, 0);
  const etapas = ["Bolsa", "Entrega", "Revisión"];
  let etapa = 0, reloj;

  const precioLinea = l => l.ramo ? l.ramo.precio : precioPor(db.buscar("productos", l.producto_id), deProducto(l.producto_id));
  const total = () => lineas().reduce((s, l) => s + precioLinea(l) * l.n, 0);
  const ahorro = () => lineas().filter(l => !l.ramo).reduce((s, l) => s + (db.buscar("productos", l.producto_id).precios[0][1] - precioLinea(l)) * l.n, 0);
  const datos = () => ({ nombre: "", modo: "envio", lugar: "", nota: "", ...db.ajuste("entrega") });

  function contador() {
    const n = unidades();
    boton.innerHTML = ic("bolsa") + (n ? `<span>${n > 99 ? "99+" : n}</span>` : "");
    boton.setAttribute("aria-label", n ? `Abrir la bolsa, ${n} productos` : "Abrir la bolsa");
  }
  function decir(t) {
    aviso.innerHTML = `${ic("listo")}<p>${esc(t)}</p><button title="Abre la bolsa">Ver bolsa</button>`;
    aviso.classList.add("visible");
    clearTimeout(reloj);
    reloj = setTimeout(() => aviso.classList.remove("visible"), 3200);
  }
  function agregar(id, n, tono) {
    const clave = id + "|" + tono, l = lineas().find(x => x.id === clave);
    const antes = precioPor(db.buscar("productos", id), Math.max(1, deProducto(id)));
    const libre = hay(id) - deProducto(id);
    if (libre <= 0) return decir("La bolsa ya tiene todas las unidades disponibles");
    n = Math.min(n, libre);
    db.guardar("carrito", { id: clave, producto_id: id, tono, n: (l ? l.n : 0) + n });
    contador();
    const p = db.buscar("productos", id), ahora = precioPor(p, deProducto(id));
    decir(ahora < antes ? `${p.nombre}: precio por cantidad aplicado, ${q(ahora)} c/u` : `${p.nombre} se agregó a la bolsa`);
  }
  function agregarRamo(ramo) {
    db.guardar("carrito", { id: "ramo-" + Date.now(), ramo, n: 1 });
    contador();
    decir(`${ramo.nombre} se agregó a la bolsa`);
  }

  const cab = t => `<div class="cajon-cab"><h2 tabindex="-1">${t}</h2><button class="icono" data-cerrar title="Cierra la bolsa" aria-label="Cerrar">${ic("cerrar")}</button></div>`;
  const ruta = () => `<ol class="ruta" style="--p:${etapa}">${etapas.map((n, i) => `<li><button data-etapa="${i}" ${i > etapa ? "disabled" : ""} ${i === etapa ? 'aria-current="step"' : ""} title="${i > etapa ? "Disponible al completar el paso anterior" : "Abre " + n.toLowerCase()}">${n}</button></li>`).join("")}<li class="ruta-mono" aria-hidden="true"><img src="img/ramo/mono-rosa.webp" alt=""></li></ol>`;
  const totales = () => { const a = ahorro(); return `<div class="totales">${a > 0 ? `<p class="ahorro"><span>Ahorro por cantidad</span><b>${q(a)}</b></p>` : ""}<p><span>Total sin envío</span><b>${q(total())}</b></p></div>`; };

  const linea = l => {
    const p = l.ramo ? null : db.buscar("productos", l.producto_id), v = precioLinea(l);
    const sig = p && siguienteTramo(p, deProducto(p.id)), faltan = sig && sig[0] - deProducto(p.id);
    return `<li class="linea">${p ? `<img src="${fotoDe(p)}" alt="" class="${p.llena ? "llena" : ""}" width="76" height="88">` : `<div class="mini">${Armado.html(Ramo.dibujo(l.ramo))}</div>`}
      <div class="linea-datos"><b>${esc(p ? p.nombre : l.ramo.nombre)}</b>
      <span>${p ? [p.marca, l.tono && "tono " + l.tono].filter(Boolean).map(esc).join(", ") : l.ramo.items.length + (l.ramo.items.length === 1 ? " producto" : " productos") + (l.ramo.peluche ? " y osito" : "")}</span>
      ${sig && faltan <= 6 && sig[0] <= hay(p.id) ? `<em>Con ${faltan} más, ${q(sig[1])} c/u</em>` : ""}
      <div class="linea-pie"><div class="pasos-n"><button data-resta="${esc(l.id)}" title="${l.n > 1 ? "Quita una" : "Quita este producto de la bolsa"}" aria-label="${l.n > 1 ? "Quitar una" : "Sacar de la bolsa"}">${ic(l.n > 1 ? "menos" : "basura")}</button><output>${l.n}</output><button data-suma="${esc(l.id)}" ${p && deProducto(p.id) >= hay(p.id) ? "disabled" : ""} title="${p && deProducto(p.id) >= hay(p.id) ? "La bolsa ya tiene todas las unidades disponibles" : "Agrega una"}" aria-label="Agregar una">${ic("mas")}</button></div>
      <p><b>${q(v * l.n)}</b>${l.n > 1 ? `<small>${q(v)} c/u</small>` : ""}</p></div></div></li>`;
  };

  function vitrina(v) {
    const sueltos = lineas().filter(l => !l.ramo), ramos = lineas().filter(l => l.ramo), items = sueltos.flatMap(l => Array(Math.min(l.n, 12)).fill(l.producto_id));
    const grupos = [];
    if (sueltos.length || !ramos.length) grupos.push({ tipo: "caja", color: "rosa", items: items.slice(0, 12) });
    if (ramos.length) grupos.push(Ramo.dibujo(ramos[ramos.length - 1].ramo));
    if (v.children.length !== grupos.length) v.innerHTML = "<div></div>".repeat(grupos.length);
    grupos.forEach((g, i) => Armado.montar(v.children[i], g));
  }

  const cuerpos = [
    () => cab("Bolsa") + ruta() + `<div class="lineas"><div class="vitrina" aria-hidden="true"></div><ul id="bolsa-lista"></ul></div><div class="cajon-pie"><div id="bolsa-total"></div><button class="boton grande" data-etapa="1" title="Continúa con los datos de entrega">Continuar a la entrega</button></div>`,
    () => { const d = datos(); return cab("Entrega") + ruta() + `<form id="pedido"><div class="form-cuerpo">
        <fieldset class="modo"><legend>Forma de entrega</legend>
          <label title="Envío al municipio indicado"><input type="radio" name="modo" value="envio" ${d.modo !== "tienda" ? "checked" : ""}><span>${ic("envio")}<b>Envío</b><small>A toda Guatemala</small></span></label>
          <label title="Entrega en la tienda de Retalhuleu"><input type="radio" name="modo" value="tienda" ${d.modo === "tienda" ? "checked" : ""}><span>${ic("lugar")}<b>Tienda</b><small>En Retalhuleu</small></span></label></fieldset>
        <label class="campo"><span>Nombre</span><input name="nombre" required autocomplete="name" value="${esc(d.nombre)}" title="Escriba su nombre"></label>
        <label class="campo" id="campo-lugar"><span>Municipio y dirección</span><textarea name="lugar" rows="2" autocomplete="street-address" title="Escriba el municipio y la dirección de entrega">${esc(d.lugar)}</textarea></label>
        <label class="campo"><span>Observaciones (opcional)</span><textarea name="nota" rows="2" title="Tonos, fecha o cualquier detalle">${esc(d.nota)}</textarea></label></div>
        <div class="cajon-pie">${totales()}<button class="boton grande" title="Muestra el pedido completo antes de enviarlo">Revisar pedido</button></div></form>`; },
    () => { const d = datos(); return cab("Revisión") + ruta() + `<div class="lineas"><div class="boleta"><h3>${esc(d.nombre)}</h3>
        <p class="boleta-entrega">${ic(d.modo === "envio" ? "envio" : "lugar")}<span>${d.modo === "envio" ? esc(d.lugar) : "Recoger en la tienda de Retalhuleu"}</span></p>
        <ul>${lineas().map(l => { const p = l.ramo ? null : db.buscar("productos", l.producto_id); return `<li><span>${l.n} x ${esc(p ? p.nombre : l.ramo.nombre)}${l.tono ? `, tono ${esc(l.tono)}` : ""}</span><b>${q(precioLinea(l) * l.n)}</b></li>`; }).join("")}</ul>
        ${d.nota ? `<p>${esc(d.nota)}</p>` : ""}${totales()}</div>
        <details class="chat"><summary title="Muestra u oculta el mensaje que se enviará">Mensaje para WhatsApp</summary><p>${esc(mensaje(d))}</p></details></div>
        <div class="cajon-pie"><p class="muestra demo-nota">Demostración: existencias y precios de mayoreo de muestra.</p><button class="boton grande" data-enviar title="Abre WhatsApp con el pedido redactado">${ic("mensaje")}<span>Enviar por WhatsApp</span></button></div>`; }
  ];

  function refrescar() {
    document.getElementById("bolsa-lista").innerHTML = lineas().map(linea).join("");
    document.getElementById("bolsa-total").innerHTML = totales();
    vitrina(caja.querySelector(".vitrina"));
  }
  function pintar(antes) {
    if (!lineas().length) {
      etapa = 0;
      caja.innerHTML = cab("Bolsa") + `<div class="vacia"><div class="vitrina" aria-hidden="true"></div><h3>La bolsa está vacía</h3><div class="vacia-botones"><button class="boton grande" data-ir="catalogo" title="Cierra la bolsa y abre el catálogo">Ver catálogo</button><button class="boton claro grande" data-ir="arma" title="Cierra la bolsa y abre el armador de ramos">Armar un ramo</button></div></div>`;
      return vitrina(caja.querySelector(".vitrina"));
    }
    caja.innerHTML = cuerpos[etapa]();
    if (!etapa) refrescar();
    lugar();
    if (antes === undefined) return;
    const r = caja.querySelector(".ruta");
    r.style.setProperty("--p", antes);
    r.offsetWidth;
    r.style.setProperty("--p", etapa);
    caja.querySelector("h2").focus({ preventScroll: true });
  }
  function lugar() {
    const f = caja.querySelector("#pedido");
    if (!f) return;
    const envio = f.modo.value === "envio";
    caja.querySelector("#campo-lugar").hidden = !envio;
    f.lugar.required = envio;
  }
  const anotar = () => { const f = caja.querySelector("#pedido"); if (f) db.ajuste("entrega", Object.fromEntries(new FormData(f))); };
  const pasar = n => { const a = etapa; anotar(); etapa = n; pintar(a); };

  function mensaje(d) {
    const t = lineas().map(l => {
      const v = precioLinea(l);
      if (!l.ramo) { const p = db.buscar("productos", l.producto_id); return `• ${l.n} x ${p.nombre}${p.marca ? " (" + p.marca + ")" : ""}${l.tono ? ", tono " + l.tono : ""}: ${q(v * l.n)}${l.n > 1 ? " (" + q(v) + " c/u)" : ""}`; }
      const r = l.ramo, cuenta = [...new Set(r.items)].map(id => `${r.items.filter(x => x === id).length} ${db.buscar("productos", id).nombre}`);
      return `• ${l.n} x ${r.nombre}, color ${M.datos.colores.find(c => c.id === r.color).nombre.toLowerCase()}: ${q(v * l.n)}\n   Lleva: ${cuenta.join(", ")}${r.peluche ? ", osito de peluche" : ""}${r.nota ? `\n   Dedicatoria: "${r.nota}"` : ""}`;
    });
    return `Buen día, soy ${d.nombre}. Deseo realizar este pedido:\n\n${t.join("\n")}\n\nTotal sin envío: ${q(total())}\n${d.modo === "envio" ? "Envío a: " + d.lugar : "Entrega: recoger en tienda"}${d.nota ? "\nNota: " + d.nota : ""}`;
  }
  function enviar() {
    const d = datos(), pedido = "P" + Date.now(), enlace = wa(mensaje(d));
    db.guardar("pedidos", { id: pedido, creado: new Date().toISOString(), cliente: d.nombre, entrega: d.modo, direccion: d.modo === "envio" ? d.lugar : "", nota: d.nota, total: total(), estado: "enviado" });
    lineas().forEach((l, i) => db.guardar("pedido_detalle", { id: pedido + "-" + i, pedido_id: pedido, producto_id: l.producto_id || null, ramo: l.ramo || null, tono: l.tono || "", cantidad: l.n, precio: precioLinea(l) }));
    db.ajuste("entrega", { ...d, nota: "" });
    window.open(enlace, "_blank", "noopener");
    caja.innerHTML = cab("Pedido listo") + `<div class="vacia lista"><div class="vitrina" aria-hidden="true"></div><h3>Falta un toque</h3><p>El pedido se abrió en WhatsApp. Para completarlo, presione enviar en la conversación.</p><div class="vacia-botones"><a class="boton grande" href="${esc(enlace)}" target="_blank" rel="noopener" title="Abre de nuevo WhatsApp con el pedido">Abrir de nuevo</a><button class="boton claro grande" data-ir="catalogo" title="Cierra la bolsa y abre el catálogo">Seguir viendo</button></div></div>`;
    vitrina(caja.querySelector(".vitrina"));
    db.vaciar("carrito"); etapa = 0; contador();
    caja.querySelector("h2").focus({ preventScroll: true });
  }

  caja.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    const id = b.dataset.suma || b.dataset.resta;
    if (id) {
      const l = lineas().find(x => x.id === id), n = l.n + (b.dataset.suma ? 1 : -1);
      n ? db.guardar("carrito", { ...l, n }) : db.borrar("carrito", id);
      contador();
      lineas().length ? refrescar() : pintar();
      (caja.querySelector(`[data-${b.dataset.suma ? "suma" : "resta"}="${CSS.escape(id)}"]:not(:disabled)`) || caja.querySelector("h2")).focus({ preventScroll: true });
    }
    if (b.dataset.etapa && +b.dataset.etapa !== etapa) pasar(+b.dataset.etapa);
    if (b.dataset.enviar !== undefined) enviar();
    if (b.dataset.ir) { caja.close(); location.hash = "#" + b.dataset.ir; }
  });
  caja.addEventListener("change", lugar);
  caja.addEventListener("submit", e => { e.preventDefault(); pasar(2); });
  const abrir = () => { etapa = 0; aviso.classList.remove("visible"); pintar(); caja.showModal(); };
  boton.addEventListener("click", abrir);
  aviso.addEventListener("click", e => { if (e.target.closest("button")) abrir(); });
  contador();
  window.Bolsa = { agregar, agregarRamo, mensaje };
})();
