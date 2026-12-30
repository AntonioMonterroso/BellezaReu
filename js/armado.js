(function () {
  const piezas = {
    p15: [46, .701], p13: [46, .8], p12: [40, 1.047], p11: [32, 1.456], lapiz: [50, .086], base: [42, .414],
    mascara: [38, .307], gloss: [27, .632], rubor: [28, .937], p35: [42, .601], peluche: [48, 1.532]
  };
  const zonas = {
    ramo: { x0: 205, x1: 1105, y0: -170, alto: 1860, cima: -90, curva: 260, centro: 110, max: 8.5, borde: [[190, 782], [395, 735], [612, 662], [655, 745], [700, 675], [865, 745], [985, 762], [1050, 735], [1175, 590]] },
    caja: { x0: 180, x1: 1220, y0: 300, alto: 1390, cima: 330, curva: 130, centro: 480, max: 8, borde: [[140, 940], [1260, 940]] }
  };
  const aire = 12, rad = Math.PI / 180;

  function orilla(z, a, b) {
    const en = x => {
      const i = Math.max(1, z.borde.findIndex(p => p[0] >= x)), [p, q] = [z.borde[i - 1], z.borde[i]];
      return p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0]);
    };
    const ys = [en(a), en(b), ...z.borde.filter(p => p[0] > a && p[0] < b).map(p => p[1])];
    return [Math.min(...ys), Math.max(...ys)];
  }
  function azar(n) {
    let s = n * 7919 + 17;
    return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  }

  function intento(orden, s, z, llenado, limite) {
    const puestos = [], medio = (z.x0 + z.x1) / 2, ancho = z.x1 - z.x0;
    let i = 0, fila = 0, pena = 0;
    while (i < orden.length) {
      const cabe = ancho * (fila ? llenado : 1), grupo = [];
      let suma = 0;
      while (i < orden.length) {
        const p = orden[i], h = p.h * s, w = h * p.r, inclinado = w + h * Math.sin(3 * rad);
        if (suma + inclinado + aire * grupo.length > cabe) break;
        grupo.push({ p, w, h, inclinado });
        suma += inclinado;
        i++;
      }
      if (!grupo.length) return null;
      const hueco = grupo.length > 1 ? Math.min(34, (ancho - suma) / (grupo.length - 1)) : 0;
      let x = medio - (suma + hueco * (grupo.length - 1)) / 2;
      const antes = puestos.slice();
      for (const g of grupo) {
        const a = x, b = x + g.inclinado, c = (a + b) / 2, lado = (c - medio) / (ancho / 2);
        const giro = g.p.oso ? 0 : lado * 3, hh = g.h * Math.cos(giro * rad) + g.w * Math.abs(Math.sin(giro * rad));
        let base;
        if (!fila) {
          const [alta, baja] = orilla(z, a, b);
          base = baja + (g.p.oso ? 4 : 14);
          const tapado = (base - alta) / hh;
          if (tapado > limite) return null;
          pena += tapado * (g.p.oso ? 900 : 60);
        } else {
          if (g.p.oso) return null;
          const debajo = antes.filter(o => o.a < b + aire && o.b > a - aire);
          base = (debajo.length ? Math.min(...debajo.map(o => o.cima)) : orilla(z, a, b)[1]) - aire;
          pena += debajo.reduce((t, o) => t + o.cima - aire - base, 0) / 12;
        }
        const cima = base - hh, tope = z.cima + z.curva * lado * lado;
        if (cima < tope || (base + cima) / 2 < z.centro) return null;
        pena += Math.abs(lado) * (tope + 700 - cima) / 60;
        puestos.push({ p: g.p, a, b, cima, base, x: c, y: (base + cima) / 2, w: g.w, h: g.h, giro });
        x = b + hueco;
      }
      fila++;
    }
    const peso = puestos.reduce((t, o) => t + o.w * o.h, 0);
    pena += Math.abs(puestos.reduce((t, o) => t + (o.x - medio) * o.w * o.h, 0) / peso) / 6;
    return { puestos, pena };
  }

  function colocar(lista, tipo) {
    const z = zonas[tipo];
    if (!lista.length) return [];
    for (const limite of [.42, .6, 1]) for (let s = z.max; s > 2.5; s *= .955) {
      const r = azar(lista.length);
      let mejor = null;
      for (let k = 0; k < 140; k++) {
        const orden = lista.map(p => [p.oso ? r() * .4 : r(), p]).sort((a, b) => a[0] - b[0]).map(o => o[1]);
        const t = intento(orden, s, z, .55 + r() * .45, limite);
        if (t && (!mejor || t.pena < mejor.pena)) mejor = t;
      }
      if (mejor) return mejor.puestos;
    }
    return [];
  }

  function lista(items, peluche) {
    const veces = {};
    const l = items.map(id => {
      const p = db.buscar("productos", id), n = veces[id] = (veces[id] || 0) + 1, m = piezas[p.pieza];
      return { k: id + "-" + n, src: m ? `img/piezas/${p.pieza}.webp` : `img/productos/${p.foto}.webp`, h: m ? m[0] : 36, r: m ? m[1] : .8, foto: !m };
    });
    if (peluche) l.push({ k: "osito", src: "img/piezas/peluche.webp", h: piezas.peluche[0], r: piezas.peluche[1], oso: 1 });
    return l;
  }
  const capas = (tipo, color) => ["atras", "frente"].map(c => `img/ramo/${tipo === "caja" ? "caja-" : ""}${c}-${color}.webp`);
  const estilo = (o, z) => `left:${(o.x - o.w / 2) / 14}%;top:${(o.y - o.h / 2 - z.y0) / z.alto * 100}%;width:${o.w / 14}%;aspect-ratio:${o.p.r};--g:${o.giro.toFixed(2)}deg`;

  function html({ tipo, color, items, peluche }) {
    const z = zonas[tipo], [a, f] = capas(tipo, color), capa = (src, c) => `<img class="capa ${c}" src="${src}" alt="" style="top:${-z.y0 / z.alto * 100}%">`;
    return `<div class="escena de-${tipo}" data-forma="${tipo}" style="--razon:${1400 / z.alto}">${capa(a, "atras")}${colocar(lista(items, peluche), tipo).map(o => `<img class="pieza${o.p.foto ? " estampa" : ""}" data-k="${o.p.k}" src="${o.p.src}" alt="" style="${estilo(o, z)}">`).join("")}${capa(f, "frente")}</div>`;
  }
  function montar(caja, r) {
    const antes = caja.querySelector(".escena");
    if (!antes || antes.dataset.forma !== r.tipo) { caja.innerHTML = html(r); return; }
    const z = zonas[r.tipo], src = capas(r.tipo, r.color), frente = antes.querySelector(".frente");
    antes.querySelectorAll(".capa").forEach((c, i) => { if (c.getAttribute("src") !== src[i]) c.src = src[i]; });
    const viejas = new Map([...antes.querySelectorAll(".pieza")].map(e => [e.dataset.k, [e, e.getBoundingClientRect(), e.offsetWidth]]));
    const quieto = Movimiento.quieto(), curva = "cubic-bezier(.23, 1, .32, 1)";
    colocar(lista(r.items, r.peluche), r.tipo).forEach(o => {
      const v = viejas.get(o.p.k), e = v ? v[0] : new Image();
      viejas.delete(o.p.k);
      if (!v) { e.className = "pieza" + (o.p.foto ? " estampa" : ""); e.dataset.k = o.p.k; e.alt = ""; e.src = o.p.src; antes.insertBefore(e, frente); }
      e.getAnimations().forEach(x => x.cancel());
      e.style.cssText = estilo(o, z);
      if (!v) return e.animate(quieto ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateY(-30px) scale(.95) rotate(${o.giro}deg)` }, { opacity: 1, transform: `rotate(${o.giro}deg)` }], { duration: 280, easing: curva });
      if (quieto) return;
      const b = e.getBoundingClientRect(), dx = v[1].left + v[1].width / 2 - b.left - b.width / 2, dy = v[1].top + v[1].height / 2 - b.top - b.height / 2, k = v[2] / e.offsetWidth;
      if (Math.abs(dx) + Math.abs(dy) > .5 || Math.abs(k - 1) > .01) e.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${k}) rotate(${o.giro}deg)` }, { transform: `rotate(${o.giro}deg)` }], { duration: 280, easing: curva });
    });
    viejas.forEach(([e]) => e.remove());
  }

  window.Armado = { piezas, zonas, colocar, html, montar };
})();
