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
