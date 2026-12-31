const PLANES = [["Tienda en línea", 290], ["Tienda con inventario", 350]], APP = 100;
const app = document.getElementById("app");
let plan = 1;
const botones = [...document.querySelectorAll("[data-plan]")];
function elegir(n) {
  plan = n;
  const nombre = PLANES[n][0] + (app.checked ? " y aplicación instalable" : "");
  const precio = "Q" + (PLANES[n][1] + (app.checked ? APP : 0));
  botones.forEach((b, k) => {
    b.setAttribute("aria-pressed", k === n);
    b.textContent = k === n ? "Plan seleccionado" : "Seleccionar plan";
  });
  document.getElementById("elegido").innerHTML = `Plan seleccionado: <b>${nombre}, ${precio} al mes</b>`;
  document.getElementById("escribir").href = "https://wa.me/50237645139?text=" + encodeURIComponent(`Buen día. Revisé la cotización de la tienda en línea de Belleza_Reu y me interesa el plan ${nombre} (${precio} al mes, instalación Q600).`);
}
botones.forEach((b, k) => b.addEventListener("click", () => elegir(k)));
app.addEventListener("change", () => elegir(plan));
elegir(plan);

const raiz = document.documentElement, CLAVE = "bellezareu.cotizacion.tema";
document.getElementById("tema").addEventListener("click", () => {
  raiz.dataset.tema = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
  localStorage.setItem(CLAVE, raiz.dataset.tema);
});

let cerradas = [];
addEventListener("beforeprint", () => {
  cerradas = [...document.querySelectorAll("details:not([open])")];
  cerradas.forEach(d => { d.open = true; });
  raiz.dataset.tema = "claro";
});
addEventListener("afterprint", () => {
  cerradas.forEach(d => { d.open = false; });
  raiz.dataset.tema = localStorage.getItem(CLAVE) || (matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
});
