/**
 * tables.js — HTML content renderers
 *
 * Renders: feature matrix, management cards, pricing cards, win themes, score strip.
 * All content is built from DataStore and injected into pre-existing container divs.
 */

const TablesModule = (() => {

  const DEFAULT_FEATURE_LABELS = {
    ips_ids:            'IPS / IDS',
    urlFiltering:       'URL Filtering',
    sslInspection:      'SSL / TLS Inspection',
    threatIntelligence: 'Threat Intelligence',
    ztna:               'Zero-Trust (ZTNA)',
    appControl:         'Application Control',
    sandboxing:         'Sandboxing',
  };

  const VENDOR_COLORS = ['#FF6B00', '#049FD9', '#EE3124', '#FA582D'];

  // ---- Feature Matrix ----
  function buildFeatureMatrix(containerId, vendors, featureLabels) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const labels = featureLabels || DEFAULT_FEATURE_LABELS;
    const featureKeys = Object.keys(labels);

    let html = `
      <div class="table-scroll">
        <table class="feature-table" role="table">
          <colgroup>
            <col>
            ${vendors.map((v, i) => `<col${v.hero ? ' class="col-hero"' : ''}>`).join('')}
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Feature</th>
              ${vendors.map((v, i) => `
                <th scope="col" class="${v.hero ? 'col-hero' : ''}">
                  <div class="th-vendor">
                    <div class="th-vendor-dot" style="background:${VENDOR_COLORS[i]}"></div>
                    ${v.name}
                  </div>
                </th>
              `).join('')}
            </tr>
          </thead>
          <tbody>
            ${featureKeys.map(key => `
              <tr>
                <td>${labels[key]}</td>
                ${vendors.map((v, i) => {
                  const feat = v.security[key];
                  const isHero = v.hero;
                  return `
                    <td class="${isHero ? 'col-hero' : ''}">
                      ${feat.supported
                        ? `<span class="icon-check" title="${escapeHtml(feat.detail)}">✓</span>`
                        : `<span class="icon-cross" title="${escapeHtml(feat.detail)}">✗</span>`
                      }
                    </td>
                  `;
                }).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    container.innerHTML = html;
  }

  // ---- Management Cards ----
  function buildManagementCards(containerId, vendors) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const html = `
      <div class="card-grid">
        ${vendors.map((v, i) => {
          const m = v.management;
          return `
            <div class="mgmt-card ${v.hero ? 'hero-card' : ''}">
              <div class="mgmt-vendor-name">
                <div class="dot" style="background:${VENDOR_COLORS[i]}"></div>
                ${v.name}
              </div>
              <div class="mgmt-platform">${m.platform}</div>
              <div class="mgmt-badges">
                ${badge(m.restApi.supported, 'REST API', m.restApi.detail)}
                ${badge(m.sdWan.supported, 'SD-WAN Native', m.sdWan.detail)}
                ${badge(m.ztp.supported, 'ZTP', m.ztp.detail)}
                ${badgeSimple(m.cloudManaged, 'Cloud Mgmt Included')}
              </div>
              <div class="mgmt-licensing">
                <span class="mgmt-licensing-label">Licensing</span>
                ${escapeHtml(m.licensing)}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.innerHTML = html;
  }

  // ---- Pricing Cards ----
  function buildPricingCards(containerId, vendors) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const html = `
      <div class="card-grid">
        ${vendors.map((v, i) => {
          const p = v.pricing;
          return `
            <div class="pricing-card ${v.hero ? 'hero-card' : ''}">
              <div class="pricing-vendor-name">
                <div class="dot" style="background:${VENDOR_COLORS[i]}"></div>
                ${v.name}
              </div>

              <div>
                <div class="pricing-hw-range">${escapeHtml(p.listPriceRange)}</div>
                <div class="pricing-hw-label">Hardware List Price</div>
              </div>

              <div class="pricing-sub">
                <div class="pricing-sub-row">
                  <span class="pricing-sub-label">Subscription model</span>
                  <span class="pricing-sub-value" style="font-family:inherit;font-size:12px;">${escapeHtml(p.subscriptionModel)}</span>
                </div>
                <div class="pricing-sub-row">
                  <span class="pricing-sub-label">Annual subscription</span>
                  <span class="pricing-sub-value">${escapeHtml(p.subscriptionCost)}</span>
                </div>
              </div>

              <div class="pricing-support">
                <div class="pricing-support-label">Support Tiers</div>
                ${p.supportTiers.map(t => `<div class="pricing-support-item">${escapeHtml(t)}</div>`).join('')}
              </div>

              <div class="pricing-tco">${escapeHtml(p.tcoNotes)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.innerHTML = html;
  }

  // ---- Win Themes ----
  function buildWinThemes(containerId, winThemes) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const html = winThemes.map(w => `
      <div class="win-theme-card">
        <div class="win-icon">${w.icon}</div>
        <div class="win-content">
          <div class="win-title">${escapeHtml(w.title)}</div>
          <div class="win-detail">${escapeHtml(w.detail)}</div>
        </div>
      </div>
    `).join('');

    container.innerHTML = html;
  }

  // ---- Score strip (composite scores) ----
  function buildScoreStrip(containerId, vendors) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const html = vendors.map((v, i) => {
      // Weighted composite
      const r = v.radarScores;
      const composite = Math.round(
        r.performance * 0.30 +
        r.security    * 0.35 +
        r.management  * 0.20 +
        r.value       * 0.15
      );
      return `
        <div class="score-item">
          <div class="score-dot" style="background:${VENDOR_COLORS[i]}"></div>
          <div class="score-name">${v.name}</div>
          <div class="score-val" style="color:${VENDOR_COLORS[i]}">${composite}</div>
        </div>
      `;
    }).join('');

    container.innerHTML = html;
  }

  // ---- Helpers ----
  function badge(supported, label, detail) {
    const cls  = supported ? 'badge-yes' : 'badge-no';
    const icon = supported ? '✓' : '✗';
    return `<span class="badge ${cls}" title="${escapeHtml(detail)}">${icon} ${label}</span>`;
  }

  function badgeSimple(supported, label) {
    const cls  = supported ? 'badge-yes' : 'badge-no';
    const icon = supported ? '✓' : '✗';
    return `<span class="badge ${cls}">${icon} ${label}</span>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---- Public init ----
  function init(vendors, winThemes, featureLabels) {
    buildFeatureMatrix('security-matrix', vendors, featureLabels);
    buildManagementCards('management-cards', vendors);
    buildPricingCards('pricing-cards', vendors);
    buildWinThemes('win-themes', winThemes);
    buildScoreStrip('score-strip', vendors);
  }

  return { init };
})();
