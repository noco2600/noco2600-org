// Snowfall. Loaded by assets/effects/effects.js; styles in snow.css.
// Three depth layers: faint distant specks, then small and large six-armed
// crystals that tumble slowly as they drift. Each crystal design is generated
// once into an offscreen sprite and reused, so each frame stays cheap.
(function () {
  var canvas = document.createElement("canvas");
  canvas.className = "snow-canvas site-effect";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  var ctx = canvas.getContext("2d");
  var SPRITE = 96; // sprite size in px; flakes are drawn scaled down from this
  var DESIGNS = 8;
  var sprites = [];
  var flakes = [];
  var w, h;

  // ── Crystal sprites ─────────────────────────────────────────────────────────

  function rand(a, b) {
    return a + Math.random() * (b - a);
  }

  // One arm, drawn pointing up from the center. The same arm is repeated six
  // times around the center, so each design is symmetric like a real crystal.
  function makeArm() {
    var len = SPRITE * 0.42;
    var branches = [];
    var n = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < n; i++) {
      // Where on the arm the branch sprouts; the first is always near the
      // center so no design comes out bare.
      var at = (i === 0 ? rand(0.3, 0.5) : rand(0.4, 0.85)) * len;
      branches.push({
        at: at,
        len: rand(0.28, 0.45) * (len - at * 0.6),
        angle: rand(0.45, 0.85), // radians off the arm
      });
    }
    return {
      len: len,
      branches: branches,
      tip: Math.random() < 0.5, // small diamond at the tip
      plate: Math.random() < 0.4 ? rand(0.12, 0.22) * len : 0, // hexagon center
    };
  }

  function drawArm(g, arm) {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -arm.len);
    arm.branches.forEach(function (b) {
      var dx = Math.sin(b.angle) * b.len;
      var dy = Math.cos(b.angle) * b.len;
      g.moveTo(0, -b.at);
      g.lineTo(dx, -b.at - dy);
      g.moveTo(0, -b.at);
      g.lineTo(-dx, -b.at - dy);
    });
    g.stroke();
    if (arm.tip) {
      var t = arm.len, s = 2.2;
      g.beginPath();
      g.moveTo(0, -t - s);
      g.lineTo(s * 0.7, -t);
      g.lineTo(0, -t + s);
      g.lineTo(-s * 0.7, -t);
      g.closePath();
      g.fill();
    }
  }

  function makeSprite() {
    var c = document.createElement("canvas");
    c.width = c.height = SPRITE;
    var g = c.getContext("2d");
    var arm = makeArm();
    g.translate(SPRITE / 2, SPRITE / 2);
    g.strokeStyle = g.fillStyle = "#fff";
    g.lineWidth = rand(3.4, 4.4);
    g.lineCap = "round";
    g.shadowColor = "rgba(200, 225, 255, 0.9)";
    g.shadowBlur = 6;
    for (var i = 0; i < 6; i++) {
      drawArm(g, arm);
      g.rotate(Math.PI / 3);
    }
    if (arm.plate) {
      g.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = (Math.PI / 3) * k;
        g.lineTo(Math.sin(a) * arm.plate, -Math.cos(a) * arm.plate);
      }
      g.closePath();
      g.globalAlpha = 0.35;
      g.fill();
      g.globalAlpha = 1;
      g.stroke();
    }
    return c;
  }

  for (var d = 0; d < DESIGNS; d++) sprites.push(makeSprite());

  // ── Flakes ──────────────────────────────────────────────────────────────────

  // layer 0: distant specks, 1: small crystals, 2: large crystals
  function makeFlake(layer, anywhere) {
    var size = layer === 0 ? rand(1, 2.2) : layer === 1 ? rand(12, 18) : rand(20, 34);
    return {
      layer: layer,
      size: size,
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -size,
      vy: layer === 0 ? rand(0.25, 0.45) : layer === 1 ? rand(0.45, 0.8) : rand(0.8, 1.25),
      phase: Math.random() * Math.PI * 2,
      sway: rand(0.2, 0.7) * (layer + 1) * 0.5,
      rot: Math.random() * Math.PI * 2,
      spin: rand(-0.012, 0.012),
      alpha: layer === 0 ? rand(0.3, 0.6) : layer === 1 ? rand(0.55, 0.8) : rand(0.75, 0.95),
      sprite: sprites[Math.floor(Math.random() * sprites.length)],
    };
  }

  function populate() {
    // Scale counts to screen area, capped for performance.
    var area = (w * h) / 1e6; // megapixels
    var want = [
      Math.min(90, Math.round(area * 45)),
      Math.min(40, Math.round(area * 20)),
      Math.min(12, Math.round(area * 6)),
    ];
    flakes = flakes.filter(function (f) {
      return want[f.layer]-- > 0;
    });
    want.forEach(function (n, layer) {
      for (var i = 0; i < n; i++) flakes.push(makeFlake(layer, true));
    });
    // Draw far layers first so near flakes pass in front of them.
    flakes.sort(function (a, b) {
      return a.layer - b.layer;
    });
  }

  function resize() {
    var dpr = window.devicePixelRatio || 1;
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    populate();
  }

  var last = performance.now();
  function tick(now) {
    var dt = Math.min((now - last) / 16.67, 3); // normalize to ~60fps
    last = now;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var dpr = window.devicePixelRatio || 1;

    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.phase += 0.01 * dt;
      f.y += f.vy * dt;
      f.x += Math.sin(f.phase) * f.sway * dt;
      f.rot += f.spin * dt;
      if (f.y - f.size > h) {
        flakes[i] = f = makeFlake(f.layer, false);
      }
      if (f.x > w + f.size) f.x = -f.size;
      else if (f.x < -f.size) f.x = w + f.size;

      ctx.globalAlpha = f.alpha;
      if (f.layer === 0) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        var cos = Math.cos(f.rot) * dpr, sin = Math.sin(f.rot) * dpr;
        ctx.setTransform(cos, sin, -sin, cos, f.x * dpr, f.y * dpr);
        ctx.drawImage(f.sprite, -f.size / 2, -f.size / 2, f.size, f.size);
      }
    }
  }

  resize();
  window.addEventListener("resize", resize);
  window.siteEffects.loop(tick); // pauses while effects are switched off
})();
