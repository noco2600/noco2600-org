// New Year fireworks. Loaded by assets/effects/effects.js.
// Rockets rise from the bottom and burst into sparks in the site's brand
// colors. Kept sparse so the page stays readable.
(function () {
  var canvas = document.createElement("canvas");
  canvas.className = "newyear-canvas site-effect";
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

  var GRAVITY = 0.12;

  // Burst sizes: spark count, spread speed, spark radius, fade rate, and how
  // often each is picked.
  var SIZES = [
    { weight: 4, count: [24, 40],   speed: [0.8, 1.8], r: 1.2, decay: [0.018, 0.028] }, // small
    { weight: 4, count: [50, 75],   speed: [1.5, 3.2], r: 1.6, decay: [0.012, 0.022] }, // medium
    { weight: 2, count: [90, 130],  speed: [2.6, 4.8], r: 1.9, decay: [0.008, 0.015] }, // large
  ];

  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  function pickColor() {
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function pickSize() {
    var total = 0, i;
    for (i = 0; i < SIZES.length; i++) total += SIZES[i].weight;
    var roll = Math.random() * total;
    for (i = 0; i < SIZES.length; i++) {
      roll -= SIZES[i].weight;
      if (roll < 0) return SIZES[i];
    }
    return SIZES[0];
  }

  function launch() {
    var size = pickSize();
    // Peak anywhere from near the top of the screen to just over halfway down.
    var peakY = h * rand(0.08, 0.55);
    rockets.push({
      x: w * rand(0.1, 0.9),
      y: h,
      vy: -Math.sqrt(2 * GRAVITY * (h - peakY)), // speed that tops out at peakY
      color: pickColor(),
      size: size,
    });
  }

  function ring(x, y, color, size, count, speedScale) {
    var base = rand(size.speed[0], size.speed[1]) * speedScale;
    var spin = Math.random() * Math.PI * 2;
    for (var i = 0; i < count; i++) {
      var angle = spin + (Math.PI * 2 * i) / count;
      var speed = base * rand(0.55, 1); // a little ragged, not a perfect circle
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        r: size.r * rand(0.8, 1.15),
        life: 1,
        decay: rand(size.decay[0], size.decay[1]),
        color: Math.random() < 0.2 ? "#FFFFFF" : color,
      });
    }
  }

  function burst(x, y, color, size) {
    var count = Math.round(rand(size.count[0], size.count[1]));
    ring(x, y, color, size, count, 1);
    // Big bursts sometimes get a smaller inner ring in a second color.
    if (size === SIZES[2] && Math.random() < 0.5) {
      ring(x, y, pickColor(), size, Math.round(count * 0.4), 0.45);
    }
  }

  var last = performance.now();
  function tick(now) {
    var dt = Math.min((now - last) / 16.67, 3);
    last = now;

    if (now >= nextLaunch) {
      launch();
      nextLaunch = now + 700 + Math.random() * 1500;
    }

    // Clear every frame; trails are drawn as short streaks behind each spark.
    // (Fading the previous frame instead leaves faint residue that never
    // fully clears, because canvas alpha rounding stalls at low values.)
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";

    for (var i = rockets.length - 1; i >= 0; i--) {
      var r = rockets[i];
      r.y += r.vy * dt;
      r.vy += GRAVITY * dt;
      ctx.globalAlpha = 1;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y - r.vy * 2); // tail below (vy is negative)
      ctx.lineTo(r.x, r.y);
      ctx.stroke();
      if (r.vy >= 0) {
        burst(r.x, r.y, r.color, r.size);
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
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.r * 2;
      ctx.beginPath();
      ctx.moveTo(s.x - s.vx * 6, s.y - s.vy * 6); // streak along its path
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }

  }

  resize();
  window.addEventListener("resize", resize);
  window.siteEffects.loop(tick); // pauses while effects are switched off
})();
