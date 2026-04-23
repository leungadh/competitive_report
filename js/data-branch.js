/**
 * data-branch.js — Branch firewall DataStore
 *
 * Source of truth: data/branch-vendors.json — keep both in sync.
 * Embedded here to avoid fetch() CORS issues on file:// protocol.
 */

const BRANCH_VENDORS_DATA = {
  "meta": {
    "lastUpdated": "2026-04",
    "disclaimer": "Performance figures from vendor datasheets and internal testing. SRX400/SRX440 figures from HPE Juniper benefit summary. Competitor figures from published datasheets. Pricing estimates approximate."
  },

  "scoring": {
    "dimensions": ["Performance", "Security", "Management", "Value"],
    "weights": {
      "performance": 0.30,
      "security":    0.35,
      "management":  0.20,
      "value":       0.15
    }
  },

  "featureLabels": {
    "ngfw":          "Next-Gen Firewall (NGFW)",
    "ips_ids":       "IPS / IDS",
    "urlFiltering":  "URL Filtering",
    "sslInspection": "SSL / TLS Inspection",
    "ztna":          "Zero-Trust (ZTNA)",
    "fiveG":         "5G / LTE Cellular",
    "poe":           "PoE+ Built-in",
    "macsec":        "MACsec (All Ports)",
    "fanless":       "Fanless Design",
    "sdWan":         "Native SD-WAN",
    "ztp":           "Zero-Touch Provisioning"
  },

  "vendors": [
    {
      "id": "srx400",
      "name": "Juniper SRX400",
      "brand": "HPE / Juniper Networks",
      "tagline": "Branch NGFW with 5G, PoE+, MACsec",
      "hero": true,
      "accentColor": "#FF6B00",

      "performance": {
        "firewallThroughput_gbps": 5.6,
        "ipsecVpnThroughput_gbps": 1.0,
        "ipsThroughput_gbps": 0.4,
        "maxConcurrentSessions_M": 2,
        "newConnectionsPerSec_K": 30,
        "notes": "SRX400 IMIX FW: 1.2 Gbps; 1518B: 5.6 Gbps; NGFW (AppSec+IPS): 400 Mbps; IPsec IMIX (AES256-GCM): 1.0 Gbps. SRX440 variant: 1.75 Gbps IMIX FW, 625 Mbps NGFW, 1.5 Gbps IPsec."
      },

      "security": {
        "ngfw":          { "supported": true,  "detail": "AppSec + IPS + SecIntel: 400 Mbps (SRX400) / 625 Mbps (SRX440); Advanced Threat (ATP): 200/300 Mbps" },
        "ips_ids":       { "supported": true,  "detail": "Inline IPS via Juniper ATP Cloud; cloud-delivered ML signatures; Secure Web Access: 400/500 Mbps" },
        "urlFiltering":  { "supported": true,  "detail": "Enhanced Web Filtering (EWF) included in Advanced Threat bundle; 95+ categories" },
        "sslInspection": { "supported": true,  "detail": "TLS 1.2 SSL throughput: 140 Mbps (SRX400) / 200 Mbps (SRX440); hardware-assisted" },
        "ztna":          { "supported": true,  "detail": "Juniper Secure Connect ZTNA; policy-based access integrated with Security Director Cloud" },
        "fiveG":         { "supported": true,  "detail": "Integrated 5G modem with eSIM + physical SIM (-C SKU); Band 14 FirstNet support; single worldwide SKU" },
        "poe":           { "supported": true,  "detail": "2 PoE+ ports on all SKUs (SRX400 and SRX440); maximum 60W total PoE budget" },
        "macsec":        { "supported": true,  "detail": "MACsec (802.1AE) enabled on all 10 ports (8x 1GbE RJ45 + 2x 1GbE SFP); Layer 2 encryption without performance penalty" },
        "fanless":       { "supported": true,  "detail": "Fully fanless design on both SRX400 and SRX440; quieter operation, higher reliability, suitable for open-office/retail environments" },
        "sdWan":         { "supported": true,  "detail": "Session Smart Routing SD-WAN; unified policy with security under Security Director Cloud or Mist AI" },
        "ztp":           { "supported": true,  "detail": "QR-code-based ZTP via Juniper Mist; ~2 min boot time (vs 10–13 min on legacy SRX); accelerated provisioning" }
      },

      "management": {
        "platform":      "Juniper Mist AI + Security Director Cloud",
        "restApi":       { "supported": true,  "detail": "Full REST API + Ansible/Terraform; PyEZ Python library; Mist AI cloud APIs" },
        "sdWan":         { "supported": true,  "detail": "Session Smart Routing native SD-WAN; unified with security policy in single management plane" },
        "ztp":           { "supported": true,  "detail": "QR-code ZTP via Mist Cloud; out-of-box provisioning without pre-staging; ~2 min boot" },
        "licensing":     "Junos Evolved (EVO) OS included; security services via optional subscription bundles; Mist AI management available",
        "cloudManaged":  true
      },

      "pricing": {
        "listPriceRange":    "$1,500 – $3,500",
        "subscriptionModel": "Optional security service bundles (AppSec, ATP Cloud, SecIntel)",
        "subscriptionCost":  "~$500 – $1,500 / yr",
        "supportTiers":      ["Next-Business-Day (NBD)", "Same-Day 4hr", "24x7 JTAC"],
        "tcoNotes":          "Integrated 5G, PoE+, and MACsec eliminate need for separate cellular routers, PoE switches, or MACsec devices — significant BoM savings at branch scale."
      },

      "radarScores": {
        "performance": 82,
        "security":    90,
        "management":  88,
        "value":       92
      }
    },

    {
      "id": "cisco1140",
      "name": "Cisco Firepower 1140",
      "brand": "Cisco Systems",
      "tagline": "Branch NGFW — Firepower 1100 Series",
      "hero": false,
      "accentColor": "#049FD9",

      "performance": {
        "firewallThroughput_gbps": 2.2,
        "ipsecVpnThroughput_gbps": 1.2,
        "ipsThroughput_gbps": 1.0,
        "maxConcurrentSessions_M": 1.5,
        "newConnectionsPerSec_K": 20,
        "notes": "FPR1140 with Firepower Threat Defense (FTD); FW throughput degrades significantly under full UTM inspection"
      },

      "security": {
        "ngfw":          { "supported": true,  "detail": "Snort 3 NGFW via FTD; requires AVC license; ~1.0 Gbps NGFW throughput" },
        "ips_ids":       { "supported": true,  "detail": "Snort 3 IPS powered by Cisco Talos; requires separate IPS subscription" },
        "urlFiltering":  { "supported": true,  "detail": "Talos URL reputation; requires separate URL Filtering license" },
        "sslInspection": { "supported": true,  "detail": "TLS inspection available; no dedicated SSL ASIC; performance-limited at high load" },
        "ztna":          { "supported": true,  "detail": "Cisco Secure Access / Duo ZTNA; separate product and license — not embedded in FPR1140" },
        "fiveG":         { "supported": false, "detail": "No integrated 5G/LTE; requires external Cisco Cellular Gateway (separate device + cost)" },
        "poe":           { "supported": false, "detail": "No PoE on FPR1140; requires separate PoE switch for branch edge devices" },
        "macsec":        { "supported": false, "detail": "MACsec not supported on FPR1140 series; requires separate MACsec-capable switch" },
        "fanless":       { "supported": false, "detail": "Fan-cooled; not suitable for quiet or open-office branch environments" },
        "sdWan":         { "supported": false, "detail": "No native SD-WAN; requires separate Cisco Catalyst SD-WAN (Viptela) stack and licensing" },
        "ztp":           { "supported": true,  "detail": "CDO-based ZTP; requires cloud pre-staging before deployment" }
      },

      "management": {
        "platform":      "Cisco Firepower Management Center (FMC) or Cisco Defense Orchestrator (CDO)",
        "restApi":       { "supported": true,  "detail": "FMC REST API; limited scope; Terraform provider available but not comprehensive" },
        "sdWan":         { "supported": false, "detail": "SD-WAN requires separate Cisco Catalyst SD-WAN stack; different management plane" },
        "ztp":           { "supported": true,  "detail": "CDO-based ZTP; requires pre-staging in cloud console before deployment" },
        "licensing":     "Smart Licensing; all threat features (IPS, URL, Malware, AVC) require separate annual subscriptions; FMC is additional cost",
        "cloudManaged":  false
      },

      "pricing": {
        "listPriceRange":    "$2,500 – $5,000",
        "subscriptionModel": "Per-device annual threat license bundles",
        "subscriptionCost":  "~$800 – $2,000 / yr",
        "supportTiers":      ["SMARTnet 8x5xNBD", "SMARTnet 24x7x4hr"],
        "tcoNotes":          "Requires FMC ($15K–$30K additional) for centralized management. No integrated 5G, PoE, or MACsec — separate devices needed for parity, significantly increasing branch BoM."
      },

      "radarScores": {
        "performance": 72,
        "security":    80,
        "management":  65,
        "value":       62
      }
    },

    {
      "id": "fortigate100f",
      "name": "FortiGate 100F",
      "brand": "Fortinet",
      "tagline": "Branch NGFW — FortiGate 100F Series",
      "hero": false,
      "accentColor": "#EE3124",

      "performance": {
        "firewallThroughput_gbps": 20,
        "ipsecVpnThroughput_gbps": 11.5,
        "ipsThroughput_gbps": 1.6,
        "maxConcurrentSessions_M": 1.5,
        "newConnectionsPerSec_K": 56,
        "notes": "ASIC-accelerated FW throughput (20 Gbps) not representative of real-world UTM performance; IPS (1.6 Gbps) and NGFW (~1 Gbps) are the operative figures"
      },

      "security": {
        "ngfw":          { "supported": true,  "detail": "NGFW throughput ~1 Gbps under AppControl + IPS; requires FortiGuard bundle subscription" },
        "ips_ids":       { "supported": true,  "detail": "FortiGuard IPS (1.6 Gbps); requires FortiGuard IPS subscription for signature updates" },
        "urlFiltering":  { "supported": true,  "detail": "FortiGuard Web Filter 75+ categories; requires FortiGuard Web Filtering subscription" },
        "sslInspection": { "supported": true,  "detail": "SSL deep inspection with NP7 ASIC offloading; best SSL performance in class at this tier" },
        "ztna":          { "supported": true,  "detail": "FortiZTNA proxy-based; requires FortiClient agent; integrated into FortiOS" },
        "fiveG":         { "supported": false, "detail": "No integrated 5G; requires separate FortiExtender cellular device + additional licensing" },
        "poe":           { "supported": true,  "detail": "Limited PoE on select 100F SKUs; not available on all models — check specific SKU" },
        "macsec":        { "supported": false, "detail": "MACsec not natively supported on FortiGate 100F; requires separate FortiSwitch" },
        "fanless":       { "supported": false, "detail": "FortiGate 100F is fan-cooled; lower-tier FortiGate 80F is fanless but with lower performance" },
        "sdWan":         { "supported": true,  "detail": "Native SD-WAN built into FortiOS; strongest native SD-WAN integration at this tier; included in base license" },
        "ztp":           { "supported": true,  "detail": "FortiZTP cloud service; streamlined factory provisioning workflow" }
      },

      "management": {
        "platform":      "FortiManager (on-prem / cloud) + FortiCloud",
        "restApi":       { "supported": true,  "detail": "FortiOS REST API; Ansible Galaxy collection; Terraform provider for FortiManager" },
        "sdWan":         { "supported": true,  "detail": "Native FortiOS SD-WAN; included in base license — no separate product needed" },
        "ztp":           { "supported": true,  "detail": "FortiZTP cloud; factory provisioning with minimal on-site effort" },
        "licensing":     "Perpetual hardware + mandatory FortiGuard subscription bundles (UTP, ENT); FortiManager is separate license",
        "cloudManaged":  true
      },

      "pricing": {
        "listPriceRange":    "$1,200 – $2,500",
        "subscriptionModel": "Annual FortiGuard bundles: UTP, Enterprise (ENT)",
        "subscriptionCost":  "~$500 – $1,200 / yr",
        "supportTiers":      ["FortiCare 8x5 NBD", "FortiCare 24x7", "FortiCare Premium"],
        "tcoNotes":          "Lowest hardware list price in class. Headline 20 Gbps ASIC FW throughput misleads — real-world NGFW is ~1 Gbps. No integrated 5G or MACsec; separate devices add significant branch BoM cost."
      },

      "radarScores": {
        "performance": 75,
        "security":    78,
        "management":  80,
        "value":       80
      }
    },

    {
      "id": "pa445",
      "name": "Palo Alto PA-445",
      "brand": "Palo Alto Networks",
      "tagline": "Branch NGFW — PA-400 Series",
      "hero": false,
      "accentColor": "#FA582D",

      "performance": {
        "firewallThroughput_gbps": 3.8,
        "ipsecVpnThroughput_gbps": 2.5,
        "ipsThroughput_gbps": 2.0,
        "maxConcurrentSessions_M": 1.5,
        "newConnectionsPerSec_K": 55,
        "notes": "PA-445 with App-ID + User-ID enabled; Threat Prevention throughput 2.0 Gbps; single-pass parallel processing"
      },

      "security": {
        "ngfw":          { "supported": true,  "detail": "Threat Prevention throughput 2.0 Gbps; App-ID + IPS inline; requires Threat Prevention subscription" },
        "ips_ids":       { "supported": true,  "detail": "Inline ML-powered IPS via Threat Prevention subscription; Unit 42-backed signatures" },
        "urlFiltering":  { "supported": true,  "detail": "Advanced URL Filtering with ML-based phishing detection; separate subscription required" },
        "sslInspection": { "supported": true,  "detail": "TLS 1.3 decryption; hardware-accelerated; strong performance relative to tier" },
        "ztna":          { "supported": true,  "detail": "Prisma Access ZTNA 2.0; cloud-delivered but separate Prisma Access license required" },
        "fiveG":         { "supported": false, "detail": "No integrated 5G/LTE; requires external cellular modem or router" },
        "poe":           { "supported": false, "detail": "No PoE on PA-445; separate PoE switch required for branch edge devices" },
        "macsec":        { "supported": false, "detail": "MACsec not supported on PA-400 series; requires separate MACsec-capable switch" },
        "fanless":       { "supported": false, "detail": "Fan-cooled; not suitable for quiet office or retail environments" },
        "sdWan":         { "supported": true,  "detail": "Prisma SD-WAN (formerly CloudGenix); separate product and license from PA-445 device" },
        "ztp":           { "supported": true,  "detail": "Strata Cloud Manager bootstrap provisioning; well-documented ZTP workflow" }
      },

      "management": {
        "platform":      "Panorama or Strata Cloud Manager",
        "restApi":       { "supported": true,  "detail": "PAN-OS REST API + comprehensive Terraform provider; best-in-class API ecosystem" },
        "sdWan":         { "supported": true,  "detail": "Prisma SD-WAN; separate product and license from PA-445 device" },
        "ztp":           { "supported": true,  "detail": "Strata Cloud Manager ZTP; Panorama bootstrap also supported" },
        "licensing":     "Perpetual hardware + mandatory per-service annual subscriptions (Threat Prevention, URL, DNS, WildFire each separate); Panorama adds cost",
        "cloudManaged":  true
      },

      "pricing": {
        "listPriceRange":    "$2,000 – $4,500",
        "subscriptionModel": "Per-device annual subscriptions per security service",
        "subscriptionCost":  "~$1,000 – $2,500 / yr",
        "supportTiers":      ["Premium 24x7", "Platinum (dedicated TAM)"],
        "tcoNotes":          "Highest per-device subscription TCO in class — each security service priced separately. No integrated 5G, PoE, or MACsec; additional devices required for full branch capability."
      },

      "radarScores": {
        "performance": 78,
        "security":    85,
        "management":  84,
        "value":       60
      }
    }
  ],

  "winThemes": [
    {
      "icon": "📡",
      "title": "Integrated 5G + eSIM — No External Modem",
      "detail": "SRX400 includes a built-in 5G modem with eSIM and a single worldwide SKU. Competitors require a separate cellular gateway device, adding cost, complexity, and another management plane."
    },
    {
      "icon": "🔌",
      "title": "PoE+ on Every SKU — No Separate Switch Needed",
      "detail": "Both SRX400 and SRX440 include 2 PoE+ ports (60W) on all models, powering IP phones, cameras, and APs at the branch edge without a dedicated PoE switch."
    },
    {
      "icon": "🔐",
      "title": "MACsec on All 10 Ports — Layer 2 Encryption Standard",
      "detail": "All ports are MACsec-capable out of the box. No competitor in this tier offers native MACsec on every port — typically requires a separate MACsec switch at additional cost."
    },
    {
      "icon": "⚡",
      "title": "2-Minute Boot Time — 5x Faster Than Legacy",
      "detail": "Junos Evolved on ARM delivers ~2 minute boot time vs. 10–13 minutes on legacy SRX. Combined with QR-code ZTP via Mist AI, branch bring-up time is dramatically reduced."
    },
    {
      "icon": "🤫",
      "title": "Fanless — Quiet, Reliable, Deployment-Flexible",
      "detail": "The fanless design eliminates moving parts, reducing failure rates and enabling deployment in open offices, retail floors, and noise-sensitive environments where competitors cannot go."
    }
  ]
};

window.DataStore = {
  vendors:       BRANCH_VENDORS_DATA.vendors,
  scoring:       BRANCH_VENDORS_DATA.scoring,
  winThemes:     BRANCH_VENDORS_DATA.winThemes,
  featureLabels: BRANCH_VENDORS_DATA.featureLabels,
  meta:          BRANCH_VENDORS_DATA.meta
};
