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
