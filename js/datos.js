(function () {
  const M = window.MARCA;
  const clave = t => M.clave + "." + t;
  const leer = (t, d) => { try { return JSON.parse(localStorage.getItem(clave(t))) ?? d; } catch { return d; } };
  const escribir = (t, v) => { try { localStorage.setItem(clave(t), JSON.stringify(v)); } catch {} };
  const semilla = { categorias: M.datos.categorias, productos: M.datos.productos, presentaciones: M.datos.presentaciones, inventario: M.datos.productos.map(p => ({ id: p.id, producto_id: p.id, existencias: p.existencias })) };
  window.db = {
    listar: t => semilla[t] || leer(t, []),
    buscar: (t, id) => window.db.listar(t).find(f => f.id === id),
    guardar(t, fila) {
      const filas = leer(t, []);
      const i = filas.findIndex(f => f.id === fila.id);
      i < 0 ? filas.push(fila) : filas[i] = fila;
      escribir(t, filas);
      return fila;
    },
    borrar: (t, id) => escribir(t, leer(t, []).filter(f => f.id !== id)),
    vaciar: t => escribir(t, []),
    ajuste: (k, v) => v === undefined ? leer("ajustes", {})[k] : escribir("ajustes", { ...leer("ajustes", {}), [k]: v })
  };
  window.q = n => "Q" + (Number.isInteger(n) ? n : n.toFixed(2));
  window.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  window.precioPor = (p, n) => p.precios.reduce((a, [d, v]) => n >= d ? v : a, p.precios[0][1]);
  window.hay = id => window.db.buscar("inventario", id)?.existencias ?? 0;
  window.tramoTexto = (d, v) => d === 1 ? ["1 unidad", window.q(v)] : d <= 3 ? [d + " por", window.q(d * v)] : ["Desde " + d, window.q(v) + " c/u"];
  window.siguienteTramo = (p, n) => p.precios.find(([d]) => d > n);
})();
