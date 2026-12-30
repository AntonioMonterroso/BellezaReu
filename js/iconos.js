(function () {
  const t = {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    luna: '<path d="M20.9 13.5A9 9 0 1 1 10.500 3.100a7 7 0 0 0 10.400 10.400z"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
    bolsa: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
    cerrar: '<path d="M18 6 6 18M6 6l12 12"/>',
    mas: '<path d="M12 5v14M5 12h14"/>',
    menos: '<path d="M5 12h14"/>',
    listo: '<path d="M20 6 9 17l-5-5"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    basura: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    envio: '<path d="M14 18V6H2v12h2M14 9h4l4 4v5h-2M9 18h6"/><circle cx="6.500" cy="18" r="2"/><circle cx="17.500" cy="18" r="2"/>',
    lugar: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    mensaje: '<path d="M7.900 20A9 9 0 1 0 4 16.100L2 22z"/>',
    lazo: '<path d="M10 11C7 6 3 5 3 8v6c0 3 4 2 7-1M14 11c3-5 7-6 7-3v6c0 3-4 2-7-1M10.500 14.500l-3 6M13.500 14.500l3 6"/><rect x="10" y="9.500" width="4" height="5" rx="1.500"/>',
    ver: '<path d="m7 4 13 8-13 8z"/>'
  };
  window.ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${t[n]}</svg>`;
})();
