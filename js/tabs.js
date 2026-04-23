/**
 * tabs.js — Tab navigation controller
 *
 * Implements ARIA tablist/tab/tabpanel pattern with:
 * - URL hash routing (bookmarkable tabs)
 * - Keyboard navigation (ArrowLeft/Right, Home/End)
 * - Custom 'tabActivated' event for lazy chart/content init
 */

const TabsModule = (() => {
  const TAB_IDS = ['performance', 'security', 'management', 'pricing', 'summary'];

  let buttons = [];
  let panels  = [];

  function activateTab(tabId, emitEvent = true) {
    // Validate
    if (!TAB_IDS.includes(tabId)) tabId = TAB_IDS[0];

    buttons.forEach(btn => {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle('tab-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    panels.forEach(panel => {
      const isActive = panel.dataset.panel === tabId;
      panel.classList.toggle('tab-active', isActive);
      panel.hidden = !isActive;
    });

    // Update hash without triggering hashchange loop
    if (window.location.hash !== '#' + tabId) {
      history.replaceState(null, '', '#' + tabId);
    }

    if (emitEvent) {
      document.dispatchEvent(new CustomEvent('tabActivated', { detail: { tabId } }));
    }
  }

  function getActiveTabFromHash() {
    const hash = window.location.hash.replace('#', '');
    return TAB_IDS.includes(hash) ? hash : TAB_IDS[0];
  }

  function init() {
    buttons = Array.from(document.querySelectorAll('[role="tab"]'));
    panels  = Array.from(document.querySelectorAll('[role="tabpanel"]'));

    // Click handler
    buttons.forEach(btn => {
      btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    });

    // Keyboard navigation
    document.querySelector('[role="tablist"]').addEventListener('keydown', e => {
      const currentIdx = buttons.findIndex(b => b.classList.contains('tab-active'));
      let nextIdx = currentIdx;

      switch (e.key) {
        case 'ArrowRight': nextIdx = (currentIdx + 1) % buttons.length; break;
        case 'ArrowLeft':  nextIdx = (currentIdx - 1 + buttons.length) % buttons.length; break;
        case 'Home':       nextIdx = 0; break;
        case 'End':        nextIdx = buttons.length - 1; break;
        default: return;
      }

      e.preventDefault();
      activateTab(buttons[nextIdx].dataset.tab);
      buttons[nextIdx].focus();
    });

    // Hash change (browser back/forward)
    window.addEventListener('hashchange', () => {
      activateTab(getActiveTabFromHash());
    });

    // Initial activation
    activateTab(getActiveTabFromHash());
  }

  return { init, activateTab };
})();
