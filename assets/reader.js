// Left/Right arrow keys go to the previous/next chapter (uses the rel="prev"/"next" nav links).
(function () {
  document.addEventListener("keydown", function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    var link = document.querySelector('a[rel="' + (e.key === "ArrowLeft" ? "prev" : "next") + '"]');
    if (link) {
      e.preventDefault();
      window.location.href = link.href;
    }
  });
})();

// Locked arc headings: keep corrupting a few characters so the fake title "glitches". Purely cosmetic;
// the real arc names are not in the page.
(function () {
  var els = document.querySelectorAll(".glitch");
  if (!els.length || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  var pool = "\u2588\u2593\u2592\u2591#@$%&*?!<>/|~^=+ABCDEFGHJKLMNPRSTUVWXYZabcdefghkmnprstuvxyz0123456789";
  els.forEach(function (el) {
    var chars = el.textContent.split("");
    setInterval(function () {
      if (document.hidden) return;
      for (var k = 1 + Math.floor(Math.random() * 3); k > 0; k--) {
        var i = Math.floor(Math.random() * chars.length);
        if (chars[i] !== " ") chars[i] = pool.charAt(Math.floor(Math.random() * pool.length));
      }
      var text = chars.join("");
      el.textContent = text;
      el.setAttribute("data-text", text);
    }, 150);
  });
})();

// Text-size control (chapter view): A- / A+ change --fs (px) on <html>; the number resets to 14. Saved in localStorage.
(function () {
  var box = document.querySelector(".font-adjust");
  if (!box) return;
  var KEY = "qjkll-fs", DEF = 14, MIN = 11, MAX = 26;
  var val = box.querySelector(".fs-val");
  function get() {
    try { var n = +localStorage.getItem(KEY); if (n >= MIN && n <= MAX) return n; } catch (e) {}
    return DEF;
  }
  function set(n) {
    n = Math.max(MIN, Math.min(MAX, n));
    document.documentElement.style.setProperty("--fs", n + "px");
    val.textContent = n;
    try { if (n === DEF) localStorage.removeItem(KEY); else localStorage.setItem(KEY, n); } catch (e) {}
  }
  box.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-fs]");
    if (!b) return;
    var d = +b.getAttribute("data-fs");
    set(d === 0 ? DEF : get() + d);
  });
  val.textContent = get();
})();
