/**
 * charts.js — Chart.js chart instances
 *
 * Requires: Chart.js 4.x loaded via CDN before this file.
 * All charts are lazy-initialized on first tab activation.
 */

const ChartsModule = (() => {
  const VENDOR_COLORS    = ['#FF6B00', '#049FD9', '#EE3124', '#FA582D'];
  const VENDOR_COLORS_DIM = ['rgba(255,107,0,0.7)', 'rgba(4,159,217,0.55)', 'rgba(238,49,36,0.55)', 'rgba(250,88,45,0.55)'];

  const initialized = new Set();
  const instances   = {};

  // ---- Global Chart.js defaults ----
  function setDefaults(vendors) {
    Chart.defaults.color           = '#8A9BB0';
    Chart.defaults.borderColor     = '#2A3F5C';
    Chart.defaults.font.family     = "Inter, system-ui, -apple-system, sans-serif";
    Chart.defaults.font.size       = 12;
    Chart.defaults.plugins.legend.labels.boxWidth  = 12;
    Chart.defaults.plugins.legend.labels.padding   = 16;
    Chart.defaults.plugins.tooltip.backgroundColor = '#1E2F47';
    Chart.defaults.plugins.tooltip.borderColor     = '#2A3F5C';
    Chart.defaults.plugins.tooltip.borderWidth     = 1;
    Chart.defaults.plugins.tooltip.titleColor      = '#E8EDF2';
    Chart.defaults.plugins.tooltip.bodyColor       = '#8A9BB0';
    Chart.defaults.plugins.tooltip.padding         = 10;
  }

  // ---- Horizontal bar chart factory ----
  function buildBarChart(canvasId, labels, data, unit, heroIdx = 0) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    const colors = labels.map((_, i) => i === heroIdx ? VENDOR_COLORS[i] : VENDOR_COLORS_DIM[i]);

    return new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          data,
          backgroundColor: colors,
          borderColor:     colors,
          borderRadius:    4,
          borderSkipped:   false,
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed.x.toLocaleString()} ${unit}`
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: '#2A3F5C' },
            ticks: { color: '#8A9BB0' }
          },
          y: {
            grid: { display: false },
            ticks: {
              color: labels.map((_, i) => i === heroIdx ? '#FF6B00' : '#8A9BB0'),
              font: { weight: labels.map((_, i) => i === heroIdx ? '600' : '400') }
            }
          }
        }
      }
    });
  }

  // ---- Grouped bar chart (sessions + connections) ----
  function buildGroupedBarChart(canvasId, labels, datasets) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    return new Chart(ctx, {
      type: 'bar',
      data: { labels, datasets },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: { color: '#8A9BB0' }
          },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed.x.toLocaleString()} ${ctx.dataset.label}`
            }
          }
        },
        scales: {
          x: {
            beginAtZero: true,
            grid: { color: '#2A3F5C' },
            ticks: { color: '#8A9BB0' }
          },
          y: {
            grid: { display: false },
            ticks: { color: '#8A9BB0' }
          }
        }
      }
    });
  }

  // ---- Radar chart ----
  function buildRadarChart(canvasId, vendors, scoring) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return null;

    const dims = scoring.dimensions;

    const datasets = vendors.map((v, i) => ({
      label: v.name,
      data:  dims.map(d => v.radarScores[d.toLowerCase()]),
      borderColor:     VENDOR_COLORS[i],
      backgroundColor: i === 0 ? 'rgba(255,107,0,0.15)' : 'transparent',
      borderWidth:     i === 0 ? 3 : 1.5,
      pointBackgroundColor: VENDOR_COLORS[i],
      pointBorderColor:     '#0D1B2A',
      pointRadius:          i === 0 ? 5 : 3,
      pointHoverRadius:     6,
    }));

    return new Chart(ctx, {
      type: 'radar',
      data: { labels: dims, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'bottom',
            labels: { color: '#E8EDF2', padding: 20 }
          },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.r}/100`
            }
          }
        },
        scales: {
          r: {
            min: 40,
            max: 100,
            ticks: {
              stepSize: 15,
              backdropColor: 'transparent',
              color: '#5A6E84',
              font: { size: 10 }
            },
            grid:        { color: '#2A3F5C' },
            angleLines:  { color: '#2A3F5C' },
            pointLabels: {
              color: '#E8EDF2',
              font: { size: 13, weight: '600' }
            }
          }
        }
      }
    });
  }

  // ---- Init performance charts ----
  function initPerformance(vendors) {
    if (initialized.has('performance')) return;
    initialized.add('performance');

    const names = vendors.map(v => v.name);

    instances.fwChart = buildBarChart(
      'chart-fw-throughput',
      names,
      vendors.map(v => v.performance.firewallThroughput_gbps),
      'Gbps'
    );

    instances.ipsecChart = buildBarChart(
      'chart-ipsec-throughput',
      names,
      vendors.map(v => v.performance.ipsecVpnThroughput_gbps),
      'Gbps'
    );

    instances.ipsChart = buildBarChart(
      'chart-ips-throughput',
      names,
      vendors.map(v => v.performance.ipsThroughput_gbps),
      'Gbps'
    );

    // Grouped: sessions + connections
    instances.sessionChart = buildGroupedBarChart(
      'chart-sessions',
      names,
      [
        {
          label: 'M Sessions',
          data: vendors.map(v => v.performance.maxConcurrentSessions_M),
          backgroundColor: vendors.map((_, i) => VENDOR_COLORS_DIM[i]),
          borderRadius: 4,
          borderSkipped: false,
        },
        {
          label: 'K Conn/sec',
          data: vendors.map(v => v.performance.newConnectionsPerSec_K),
          backgroundColor: vendors.map((_, i) => VENDOR_COLORS[i] + '55'),
          borderColor:     vendors.map((_, i) => VENDOR_COLORS[i]),
          borderWidth: 1,
          borderRadius: 4,
          borderSkipped: false,
        }
      ]
    );
  }

  // ---- Init summary radar ----
  function initSummary(vendors, scoring) {
    if (initialized.has('summary')) return;
    initialized.add('summary');

    instances.radarChart = buildRadarChart('chart-radar', vendors, scoring);
  }

  // ---- Public init ----
  function init(vendors, scoring) {
    setDefaults(vendors);

    // Listen for tab activations to lazy-init charts
    document.addEventListener('tabActivated', e => {
      const { tabId } = e.detail;
      if (tabId === 'performance') initPerformance(vendors);
      if (tabId === 'summary')     initSummary(vendors, scoring);
    });
  }

  return { init };
})();
