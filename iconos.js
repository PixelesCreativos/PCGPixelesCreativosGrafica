/* Dibujos de "Nuestros servicios" (los usa la tienda y el panel).
   En el panel se elige uno por categoría; se guarda la clave (ej. "remera") en categories.icono. */
window.PCG_ICONOS = {
  remera:    { n: 'Remera',      d: '<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3c-.6 1.5-2 2.5-4 2.5S8.6 4.5 8 3z"/>' },
  buzo:      { n: 'Buzo',        d: '<path d="M9 3c0 2 1.3 3.5 3 3.5S15 5 15 3M9 3 4.5 5.5 3 15l3 .5V21h12v-5.5l3-.5-1.5-9.5L15 3M10 12.5h4"/>' },
  gorra:     { n: 'Gorra',       d: '<path d="M4 15a8 8 0 0 1 16 0zM4 15h17.5l-1.5 2.5H4zM12 7V5.5"/>' },
  globo:     { n: 'Globo',       d: '<path d="M12 3a5 5 0 0 1 5 5c0 3.6-3 6.5-5 7-2-.5-5-3.4-5-7a5 5 0 0 1 5-5zM11 15h2l-1 2zM12 17c-1 1.5 1 2.5 0 4"/>' },
  torta:     { n: 'Torta',       d: '<path d="M4 13h16v7H4zM6 13v-3h12v3M12 10V7.5M12 4.5c.9.8.9 1.7 0 2.5-.9-.8-.9-1.7 0-2.5zM4 16.5c2 1.4 4 1.4 6 0s4-1.4 6 0 3 1 4 0"/>' },
  anillos:   { n: 'Anillos',     d: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10 5l2-2 2 2-2 2z"/>' },
  corazon:   { n: 'Corazón',     d: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>' },
  sticker:   { n: 'Sticker',     d: '<path d="M5 3h14v10l-8 8H5zM11 21v-5a3 3 0 0 1 3-3h5"/><path d="M9 9h.01M15 9h.01M9.5 12.5c1.4 1 3.6 1 5 0"/>' },
  etiqueta:  { n: 'Etiqueta',    d: '<path d="M3 12V4h8l10 10-7.5 7.5zM7.5 8.5h.01"/>' },
  bolsa:     { n: 'Bolsa',       d: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>' },
  llavero:   { n: 'Llavero',     d: '<circle cx="8" cy="8" r="4.5"/><path d="M11.2 11.2 20 20M16 16l2.2-2.2M18.5 18.5l2-2"/>' },
  regalo:    { n: 'Regalo',      d: '<path d="M4 9h16v4H4zM5 13h14v8H5zM12 9v12M12 9C10 9 8 8 8 6.5a2 2 0 0 1 4 0 2 2 0 0 1 4 0C16 8 14 9 12 9z"/>' },
  cuadro:    { n: 'Cuadro',      d: '<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>' },
  camara:    { n: 'Cámara',      d: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l1.5-3h5L16 7"/><circle cx="12" cy="13.5" r="3.5"/>' },
  libro:     { n: 'Libro',       d: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>' },
  agenda:    { n: 'Agenda',      d: '<rect x="6" y="3" width="13" height="18" rx="2"/><path d="M10 3v18M3.5 7.5h4M3.5 12h4M3.5 16.5h4"/>' },
  lapiz:     { n: 'Lápiz',       d: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 7l3 3"/>' },
  taza:      { n: 'Taza',        d: '<path d="M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM16 10h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>' },
  botella:   { n: 'Botella',     d: '<path d="M10 2.5h4v3.5l1.5 2.5V21h-7V8.5L10 6zM8.5 12.5h7"/>' },
  almohadon: { n: 'Almohadón',   d: '<path d="M4 5l3 2h10l3-2-1 7 1 7-3-2H7l-3 2 1-7z"/>' },
  vela:      { n: 'Vela',        d: '<path d="M9 10h6v11H9zM12 10V7.5M12 3c1.2 1.1 1.2 2.4 0 3.5-1.2-1.1-1.2-2.4 0-3.5z"/>' },
  estrella:  { n: 'Estrella',    d: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>' }
};
/* Dibujo automático según el nombre de la categoría (si en el panel no se eligió uno) */
window.pcgIconoAuto = function (nombre) {
  const n = (nombre || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const R = [[/remera|ropa|indument|textil/, 'remera'], [/buzo/, 'buzo'], [/gorra/, 'gorra'], [/evento|fiesta|cumple/, 'globo'],
    [/boda|aniversar|casamiento/, 'anillos'], [/sticker|tag/, 'sticker'], [/etiqueta/, 'etiqueta'], [/accesor/, 'bolsa'],
    [/llaver/, 'llavero'], [/souvenir|regalo/, 'regalo'], [/cuadro|foto/, 'cuadro'], [/escolar|libro|cuaderno/, 'libro'],
    [/agenda|planner/, 'agenda'], [/plantilla|diseno/, 'lapiz'], [/taza|mate/, 'taza'], [/botella|termo/, 'botella'],
    [/almohad/, 'almohadon'], [/vela/, 'vela'], [/torta|candy/, 'torta']];
  for (const [re, k] of R) if (re.test(n)) return k;
  return 'estrella';
};
/* icono: la clave guardada en el panel (o un emoji viejo, que se ignora) */
window.pcgIcono = function (icono, nombre) {
  const I = window.PCG_ICONOS;
  const k = I[icono] ? icono : window.pcgIconoAuto(nombre);
  return '<svg viewBox="0 0 24 24" aria-hidden="true">' + I[k].d + '</svg>';
};
