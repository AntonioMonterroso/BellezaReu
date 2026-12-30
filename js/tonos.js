(function () {
  const main = document.getElementById("contenido");
  const tipos = [
    { nombre: "Delineador", id: "lapiz-nude", foto: "lapiz" },
    { nombre: "Gloss", id: "gloss-pastelito", foto: "gloss" },
    { nombre: "Rubor", id: "rubor-sandia", foto: "rubor" },
    { nombre: "Sombras", id: "sombras-bolsillo", foto: "sombra" }
  ];
  const paleta = [[600, 206, "#e9ceaa"], [676, 225, "#e4d3b8"], [752, 244, "#eca873"], [832, 264, "#e6a37f"], [579, 278, "#e6c095"], [654, 300, "#eab67d"], [732, 320, "#e08e5f"], [812, 340, "#ef8c5d"], [558, 352, "#c58968"], [634, 374, "#e2b9a1"], [711, 395, "#f07b5c"], [791, 416, "#d98d69"], [536, 428, "#d9957c"], [613, 449, "#ea8b64"], [690, 471, "#dc937b"], [771, 495, "#e3795c"], [514, 503, "#d77e60"], [590, 526, "#d39e89"], [669, 550, "#b86348"], [750, 574, "#bc7c6c"]];
  let t = 0, i = 2;
  const prod = () => db.buscar("productos", tipos[t].id);
  const esPaleta = () => tipos[t].foto === "sombra";
  const tonos = () => esPaleta() ? paleta.map((p, n) => [String(n + 1), p[2]]) : prod().tonos;
  const img = n => `img/tonos/${tipos[t].foto}${n + 1}.webp`;

  const escena = () => esPaleta()
    ? `<div class="tz-paleta"><img src="img/productos/p11.webp" alt="Paleta de sombras abierta, sostenida en una mano" width="760" height="804"><i class="tz-aro"></i></div>`
    : `<div class="tz-fila de-${tipos[t].foto}">${tonos().map(([n], k) => `<button data-tz="${k}" tabindex="-1" style="--k:${k}" title="Elige el tono ${esc(n)}" aria-hidden="true"><img src="${img(k)}" alt=""></button>`).join("")}</div>`;
  const panel = () => {
    const p = prod();
    return `<p class="prod-marca">${esc(p.marca || "Paleta completa")}</p><h3>${esc(p.nombre)}</h3>
      <p class="tz-actual" aria-live="polite"></p>
      <div class="tz-muestras${esPaleta() ? " de-paleta" : ""}" role="radiogroup" aria-label="Tono">${tonos().map(([n, c], k) => `<label title="Elige el tono ${esc(n)}"><input type="radio" name="tz" value="${k}" aria-label="Tono ${esc(n)}"><span style="--c:${c}">${esPaleta() ? `<img src="${img(k)}" alt="" width="48" height="48">` : ""}</span></label>`).join("")}</div>
      <div class="tz-pie"><p class="prod-precio"><strong>${q(p.precios[0][1])}</strong></p><button class="boton grande" data-tz-agregar title="Agrega una unidad a la bolsa"><span>${esPaleta() ? "Agregar paleta" : "Agregar este tono"}</span>${ic("mas")}</button></div>`;
  };
  const vista = () => `<section class="tz" id="tonos">
      <div class="tz-escena" id="tz-escena">${escena()}</div>
      <div class="tz-panel">
        <h2>Tonos</h2>
        <div class="fichas" role="group" aria-label="Tipo de producto">${tipos.map((x, k) => `<button data-tipo="${k}" aria-pressed="${k === t}" title="Muestra los tonos de ${x.nombre.toLowerCase()}">${x.nombre}</button>`).join("")}</div>
        <div id="tz-panel">${panel()}</div>
        <p class="muestra">Colores tomados de las fotografías. Pueden variar según la pantalla.</p>
      </div>
    </section>`;

  let listas = 0;
  function precargar() {
    if (listas++) return;
    const ojo = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      ojo.disconnect();
      const src = tipos.flatMap(x => Array.from({ length: x.foto === "sombra" ? paleta.length : db.buscar("productos", x.id).tonos.length }, (_, k) => `img/tonos/${x.foto}${k + 1}.webp`));
      [...src, "img/productos/p11.webp"].forEach(u => { new Image().src = u; });
    }, { rootMargin: "900px" });
    ojo.observe(document.getElementById("tonos"));
  }
  function marcar() {
    const s = document.getElementById("tz-escena"), [n, c] = tonos()[i];
    s.style.setProperty("--c", c);
    s.querySelectorAll("[data-tz]").forEach((b, k) => b.classList.toggle("activo", k === i));
    const aro = s.querySelector(".tz-aro");
    if (aro) { aro.style.setProperty("--x", paleta[i][0] / 1069 * 100); aro.style.setProperty("--y", paleta[i][1] / 1131 * 100); }
    document.querySelector(".tz-actual").innerHTML = esPaleta() ? `Sombra <b>${n}</b> de ${paleta.length}, incluidas en la paleta` : `Tono <b>${esc(n)}</b>, ${i + 1} de ${tonos().length}`;
    document.querySelectorAll('[name="tz"]').forEach((r, k) => { r.checked = k === i; });
    precargar();
  }
  function tipo(n) {
    if (n === t) return;
    t = n; i = 0;
    document.getElementById("tz-escena").innerHTML = escena();
    document.getElementById("tz-panel").innerHTML = panel();
    document.querySelectorAll("#tonos button[data-tipo]").forEach((b, k) => b.setAttribute("aria-pressed", k === t));
    marcar();
  }
  main.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.tipo) tipo(+b.dataset.tipo);
    if (b.dataset.tz) { i = +b.dataset.tz; marcar(); }
    if (b.dataset.tzAgregar !== undefined) Bolsa.agregar(prod().id, 1, esPaleta() ? "" : tonos()[i][0]);
  });
  main.addEventListener("change", e => { if (e.target.name === "tz") { i = +e.target.value; marcar(); } });
  window.Tonos = { vista, marcar };
})();
