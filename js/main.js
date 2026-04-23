/**
 * main.js — Application entry point
 *
 * All scripts are loaded synchronously at the bottom of <body>, so
 * window.DataStore is already populated when this file executes.
 * No event listener needed — just call init functions directly.
 *
 * Orchestrates initialization order:
 * 1. Populate footer metadata from DataStore
 * 2. Init TablesModule (renders all static HTML content)
 * 3. Init ChartsModule (registers lazy chart listeners on 'tabActivated')
 * 4. Init TabsModule (activates correct tab from URL hash, fires 'tabActivated')
 */

(() => {
  const { vendors, scoring, winThemes, meta } = window.DataStore;

  // Footer
  const footerDate = document.getElementById('footer-date');
  if (footerDate) footerDate.textContent = meta.lastUpdated;

  const footerDisclaimer = document.getElementById('footer-disclaimer');
  if (footerDisclaimer) footerDisclaimer.textContent = meta.disclaimer;

  // Render all static HTML content first
  TablesModule.init(vendors, winThemes);

  // Register chart lazy-init listeners (charts render on tab activation)
  ChartsModule.init(vendors, scoring);

  // Activate tabs — this fires 'tabActivated' for the initial tab,
  // which triggers chart rendering if performance or summary is the default tab.
  TabsModule.init();
})();
