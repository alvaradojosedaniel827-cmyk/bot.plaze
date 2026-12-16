/* Fondo animado de velas japonesas (verdes y rojas) para /prueba/ y /prueba/gracias/ */
(function () {
  var cv = document.getElementById('velas');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, ancho = 16, hueco = 10, paso = ancho + hueco, vel = 0.4;
  var velas = [], precio = 0.5, raf = 0;
  var VERDE = '34,197,94', ROJO = '239,68,68';
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function medir() {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  // paseo aleatorio con tendencia a volver al centro, para que parezca un gráfico real
  function nueva(x) {
    var o = precio;
    var c = o + (Math.random() - 0.5) * 0.16 + (0.5 - o) * 0.06;
    c = Math.max(0.12, Math.min(0.88, c));
    precio = c;
    var alto = Math.min(o, c) - Math.random() * 0.05;
    var bajo = Math.max(o, c) + Math.random() * 0.05;
    return { x: x, o: o * H, c: c * H, h: alto * H, l: bajo * H, sube: c < o };
  }
  function iniciar() {
    medir(); velas = []; precio = 0.5;
    var n = Math.ceil(W / paso) + 4;
    for (var i = 0; i < n; i++) velas.push(nueva(i * paso));
  }
  function dibujar() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(250,250,250,.05)'; ctx.lineWidth = 1; ctx.setLineDash([4, 8]);
    for (var y = H * 0.2; y < H * 0.85; y += H * 0.13) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.setLineDash([]);
    for (var i = 0; i < velas.length; i++) {
      var v = velas[i], col = v.sube ? VERDE : ROJO, mx = v.x + ancho / 2;
      ctx.strokeStyle = 'rgba(' + col + ',.9)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(mx, v.h); ctx.lineTo(mx, v.l); ctx.stroke();
      var top = Math.min(v.o, v.c), alto = Math.max(Math.abs(v.c - v.o), 2);
      ctx.fillStyle = 'rgba(' + col + ',.85)'; ctx.fillRect(v.x, top, ancho, alto);
    }
  }
  function mover() {
    for (var i = 0; i < velas.length; i++) velas[i].x -= vel;
    if (velas[0].x < -paso) velas.shift();
    var ult = velas[velas.length - 1];
    if (ult.x < W + paso) velas.push(nueva(ult.x + paso));
    dibujar();
    raf = requestAnimationFrame(mover);
  }
  iniciar(); dibujar();
  if (!quieto) raf = requestAnimationFrame(mover);
  document.addEventListener('visibilitychange', function () {
    if (quieto) return;
    if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(mover);
  });
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(iniciar, 150); }, { passive: true });
})();
