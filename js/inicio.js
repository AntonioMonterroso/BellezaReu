(function () {
  const M = window.MARCA, $ = i => document.getElementById(i), raiz = document.documentElement, menu = $("menu");
  $("abrir-menu").innerHTML = ic("menu");
  $("abrir-buscar").innerHTML = ic("buscar");
  $("pie-ig").href = M.instagram;
  $("pie-tk").href = M.tiktok;

  const tema = t => {
    raiz.dataset.tema = t;
    $("tema").innerHTML = ic(t === "claro" ? "luna" : "sol");
    $("tema-menu").innerHTML = ic(t === "claro" ? "luna" : "sol") + (t === "claro" ? "Modo oscuro" : "Modo claro");
    $("tema").title = t === "claro" ? "Cambia a modo oscuro" : "Cambia a modo claro";
  };
  const cambiar = () => { const t = raiz.dataset.tema === "claro" ? "oscuro" : "claro"; db.ajuste("tema", t); tema(t); };
  $("tema").addEventListener("click", cambiar);

  menu.innerHTML = `<button class="icono cerrar" data-cerrar title="Cierra el menú" aria-label="Cerrar">${ic("cerrar")}</button><nav aria-label="Menú">
    <a href="#inicio">Inicio</a><a href="#catalogo">Catálogo</a><a href="#tonos">Tonos</a><a href="#arma">Ramos</a><a href="#inventario">Inventario</a><a href="#mayoreo">Mayoreo</a><a href="#tienda">Envíos y tienda</a><button id="tema-menu" title="Cambia entre claro y oscuro"></button></nav>`;
  $("tema-menu").addEventListener("click", cambiar);
  tema(db.ajuste("tema") || "claro");
  menu.addEventListener("click", e => { if (e.target.closest("a")) menu.close(); });
  $("abrir-menu").addEventListener("click", () => menu.showModal());
  document.querySelectorAll("dialog").forEach(d => d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-cerrar]")) d.close(); }));

  let vista = "";
  function ruta() {
    const [v, sub] = (location.hash.slice(1) || "inicio").split("/");
    const ancla = ["mayoreo", "tienda", "tonos"].includes(v), nueva = ancla ? "inicio" : v;
    const cambia = vista && vista !== nueva;
    const pinta = () => {
    if (nueva === "catalogo") { if (sub !== undefined) Object.assign(Tienda.filtro, { cat: sub, marca: "", texto: "" }); Tienda.catalogo(); }
    else if (nueva === "inventario") Tienda.inventario();
    else if (nueva === "arma") Ramo.vista();
    else if (vista !== "inicio") Tienda.inicio();
    vista = ["catalogo", "inventario", "arma"].includes(nueva) ? nueva : "inicio";
    document.querySelectorAll(".nav a").forEach(a => a.toggleAttribute("aria-current", a.hash === "#" + v));
    if (ancla) document.getElementById(v).scrollIntoView({ behavior: "instant" });
    else scrollTo({ top: 0, behavior: "instant" });
    Movimiento.mirar();
    };
    if (!cambia || !document.startViewTransition || Movimiento.quieto()) return void pinta();
    const paso = document.startViewTransition(pinta);
    paso.ready.catch(() => {});
    paso.finished.catch(() => {});
    return paso.updateCallbackDone;
  }
  addEventListener("hashchange", ruta);
  $("abrir-buscar").addEventListener("click", async () => {
    if (vista !== "catalogo") { history.pushState(null, "", "#catalogo"); await ruta(); }
    $("texto").focus();
  });
  ruta();
})();
