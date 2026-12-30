(function () {
  const M = window.MARCA;
  const main = document.getElementById("contenido");
  const ficha = document.getElementById("ficha");
  const filtro = { cat: "", marca: "", texto: "" };
  const foto = p => `img/productos/${p.foto}.webp`;
  const productos = () => db.listar("productos");
  const wa = t => `https://wa.me/${M.whatsapp}?text=${encodeURIComponent(t)}`;
  window.wa = wa;
  window.fotoDe = foto;

  const promo = p => {
    const [d, v] = p.precios[1];
    return d <= 3 ? `<b>${d} x ${q(d * v)}</b>` : `<b>${q(v)}</b> desde ${d}`;
  };
  const botonAgregar = p => !hay(p.id)
    ? `<a class="boton claro prod-agregar" href="${wa("Buen día, ¿cuándo estará disponible de nuevo " + p.nombre + "?")}" target="_blank" rel="noopener" title="Abre WhatsApp para consultar la fecha de reingreso"><span>Consultar</span></a>`
    : `<button class="boton prod-agregar" data-agregar="${p.id}" title="${p.tonos ? "Abre los tonos para elegir uno" : "Agrega una unidad a la bolsa"}"><span>${p.tonos ? "Elegir tono" : "Agregar"}</span>${ic("mas")}</button>`;
  const estado = p => { const n = hay(p.id); return !n ? ["agotado", "Agotado"] : n <= 5 ? ["pocas", n === 1 ? "Queda 1" : "Quedan " + n] : ["", n + " disponibles"]; };

  const tarjeta = p => `<article class="prod${p.llena ? " llena" : ""}${hay(p.id) ? "" : " sin"}">
      <button class="prod-foto" data-ficha="${p.id}" title="Abre los detalles de ${esc(p.nombre)}"><img src="${foto(p)}" alt="${esc(p.nombre)}${p.marca ? ", " + esc(p.marca) : ""}" loading="lazy" width="480" height="560">${hay(p.id) <= 5 ? `<span class="sello">${estado(p)[1]}</span>` : ""}</button>
      <h3>${esc(p.nombre)}</h3>
      <p class="prod-ideal">${esc(p.ideal)}</p>
      <p class="prod-precio"><strong>${q(p.precios[0][1])}</strong><span>${promo(p)}</span></p>
      ${botonAgregar(p)}
    </article>`;

  function inicio() {
    const cats = db.listar("categorias");
    const nuevos = productos().filter(p => p.nuevo);
    main.innerHTML = `
    <section class="portada">
      <div class="portada-texto">
        <h1><span>Cosméticos</span> <span>y ramos de</span> <span>maquillaje</span></h1>
        <p>Pestañas, labios, ojos y rostro, por unidad y por mayoreo. Tienda en Retalhuleu, con envíos a toda Guatemala.</p>
        <div class="portada-botones">
          <a class="boton grande" href="#catalogo" title="Abre todos los productos">Ver catálogo</a>
          <a class="boton claro grande" href="#arma" title="Abre el armador de ramos y cajitas">Armar un ramo</a>
        </div>
      </div>
      <div class="portada-fotos">
        <img class="f1" src="img/productos/p15.webp" alt="" width="720" height="950">
        <img class="f2" src="img/productos/p20.webp" alt="Exhibidor de gloss en forma de pastelito, sostenido en una mano" width="760" height="875" fetchpriority="high">
        <img class="f3" src="img/productos/p21.webp" alt="" width="703" height="1000">
      </div>
    </section>
    <nav class="tira" aria-label="Categorías">
      ${cats.map(c => `<a href="#catalogo/${c.id}" title="Abre el catálogo en ${esc(c.nombre.toLowerCase())}"><span class="medalla"><img class="de-${c.pieza}" src="img/piezas/${c.pieza}.webp" alt=""></span><b>${esc(c.nombre)}</b></a>`).join("")}
      <a href="#arma" title="Abre el armador de ramos y cajitas"><span class="medalla">${Armado.html(Ramo.dibujo(M.datos.videos[1].idea))}</span><b>Ramos</b></a>
    </nav>
    <section class="zona">
      <div class="zona-titulo"><h2>Novedades</h2><a href="#inventario" title="Abre el inventario completo con existencias">Ver inventario ${ic("flecha")}</a></div>
      <div class="rejilla nuevos">${nuevos.map(tarjeta).join("")}</div>
    </section>
    ${Tonos.vista()}
    <section class="regalo">
      <div class="regalo-foto"><img src="img/ramos/grande.webp" alt="Ramo grande con maquillaje, espejo y accesorios" loading="lazy" width="640" height="591"></div>
      <div class="regalo-texto">
        <h2>Ramos a su medida</h2>
        <p>Elija el tamaño, el color y cada producto. El ramo y el total se actualizan en pantalla con cada cambio.</p>
        <a class="boton claro grande" href="#arma" title="Abre el armador de ramos y cajitas">Armar un ramo</a>
      </div>
      <img class="regalo-mono" src="img/ramo/mono-rosa.webp" alt="" loading="lazy" width="560" height="694">
    </section>
    <section class="zona">
      <div class="zona-titulo"><h2>Ramos en video</h2><a href="${M.tiktok}" target="_blank" rel="noopener" title="Abre su TikTok en otra pestaña">@belleza_reu ${ic("flecha")}</a></div>
      <div class="videos">${M.datos.videos.map((v, i) => `<article class="video">
        <img src="img/ramos/${v.foto}.webp" alt="${esc(v.titulo)}" loading="lazy" width="640" height="1136">
        <div class="video-pie"><h3>${esc(v.titulo)}</h3><button class="boton claro" data-parecido="${i}" title="Abre el armador con una combinación similar, lista para modificar">Armar uno similar</button></div>
      </article>`).join("")}</div>
    </section>
    ${Mayoreo.vista()}
    <section class="local" id="tienda">
      <img src="img/ramos/tienda.webp" alt="Interior de la tienda en Retalhuleu, con paredes rosadas" loading="lazy" width="720" height="530">
      <div>
        <h2>Envíos y tienda</h2>
        <ul>
          <li>${ic("envio")}<span><b>Envíos a toda Guatemala.</b> El costo se confirma por WhatsApp, según el municipio.</span></li>
          <li>${ic("lugar")}<span><b>Tienda en Retalhuleu.</b> Los pedidos en línea también se pueden recoger ahí.</span></li>
          <li>${ic("mensaje")}<span><b>WhatsApp ${M.telefono}.</b> Por ese medio se confirman tono, pago y entrega.</span></li>
        </ul>
        <a class="boton claro grande" href="${wa("Buen día, tengo una consulta sobre la tienda en línea.")}" target="_blank" rel="noopener" title="Abre WhatsApp con un mensaje listo">Consultar por WhatsApp</a>
      </div>
    </section>`;
    Tonos.marcar();
    Mayoreo.listo();
  }

  function catalogo() {
    const marcas = [...new Set(productos().map(p => p.marca).filter(Boolean))].sort();
    main.innerHTML = `<section class="zona catalogo">
      <h1>Catálogo</h1>
      <div class="filtros">
        <label class="busca"><span class="oculto">Buscar producto o marca</span>${ic("buscar")}<input id="texto" type="search" placeholder="Gloss, pestañas, Miss Betty" value="${esc(filtro.texto)}" title="Busca por nombre o marca"></label>
        <div class="fichas" role="group" aria-label="Categoría">
          ${[{ id: "", nombre: "Todo" }, ...db.listar("categorias")].map(c => `<button data-cat="${c.id}" aria-pressed="${filtro.cat === c.id}" title="Muestra ${c.id ? "solo " + esc(c.nombre.toLowerCase()) : "todos los productos"}">${esc(c.nombre)}</button>`).join("")}
        </div>
        <label class="marca-sel"><span>Marca</span><select id="marca" title="Muestra solo una marca"><option value="">Todas</option>${marcas.map(m => `<option${filtro.marca === m ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label>
      </div>
      <p class="cuenta" id="cuenta" aria-live="polite"></p>
      <div class="rejilla" id="lista"></div>
    </section>`;
    pintarLista();
  }

  const llano = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function pintarLista() {
    const lista = document.getElementById("lista");
    if (!lista) return;
    const t = llano(filtro.texto.trim());
    const r = productos().filter(p => (!filtro.cat || p.categoria_id === filtro.cat) && (!filtro.marca || p.marca === filtro.marca) && (!t || llano(p.nombre + " " + p.marca + " " + p.detalle).includes(t)));
    document.getElementById("cuenta").textContent = r.length === 1 ? "1 producto" : r.length + " productos";
    lista.innerHTML = r.length ? r.map(tarjeta).join("") : `<div class="vacio"><p>No hay productos con esos filtros.</p><button class="boton" data-limpiar title="Quita los filtros y muestra todo">Ver todo el catálogo</button></div>`;
    document.querySelectorAll("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === filtro.cat));
  }

  const inv = { ver: "todo", texto: "" };
  function inventario() {
    const ps = productos(), piezas = ps.reduce((s, p) => s + hay(p.id), 0);
    main.innerHTML = `<section class="zona inventario">
      <div class="inv-cab"><div><h1>Inventario</h1><p>${ps.length} productos y ${piezas} piezas disponibles.</p></div>
      <p class="muestra">Existencias de demostración, pendientes de confirmar.</p></div>
      <div class="filtros">
        <label class="busca"><span class="oculto">Buscar en el inventario</span>${ic("buscar")}<input id="inv-texto" type="search" placeholder="Producto o marca" value="${esc(inv.texto)}" title="Busca por nombre o marca"></label>
        <div class="fichas" role="group" aria-label="Disponibilidad">${[["todo", "Todo"], ["hay", "Disponible"], ["pocas", "Pocas unidades"], ["agotado", "Agotado"]].map(([k, n]) => `<button data-inv="${k}" title="Muestra: ${n.toLowerCase()}">${n}</button>`).join("")}</div>
      </div>
      <div id="inv-lista"></div>
    </section>`;
    pintarInventario();
  }
  function pintarInventario() {
    const caja = document.getElementById("inv-lista");
    if (!caja) return;
    const t = llano(inv.texto.trim());
    const pasa = p => { const n = hay(p.id); return (inv.ver === "todo" || (inv.ver === "hay" ? n > 0 : inv.ver === "pocas" ? n > 0 && n <= 5 : !n)) && (!t || llano(p.nombre + " " + p.marca).includes(t)); };
    document.querySelectorAll("[data-inv]").forEach(b => b.setAttribute("aria-pressed", b.dataset.inv === inv.ver));
    const grupos = db.listar("categorias").map(c => [c, productos().filter(p => p.categoria_id === c.id && pasa(p))]).filter(g => g[1].length);
    caja.innerHTML = grupos.length ? grupos.map(([c, ps]) => `<details class="inv-grupo" open><summary title="Abre o cierra ${esc(c.nombre.toLowerCase())}"><h2>${esc(c.nombre)}</h2><span>${ps.length}</span></summary><ul>${ps.map(p => { const [cl, tx] = estado(p); return `<li>
        <button class="inv-foto${p.llena ? " llena" : ""}" data-ficha="${p.id}" title="Abre los detalles de ${esc(p.nombre)}" aria-label="Ver ${esc(p.nombre)}"><img src="${foto(p)}" alt="" loading="lazy" width="64" height="72"></button>
        <div class="inv-nombre"><b>${esc(p.nombre)}</b><span>${esc(p.marca)}</span></div>
        <p class="stock ${cl}">${tx}</p>
        <p class="inv-precio"><b>${q(p.precios[0][1])}</b><span>${promo(p)}</span></p>
        ${hay(p.id) ? `<button class="icono relleno" data-agregar="${p.id}" title="${p.tonos ? "Abre los tonos para elegir uno" : "Agrega una unidad a la bolsa"}" aria-label="Agregar ${esc(p.nombre)}">${ic("mas")}</button>` : `<a class="icono" href="${wa("Buen día, ¿cuándo estará disponible de nuevo " + p.nombre + "?")}" target="_blank" rel="noopener" title="Consulta por WhatsApp la fecha de reingreso" aria-label="Preguntar por ${esc(p.nombre)}">${ic("mensaje")}</a>`}</li>`; }).join("")}</ul></details>`).join("") : '<div class="vacio"><p>No hay productos con ese filtro.</p></div>';
  }

  let act = null;
  function abrirFicha(id) {
    const p = db.buscar("productos", id);
    act = { p, n: 1, tono: p.tonos ? p.tonos[0][0] : "" };
    ficha.innerHTML = `<button class="icono cerrar" data-cerrar title="Cierra los detalles" aria-label="Cerrar">${ic("cerrar")}</button>
      <div class="ficha-foto${p.llena ? " llena" : ""}"><img src="${foto(p)}" alt="${esc(p.nombre)}" width="640" height="760"></div>
      <div class="ficha-datos">
        ${p.marca ? `<p class="prod-marca">${esc(p.marca)}</p>` : ""}
        <h2>${esc(p.nombre)}</h2>
        <p>${esc(p.detalle)}</p>
        <p class="stock ${estado(p)[0]}">${estado(p)[1]}</p>
        ${p.incluye ? `<p class="incluye-t">Incluye</p><ul class="incluye">${p.incluye.map(x => `<li>${ic("listo")}${esc(x)}</li>`).join("")}</ul>` : ""}
        ${p.tonos ? `<fieldset class="tonos"><legend>Tono: <b id="tono-nombre">${act.tono}</b></legend>${p.tonos.map(([n, c], i) => `<label title="Elige el tono ${n}"><input type="radio" name="tono" value="${n}" ${i ? "" : "checked"}><span style="--c:${c}"></span><small>${n}</small></label>`).join("")}</fieldset>` : ""}
        <div class="tramos" role="group" aria-label="Precio por cantidad">${p.precios.filter(([d]) => d <= Math.max(1, hay(id))).map(([d, v]) => { const [x, y] = tramoTexto(d, v); return `<button data-tramo="${d}" title="Pone ${d} en la cantidad"><span>${x}</span><b>${y}</b></button>`; }).join("")}</div>
        ${p.precios.some(([d]) => d >= 6) ? '<p class="muestra">Precios de mayoreo de demostración.</p>' : ""}
        <div class="ficha-pie"><div class="pasos-n"><button data-n="-1" title="Quita una" aria-label="Quitar una">${ic("menos")}</button><output id="ficha-n">1</output><button data-n="1" title="Agrega una" aria-label="Agregar una">${ic("mas")}</button></div>
        ${hay(id) ? '<button class="boton grande" id="ficha-agregar" title="Agrega esta cantidad a la bolsa"></button>' : botonAgregar(p)}</div>
      </div>`;
    pintarFicha();
    ficha.showModal();
  }
  function pintarFicha() {
    const v = precioPor(act.p, act.n);
    ficha.querySelector("#ficha-n").textContent = act.n;
    const ag = ficha.querySelector("#ficha-agregar");
    if (ag) ag.innerHTML = `<span>Agregar</span><b>${q(v * act.n)}</b>`;
    const activo = act.p.precios.reduce((a, [d]) => act.n >= d ? d : a, 1);
    ficha.querySelectorAll("[data-tramo]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.tramo === activo));
  }

  ficha.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.n) { act.n = Math.min(Math.max(1, hay(act.p.id)), Math.max(1, act.n + +b.dataset.n)); pintarFicha(); }
    if (b.dataset.tramo) { act.n = +b.dataset.tramo; pintarFicha(); }
    if (b.id === "ficha-agregar") { Bolsa.agregar(act.p.id, act.n, act.tono); ficha.close(); }
  });
  ficha.addEventListener("change", e => { if (e.target.name === "tono") { act.tono = e.target.value; ficha.querySelector("#tono-nombre").textContent = act.tono; } });

  main.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.ficha) abrirFicha(b.dataset.ficha);
    if (b.dataset.agregar) db.buscar("productos", b.dataset.agregar).tonos ? abrirFicha(b.dataset.agregar) : Bolsa.agregar(b.dataset.agregar, 1, "");
    if (b.dataset.cat !== undefined) { filtro.cat = b.dataset.cat; pintarLista(); }
    if (b.dataset.inv) { inv.ver = b.dataset.inv; pintarInventario(); }
    if (b.dataset.limpiar !== undefined) { Object.assign(filtro, { cat: "", marca: "", texto: "" }); catalogo(); }
    if (b.dataset.parecido) { Ramo.cargar(M.datos.videos[b.dataset.parecido].idea); location.hash = "#arma"; }
  });
  main.addEventListener("input", e => { if (e.target.id === "texto") { filtro.texto = e.target.value; pintarLista(); } if (e.target.id === "inv-texto") { inv.texto = e.target.value; pintarInventario(); } });
  main.addEventListener("change", e => { if (e.target.id === "marca") { filtro.marca = e.target.value; pintarLista(); } });

  window.Tienda = { inicio, catalogo, inventario, filtro };
})();
