(function () {
  "use strict";

  // Behave like the pager that shows a manual page: a status line, and j, k, g and G.
  var main = document.querySelector("main");
  var status = document.getElementById("status");
  var line = parseFloat(getComputedStyle(document.body).lineHeight);

  // On touch screens the text scrolls, elsewhere the page does (see style.css).
  function scroller() {
    return getComputedStyle(main).overflowY === "auto" ? main : document.documentElement;
  }

  function update() {
    var s = scroller();
    var atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 2;
    status.textContent = "Manual page haas(1) line " +
      (Math.round(s.scrollTop / line) + 1) + (atEnd ? " (END)" : "");
  }

  window.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "j") scroller().scrollBy(0, line);
    else if (e.key === "k") scroller().scrollBy(0, -line);
    else if (e.key === "g") scroller().scrollTo(0, 0);
    else if (e.key === "G") scroller().scrollTo(0, main.scrollHeight);
  });
  window.addEventListener("scroll", update, { passive: true, capture: true });
  window.addEventListener("resize", update);

  status.hidden = false;
  update();
})();

(function () {
  "use strict";

  // The inline script in index.html sets this class when the boot should play.
  var root = document.documentElement;
  if (!root.classList.contains("booting")) return;

  // Linux 2.6.32 was the first kernel with the ems_usb driver.
  var lines = [
    "Linux version 2.6.32 (guest@haas.one)",
    "Console: colour VGA+ 80x25",
    "can: controller area network core",
    "usbcore: registered new interface driver ems_usb",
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
