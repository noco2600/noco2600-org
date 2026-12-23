// Snowfall. Loaded by assets/effects/effects.js; styles in snow.css.
(function () {
  var canvas = document.createElement("canvas");
  canvas.className = "snow-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  var ctx = canvas.getContext("2d");
  var flakes = [];
  var w, h, dpr;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // Scale flake count to screen area, capped for performance.
    var target = Math.min(150, Math.round((w * h) / 12000));
    while (flakes.length < target) flakes.push(makeFlake(true));
    flakes.length = target;
  }

  function makeFlake(anywhere) {
    var r = Math.random() * 2.2 + 0.8;
    return {
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -r * 2,
      r: r,
      vy: r * 0.35 + Math.random() * 0.4, // bigger flakes fall faster
      phase: Math.random() * Math.PI * 2,
      sway: Math.random() * 0.6 + 0.2,
      alpha: Math.random() * 0.5 + 0.35,
    };
  }

  var last = performance.now();
  function tick(now) {
    var dt = Math.min((now - last) / 16.67, 3); // normalize to ~60fps
    last = now;
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.phase += 0.01 * dt;
      f.y += f.vy * dt;
      f.x += Math.sin(f.phase) * f.sway * dt;
      if (f.y - f.r > h) flakes[i] = f = makeFlake(false);
      if (f.x > w + f.r) f.x = -f.r;
      else if (f.x < -f.r) f.x = w + f.r;
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  resize();
  ctx.fillStyle = "#fff";
  window.addEventListener("resize", function () {
    resize();
    ctx.fillStyle = "#fff";
  });
  requestAnimationFrame(tick);
})();
