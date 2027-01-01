(function () {
  "use strict";

  // Behave like the pager that shows a manual page: a status line, and j, k, g and G.
  var root = document.documentElement;
  var status = document.getElementById("status");
  var line = parseFloat(getComputedStyle(document.body).lineHeight);

  function update() {
    var atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
    status.textContent = "Manual page haas(1) line " +
      (Math.round(window.scrollY / line) + 1) + (atEnd ? " (END)" : "");
  }

  window.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "j") window.scrollBy(0, line);
    else if (e.key === "k") window.scrollBy(0, -line);
    else if (e.key === "g") window.scrollTo(0, 0);
    else if (e.key === "G") window.scrollTo(0, root.scrollHeight);
  });
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);

  status.hidden = false;
  update();
})();

(function () {
  "use strict";

  // The inline script in index.html sets this class when the boot should play.
  var root = document.documentElement;
  if (!root.classList.contains("booting")) return;

  // Linux 2.6.25 was the first kernel with SocketCAN.
  var lines = [
    "Linux version 2.6.25 (guest@haas.one)",
    "Console: colour VGA+ 80x25",
    "can: controller area network core",
    "can: raw protocol",
    "vcan: Virtual CAN interface driver",
    "EXT3-fs: mounted filesystem with ordered data mode.",
    "INIT: version 2.86 booting",
    "",
    "haas.one login: guest"
  ];
  var command = "man haas";
  var POWER_ON = 500, PER_LINE = 100, PER_KEY = 50, HOLD = 250;
  var typingStart = POWER_ON + lines.length * PER_LINE;
  var end = typingStart + command.length * PER_KEY + HOLD;

  var screen = document.getElementById("boot");
  var start = Date.now();
  var timer = setInterval(draw, 25);

  function finish() {
    clearInterval(timer);
    root.classList.remove("booting");
    window.removeEventListener("keydown", finish);
    window.removeEventListener("click", finish);
  }

  function draw() {
    var t = Date.now() - start;
    if (t > end) return finish();
    var text = lines.slice(0, Math.max(0, Math.ceil((t - POWER_ON) / PER_LINE))).join("\n");
    if (t > typingStart) {
      text += "\n$ " + command.slice(0, Math.floor((t - typingStart) / PER_KEY)) + "\u2588";
    }
    screen.textContent = text;
  }

  window.addEventListener("keydown", finish);
  window.addEventListener("click", finish);
})();
