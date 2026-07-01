(function () {
  // Guard: don't double-inject
  if (window.__blackoutLoaded) return;
  window.__blackoutLoaded = true;

  const STYLE_ID = "blackout-style";

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      html[data-blackout-enabled] {
        filter: invert(1) hue-rotate(180deg) !important;
        transition: filter 0.3s ease;
      }
      html[data-blackout-enabled] img,
      html[data-blackout-enabled] video,
      html[data-blackout-enabled] canvas,
      html[data-blackout-enabled] iframe {
        filter: invert(1) hue-rotate(180deg) !important;
      }
    `;
    // Use documentElement in case <head> isn't ready
    (document.head || document.documentElement).appendChild(style);
  }

  function setDarkMode(enabled) {
    injectStyle();
    if (enabled) {
      document.documentElement.setAttribute("data-blackout-enabled", "1");
    } else {
      document.documentElement.removeAttribute("data-blackout-enabled");
    }
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.type === "TOGGLE_DARK_MODE") {
      // Toggle based on current state
      const currently = document.documentElement.hasAttribute('data-blackout-enabled');
      setDarkMode(!currently);
      sendResponse({ ok: true, enabled: !currently });
    }
    // No separate RESET needed – toggle handles both
    return true; // keep message channel open for async
  });

  // Apply on load if state was already saved (handles page refresh)
  chrome.storage.local.get(`tab_${location.href}`, (result) => {
    // Optional: auto-restore on reload — only if you want that behavior
  });
})();
