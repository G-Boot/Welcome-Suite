'use strict';

// JavaFX WebView can keep painting the previous label after a native menu
// changes the value. Refresh the selection after the popup closes, without
// moving focus or dispatching another edit. Read the current index then so
// a reset, template switch or rebuilt options list always wins.
if (navigator.userAgent.includes('JavaFX/')) {
  document.addEventListener('change', event => {
    const menu = event.target;
    if (!(menu instanceof HTMLSelectElement) || menu.multiple || menu.size > 1) return;
    // In a busy preview WebView can paint the old option while drawing the
    // next SVG. Invalidate the closed control before that work starts.
    const refresh = () => {
      const index = menu.selectedIndex;
      if (!menu.isConnected || index < 0) return;
      menu.selectedIndex = -1;
      void menu.offsetWidth;
      menu.selectedIndex = index;
    };
    refresh();
    // Home/End and popup selection can still be provisional on frame one.
    requestAnimationFrame(() => requestAnimationFrame(refresh));
  },true);
}
