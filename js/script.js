(function () {
  "use strict";

  var bootEl = document.getElementById("boot");
  var contentEl = document.getElementById("content");

  var lines = [
    "BOOTING HAAS.ONE TERMINAL...",
    "LOADING PROFILE.......... OK",
    "LOADING PROJECTS......... OK",
    "ESTABLISHING CONNECTION.. OK",
    "",
    "WELCOME."
  ];

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function showContent() {
    bootEl.hidden = true;
    bootEl.textContent = "";
    contentEl.hidden = false;
  }

  if (prefersReducedMotion) {
    showContent();
    return;
  }

  var skipped = false;
  function skip() {
    if (skipped) return;
    skipped = true;
    showContent();
  }
  window.addEventListener("keydown", skip, { once: true });
  window.addEventListener("click", skip, { once: true });

  var lineIndex = 0;
  var charIndex = 0;
  var text = "";

  function typeStep() {
    if (skipped) return;

    if (lineIndex >= lines.length) {
      setTimeout(function () {
        if (!skipped) showContent();
      }, 350);
      return;
    }

    var currentLine = lines[lineIndex];

    if (charIndex <= currentLine.length) {
      text = lines.slice(0, lineIndex).join("\n");
      if (lineIndex > 0) text += "\n";
      text += currentLine.slice(0, charIndex);
      bootEl.textContent = text;
      charIndex++;
      setTimeout(typeStep, currentLine.length === 0 ? 80 : 18);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeStep, 120);
    }
  }

  typeStep();
})();
