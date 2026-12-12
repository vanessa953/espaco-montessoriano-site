(() => {
  function reveal(hash) {
    if (!hash || hash.length < 2) return;
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    let expanded = false;
    for (let parent = target.parentElement; parent; parent = parent.parentElement) {
      if (parent.matches("details.em-fold:not([open])")) {
        parent.open = true;
        expanded = true;
      }
    }
    if (expanded) requestAnimationFrame(() => target.scrollIntoView());
  }
  document.addEventListener("click", event => {
    const anchor = event.target instanceof Element && event.target.closest('a[href^="#"]');
    if (anchor && !event.defaultPrevented && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) reveal(anchor.hash);
  });
  window.addEventListener("hashchange", () => reveal(location.hash));
  reveal(location.hash);
})();
