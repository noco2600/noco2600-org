// Christmas lights strung along the site's horizontal divider lines.
// Loaded by assets/effects/effects.js; styles in lights.css.
// Strands live in their own overlay layer, positioned over each line, so the
// page's own markup and styles are left untouched.
(function () {
  // Which lines get lights: [selector, where the line is on the element].
  var TARGETS = [
    [".site-header", "bottom"],
    [".site-footer", "top"],
    [".post-item", "bottom"],
    [".post-header, .page-header", "bottom"],
    [".post-content h2, .page-content h2", "bottom"],
    [".post-content hr, .page-content hr", "middle"],
    [".pagination", "top"],
  ];
  var SPACING = 28; // px between bulbs
  var COLORS = ["red", "green", "gold", "blue"];

  var layer = document.createElement("div");
  layer.className = "xmas-lights site-effect";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);

  function strand(x, y, width) {
    var el = document.createElement("div");
    el.className = "xmas-lights__strand";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.width = width + "px";
    var count = Math.max(1, Math.floor(width / SPACING));
    var gap = width / count; // spread bulbs evenly across the line
    for (var i = 0; i < count; i++) {
      var bulb = document.createElement("span");
      bulb.className =
        "xmas-lights__bulb xmas-lights__bulb--" + COLORS[i % COLORS.length];
      bulb.style.left = gap * (i + 0.5) + "px";
      bulb.style.animationDelay = -(Math.random() * 3).toFixed(2) + "s";
      bulb.style.animationDuration = (1.6 + Math.random() * 1.6).toFixed(2) + "s";
      el.appendChild(bulb);
    }
    layer.appendChild(el);
  }

  function build() {
    layer.textContent = "";
    var sx = window.scrollX;
    var sy = window.scrollY;
    TARGETS.forEach(function (t) {
      document.querySelectorAll(t[0]).forEach(function (node) {
        var r = node.getBoundingClientRect();
        if (r.width < SPACING) return;
        var y =
          t[1] === "top" ? r.top : t[1] === "middle" ? r.top + r.height / 2 : r.bottom - 1;
        strand(r.left + sx, y + sy, r.width);
      });
    });
  }

  // Rebuild whenever the layout shifts (fonts and images loading, resizing).
  var pending;
  function schedule() {
    clearTimeout(pending);
    pending = setTimeout(build, 100);
  }
  build();
  window.addEventListener("load", schedule);
  window.addEventListener("resize", schedule);
  if (window.ResizeObserver) new ResizeObserver(schedule).observe(document.body);
})();
