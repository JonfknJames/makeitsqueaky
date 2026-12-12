/* House default (Jon, 2026-12-12): every public site blocks the right-click menu on the page.
 * Form fields keep theirs, so paste, spellcheck and autofill still work there.
 * Load it on every page as a deferred script file (/js/no-context-menu.js), or paste it inline. This comment must never hold a
 * closing script tag: pasted inline, the browser would end the script there and the block would silently not run.
 * It deters casual saving only; view-source, screenshots and dev tools still reach the content.
 * slop-gate checks both sides: `context-menu-open` (no block) and `context-menu-field-blocked` (a field lost its menu, a defect). */
(function () {
  var FIELDS = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
  document.addEventListener('contextmenu', function (e) {
    var t = e.target;
    if (t && t.closest && t.closest(FIELDS)) return;
    e.preventDefault();
  });
})();
