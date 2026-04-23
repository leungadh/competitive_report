/**
 * main-branch.js — Branch dashboard entry point
 *
 * All scripts load synchronously at the bottom of <body>.
 * window.DataStore is populated by data-branch.js before this runs.
 */

(() => {
  const { vendors, scoring, winThemes, featureLabels, meta } = window.DataStore;

  // Footer
  const footerDate = document.getElementById('footer-date');
  if (footerDate) footerDate.textContent = meta.lastUpdated;

  const footerDisclaimer = document.getElementById('footer-disclaimer');
  if (footerDisclaimer) footerDisclaimer.textContent = meta.disclaimer;

  // Render static HTML content (pass branch-specific featureLabels)
  TablesModule.init(vendors, winThemes, featureLabels);

  // Register lazy chart listeners
  ChartsModule.init(vendors, scoring);

  // Activate tabs from URL hash
  TabsModule.init();
})();
