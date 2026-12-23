// New Year fireworks. Loaded by assets/effects/effects.js.
// Rockets rise from the bottom and burst into sparks in the site's brand
// colors. Kept sparse so the page stays readable.
(function () {
  var canvas = document.createElement("canvas");
  canvas.className = "newyear-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  var ctx = canvas.getContext("2d");
  var colors = ["#F0C324", "#FCCA13", "#7A82FF", "#FFFFFF"];
  var rockets = [];
  var sparks = [];
  var w, h;
  var nextLaunch = 0;

  function resize() {
    var dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launch() {
    rockets.push({
      x: w * (0.15 + Math.random() * 0.7),
      y: h,
      vy: -(h / 90) * (0.8 + Math.random() * 0.35), // peaks around the top third
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  function burst(x, y, color) {
    var count = 50 + Math.floor(Math.random() * 30);
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count;
      var speed = 1.5 + Math.random() * 2.5;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: Math.random() < 0.2 ? "#FFFFFF" : color,
      });
    }
  }

  var last = performance.now();
  function tick(now) {
    var dt = Math.min((now - last) / 16.67, 3);
    last = now;

    if (now >= nextLaunch) {
      launch();
      nextLaunch = now + 900 + Math.random() * 1800;
    }

    // Fade the previous frame instead of clearing it, leaving short trails.
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    for (var i = rockets.length - 1; i >= 0; i--) {
      var r = rockets[i];
      r.y += r.vy * dt;
      r.vy += 0.12 * dt; // gravity
      ctx.globalAlpha = 1;
      ctx.fillStyle = r.color;
      ctx.fillRect(r.x - 1, r.y - 3, 2, 6);
      if (r.vy >= 0) {
        burst(r.x, r.y, r.color);
        rockets.splice(i, 1);
      }
    }

    for (var j = sparks.length - 1; j >= 0; j--) {
      var s = sparks[j];
      s.vx *= Math.pow(0.97, dt);
      s.vy = s.vy * Math.pow(0.97, dt) + 0.04 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= s.decay * dt;
      if (s.life <= 0) {
        sparks.splice(j, 1);
        continue;
      }
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(tick);
})();
