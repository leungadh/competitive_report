/**
 * data.js — DataStore module
 *
 * Source of truth: data/vendors.json — keep both in sync.
 *
 * Data is embedded here as a JS constant to avoid fetch() CORS issues
 * when opening index.html directly via file:// protocol.
 *
 * If serving via HTTP (e.g. python3 -m http.server 8080), the data
 * could alternatively be loaded via fetch('data/vendors.json').
 */

const VENDORS_DATA = {
  "meta": {
    "lastUpdated": "2026-04",
    "disclaimer": "Performance figures sourced from vendor datasheets. Pricing estimates based on public list price ranges and reseller data. All figures approximate and subject to change."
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

  "vendors": [
    {
      "id": "srx4700",
      "name": "Juniper SRX4700",
      "brand": "HPE / Juniper Networks",
      "tagline": "Terabit-Scale Midrange NGFW",
      "hero": true,
      "accentColor": "#FF6B00",

      "performance": {
        "firewallThroughput_gbps": 1920,
        "ipsecVpnThroughput_gbps": 100,
        "ipsThroughput_gbps": 100,
        "maxConcurrentSessions_M": 130,
        "newConnectionsPerSec_K": 750,
        "notes": "Aggregate firewall throughput (IMIX); 2x100GbE QSFP28 + 6x40GbE + 16x10GbE interfaces"
      },

      "security": {
        "ips_ids":            { "supported": true,  "detail": "Juniper Advanced Threat Prevention (ATP) Cloud — inline IPS with cloud-delivered ML signatures" },
        "urlFiltering":       { "supported": true,  "detail": "Integrated URL category database with 95+ categories; no extra license required for base filtering" },
        "sslInspection":      { "supported": true,  "detail": "TLS 1.3 forward-proxy and inbound inspection; hardware-accelerated on SRX4700 SPCs" },
        "threatIntelligence": { "supported": true,  "detail": "Juniper ATP Cloud + SecIntel threat feeds; integrates with 3rd-party TI via open APIs" },
        "ztna":               { "supported": true,  "detail": "Juniper Secure Connect + Security Director Cloud; policy-based ZTNA integrated into NGFW policy" },
        "appControl":         { "supported": true,  "detail": "AppID engine with 4,000+ application signatures; integrated into security policy without separate license" },
        "sandboxing":         { "supported": true,  "detail": "Juniper ATP Cloud sandbox (cloud-delivered); malware detonation with behavioral analysis" }
      },

      "management": {
        "platform":       "Juniper Security Director Cloud",
        "restApi":        { "supported": true,  "detail": "Full REST API + Ansible/Terraform providers; PyEZ Python library for automation" },
        "sdWan":          { "supported": true,  "detail": "Native Session Smart Routing integration; unified SD-WAN + security policy under Security Director Cloud" },
        "ztp":            { "supported": true,  "detail": "Zero-Touch Provisioning via Juniper Mist Cloud; plug-and-play onboarding with AI-driven ops" },
        "licensing":      "Perpetual hardware + optional software subscription tiers (Advanced Security, ATP Cloud); no mandatory subscription to use base NGFW",
        "cloudManaged":   true
      },

      "pricing": {
        "listPriceRange":    "$45,000 – $65,000",
        "subscriptionModel": "Optional annual bundles: Advanced Security, ATP Cloud",
        "subscriptionCost":  "~$8,000 – $14,000 / yr",
        "supportTiers":      ["Next-Business-Day (NBD)", "Same-Day 4hr Parts Replacement", "24x7 JTAC Access"],
        "tcoNotes":          "Base NGFW functionality available without subscription. Cloud management (Security Director Cloud) included at no extra charge. Best performance-per-dollar in class."
      },

      "radarScores": {
        "performance": 95,
        "security":    88,
        "management":  85,
        "value":       90
      }
    },

    {
      "id": "cisco4100",
      "name": "Cisco Firepower 4100",
      "brand": "Cisco Systems",
      "tagline": "Threat-Focused NGFW (4110 / 4120 / 4140)",
      "hero": false,
      "accentColor": "#049FD9",

      "performance": {
        "firewallThroughput_gbps": 60,
        "ipsecVpnThroughput_gbps": 36,
        "ipsThroughput_gbps": 40,
        "maxConcurrentSessions_M": 55,
        "newConnectionsPerSec_K": 600,
        "notes": "FPR4140 (top of 4100 series) with Firepower Threat Defense (FTD); throughput degrades significantly under full UTM inspection"
      },

      "security": {
        "ips_ids":            { "supported": true,  "detail": "Snort 3 IPS engine powered by Cisco Talos — one of the industry's largest threat intelligence teams" },
        "urlFiltering":       { "supported": true,  "detail": "Cisco Talos URL reputation filtering; requires separate URL Filtering license subscription" },
        "sslInspection":      { "supported": true,  "detail": "TLS 1.3 inspection available; performance-limited under high SSL load; no dedicated SSL ASIC" },
        "threatIntelligence": { "supported": true,  "detail": "Cisco Talos — industry-leading threat intelligence with 250+ researchers; automatic signature updates" },
        "ztna":               { "supported": true,  "detail": "Cisco Secure Access / Duo ZTNA — separate product and license; not natively integrated into FTD policy" },
        "appControl":         { "supported": true,  "detail": "NGFW application visibility and control; requires AVC license; 4,000+ application definitions" },
        "sandboxing":         { "supported": true,  "detail": "Cisco Secure Malware Analytics (Threat Grid) — separate cloud service; requires Malware license add-on" }
      },

      "management": {
        "platform":       "Cisco Firepower Management Center (FMC) or Cisco Defense Orchestrator",
        "restApi":        { "supported": true,  "detail": "FMC REST API available but limited scope; Terraform provider exists but not comprehensive" },
        "sdWan":          { "supported": false, "detail": "No native SD-WAN; requires separate Cisco Catalyst SD-WAN (formerly Viptela) stack and licensing" },
        "ztp":            { "supported": true,  "detail": "Cisco ZTP via FXOS; functional but requires FMC pre-staging; less streamlined than competitors" },
        "licensing":      "Smart Licensing with mandatory subscription for all threat features (IPS, URL, Malware, AVC); FMC server is an additional cost",
        "cloudManaged":   false
      },

      "pricing": {
        "listPriceRange":    "$50,000 – $100,000",
        "subscriptionModel": "Cisco Enterprise Agreement or per-device annual threat licenses",
        "subscriptionCost":  "~$12,000 – $20,000 / yr",
        "supportTiers":      ["Cisco SMARTnet 8x5xNBD", "SMARTnet 24x7x4hr", "High-Touch Operations Management"],
        "tcoNotes":          "High software licensing complexity; FMC appliance or VM adds $15K–$30K to deployment cost. Highest TCO in class when all licenses included."
      },

      "radarScores": {
        "performance": 78,
        "security":    85,
        "management":  70,
        "value":       65
      }
    },

    {
      "id": "fortigate600f",
      "name": "FortiGate 600F",
      "brand": "Fortinet",
      "tagline": "NP7 ASIC-Accelerated Security Platform",
      "hero": false,
      "accentColor": "#EE3124",

      "performance": {
        "firewallThroughput_gbps": 239,
        "ipsecVpnThroughput_gbps": 55,
        "ipsThroughput_gbps": 17,
        "maxConcurrentSessions_M": 15,
        "newConnectionsPerSec_K": 690,
        "notes": "ASIC-accelerated firewall throughput; IPS and session figures drop significantly under full UTM/NGFW inspection load"
      },

      "security": {
        "ips_ids":            { "supported": true,  "detail": "FortiGuard IPS with FortiOS inline engine; requires FortiGuard IPS subscription for signature updates" },
        "urlFiltering":       { "supported": true,  "detail": "FortiGuard Web Filter with 75+ categories; requires FortiGuard Web Filtering subscription" },
        "sslInspection":      { "supported": true,  "detail": "SSL/TLS deep inspection with NP7 ASIC offloading; performance advantage on encrypted traffic" },
        "threatIntelligence": { "supported": true,  "detail": "FortiGuard Labs threat feeds; integrated across FortiGate and broader Fortinet Security Fabric" },
        "ztna":               { "supported": true,  "detail": "FortiZTNA — proxy-based; requires FortiClient endpoint agent; integrated into FortiOS policy framework" },
        "appControl":         { "supported": true,  "detail": "Application Control with 5,000+ signatures; included in UTM/NGFW bundles; strong IoT and OT coverage" },
        "sandboxing":         { "supported": true,  "detail": "FortiSandbox available as cloud service or on-prem appliance; requires separate FortiSandbox subscription" }
      },

      "management": {
        "platform":       "FortiManager (on-prem appliance / VM) + FortiCloud",
        "restApi":        { "supported": true,  "detail": "FortiOS REST API; Ansible Galaxy collection available; Terraform provider for FortiManager" },
        "sdWan":          { "supported": true,  "detail": "Native SD-WAN built into FortiOS; included in base license — strongest native SD-WAN integration in class" },
        "ztp":            { "supported": true,  "detail": "Zero-Touch Provisioning via FortiZTP cloud service; streamlined factory provisioning workflow" },
        "licensing":      "Perpetual hardware + mandatory FortiGuard subscription bundles (UTP, ENT, ZTNA) for security features; FortiManager is separate cost",
        "cloudManaged":   true
      },

      "pricing": {
        "listPriceRange":    "$25,000 – $35,000",
        "subscriptionModel": "Annual FortiGuard bundles: UTP, Enterprise (ENT), ZTNA add-on",
        "subscriptionCost":  "~$8,000 – $12,000 / yr",
        "supportTiers":      ["FortiCare 8x5 NBD", "FortiCare 24x7", "FortiCare Premium"],
        "tcoNotes":          "Lowest hardware entry price in class. Caution: headline ASIC throughput figures are not representative of real-world UTM performance (17 Gbps IPS vs 239 Gbps FW). FortiManager license adds cost."
      },

      "radarScores": {
        "performance": 72,
        "security":    82,
        "management":  80,
        "value":       82
      }
    },

    {
      "id": "pa3400",
      "name": "Palo Alto PA-3400",
      "brand": "Palo Alto Networks",
      "tagline": "ML-Powered NGFW (PA-3410 / 3420 / 3440 / 3460)",
      "hero": false,
      "accentColor": "#FA582D",

      "performance": {
        "firewallThroughput_gbps": 25.5,
        "ipsecVpnThroughput_gbps": 12,
        "ipsThroughput_gbps": 15,
        "maxConcurrentSessions_M": 8,
        "newConnectionsPerSec_K": 370,
        "notes": "PA-3460 (top of PA-3400 series) with App-ID + User-ID enabled; single-pass parallel processing architecture"
      },

      "security": {
        "ips_ids":            { "supported": true,  "detail": "Threat Prevention subscription with inline ML-powered IPS; requires Threat Prevention license" },
        "urlFiltering":       { "supported": true,  "detail": "Advanced URL Filtering with ML-based phishing detection; separate Advanced URL Filtering subscription required" },
        "sslInspection":      { "supported": true,  "detail": "TLS 1.3 decryption with hardware acceleration on SP5 chip; strong performance relative to throughput tier" },
        "threatIntelligence": { "supported": true,  "detail": "Unit 42 threat intelligence + AutoFocus; industry-leading IoC quality; integrated via WildFire and Threat Prevention" },
        "ztna":               { "supported": true,  "detail": "Prisma Access ZTNA 2.0 — cloud-delivered; separate Prisma Access license required; not natively embedded in PA-3400" },
        "appControl":         { "supported": true,  "detail": "App-ID engine — industry benchmark for application identification; 3,000+ apps; included in base PAN-OS" },
        "sandboxing":         { "supported": true,  "detail": "WildFire cloud sandbox — industry reference; requires WildFire subscription; real-time threat sharing across customer base" }
      },

      "management": {
        "platform":       "Panorama (on-prem VM / appliance) or Strata Cloud Manager",
        "restApi":        { "supported": true,  "detail": "PAN-OS REST API + comprehensive Terraform provider; best-in-class API coverage and ecosystem" },
        "sdWan":          { "supported": true,  "detail": "Prisma SD-WAN (formerly CloudGenix) — separate product and license; not natively embedded in PA-3400 OS" },
        "ztp":            { "supported": true,  "detail": "Panorama ZTP and Strata Cloud Manager bootstrap provisioning; well-documented workflow" },
        "licensing":      "Perpetual hardware + mandatory per-service annual subscriptions (Threat Prevention, URL, DNS, WildFire, AV each separate); highest subscription complexity in class",
        "cloudManaged":   true
      },

      "pricing": {
        "listPriceRange":    "$30,000 – $70,000",
        "subscriptionModel": "Per-device annual subscriptions per security service (each priced separately)",
        "subscriptionCost":  "~$10,000 – $22,000 / yr",
        "supportTiers":      ["Premium 24x7", "Platinum (dedicated TAM)"],
        "tcoNotes":          "Highest 3-year subscription TCO in class. Panorama management license adds $6K–$15K. Each security service (DNS, AV, TP, URL, WildFire) priced separately — full stack requires 5+ subscriptions."
      },

      "radarScores": {
        "performance": 65,
        "security":    90,
        "management":  88,
        "value":       58
      }
    }
  ],

  "winThemes": [
    {
      "icon": "⚡",
      "title": "Terabit-Class Throughput at Midrange Price",
      "detail": "SRX4700 delivers 1.92 Tbps aggregate firewall throughput — 8x more than Cisco FPR4140, 75x more than PA-3460 — without stepping up to chassis platforms or paying chassis prices."
    },
    {
      "icon": "🔒",
      "title": "Highest IPsec VPN Scale in Class",
      "detail": "100 Gbps IPsec throughput enables high-speed data center interconnect and multi-cloud encryption that competitors address only with larger, more expensive platforms."
    },
    {
      "icon": "📊",
      "title": "Session Capacity Leadership",
      "detail": "130M concurrent sessions vs. 55M (Cisco), 15M (Fortinet), 8M (Palo Alto) — critical for east-west microsegmentation and hyperscale environments."
    },
    {
      "icon": "☁️",
      "title": "Cloud Management Included — No Extra Charge",
      "detail": "Juniper Security Director Cloud is included at no additional cost. Palo Alto Panorama adds $6K–$15K; Cisco FMC adds $15K–$30K to deployment TCO."
    },
    {
      "icon": "🌐",
      "title": "Native SD-WAN + Security — One Platform",
      "detail": "Session Smart Routing integration delivers unified SD-WAN and security policy under a single management plane. Cisco requires a separate Viptela stack; Palo Alto requires separate Prisma SD-WAN licensing."
    }
  ]
};

// Expose as global DataStore and dispatch ready event
window.DataStore = {
  vendors:    VENDORS_DATA.vendors,
  scoring:    VENDORS_DATA.scoring,
  winThemes:  VENDORS_DATA.winThemes,
  meta:       VENDORS_DATA.meta
};

document.dispatchEvent(new CustomEvent('dataReady'));
