/**
 * RC ASVIN FF STORE — Showcase Profile Dataset & Media Renderer
 * Displays all 10 showcase accounts (₹3,000 to ₹1,00,000) with uploaded showcase images.
 * Note: Showcase / Demo UI only — no real account transfer, credential/OTP collection, or live payment processing.
 */
(function () {
  const CATEGORIES = [
    "All",
    "Budget",
    "Criminal & Bundles",
    "Evo Max",
    "Grandmaster",
    "Old OG"
  ];

  const INITIAL_LISTINGS = [
    {
      id: "ff-3000",
      code: "#FF-3K",
      title: "RC ASVIN Collab Starter Vault",
      category: "Budget",
      rank: "CS Heroic ★92",
      level: 63,
      evos: 4,
      bundles: 185,
      likes: "5,139",
      price: 3000,
      status: "Available",
      theme: "crimson",
      image: "assets/accounts/acc-3000.jpg",
      ffDetails: {
        demoUid: "8608468389 (Demo Tag)",
        demoIgn: "RC ASVIN",
        server: "India • English",
        csRank: "Clash Squad ★92 S39 • Rifler 13",
        passes: "Heroic Emblem 17 • 5th Anni",
        kdStats: "852K Gold • 114+ Diamonds",
        glooAndEmotes: "4x Evo Showcase Guns • Collab Vault",
        evoGunsList: [
          "Draco AK / Blue Flame",
          "M1887 Evo Red",
          "Green Evo Rifle",
          "Evo Lv.4 Multi-Skin"
        ],
        rareBundlesList: [
          "Minato Naruto Collab",
          "Kakashi Hatake Collab",
          "Jujutsu Kaisen Set",
          "Green Criminal",
          "Pushpa Fire Bundle"
        ]
      },
      highlights: [
        "Lv.63 • 5,139 Likes",
        "Naruto & Jujutsu Collabs",
        "Green Criminal + Pushpa",
        "CS ★92 Heroic Emblem"
      ],
      description:
        "₹3,000 showcase tier featuring Lv.63 stats, Clash Squad ★92 S39 rank, Naruto & Jujutsu Kaisen collab bundles, Green Criminal, and 4 featured Evo guns."
    },
    {
      id: "ff-5000",
      code: "#FF-5K",
      title: "Clown & 257 Guns Arsenal Vault",
      category: "Criminal & Bundles",
      rank: "BR 6588 S52",
      level: 58,
      evos: 6,
      bundles: 210,
      likes: "2,410",
      price: 5000,
      status: "Available",
      theme: "purple",
      image: "assets/accounts/acc-5000.jpg",
      ffDetails: {
        demoUid: "8987105342 (Demo Tag)",
        demoIgn: "RC ASVIN",
        server: "India • English",
        csRank: "BR 6588 S52 • Rusher 12",
        passes: "Heroic Emblem 11 • Prime Vault",
        kdStats: "257 Weapon Skins (17 Artifact, 43 Mythic)",
        glooAndEmotes: "89 Epic • 103 Rare Guns",
        evoGunsList: [
          "Draco AK Lv.4",
          "M1014 Evo Lv.3",
          "MP40 Evo Lv.6",
          "Scar / UMP / Groza Evo Lv.2–Lv.4"
        ],
        rareBundlesList: [
          "Blue Criminal",
          "Clown & Joker Masks",
          "Squid Game 456 Set",
          "Naruto Tops",
          "Angelic & Jazz Pants"
        ]
      },
      highlights: [
        "257 Total Weapon Skins",
        "17 Artifact • 43 Mythic",
        "Blue Criminal + Squid 456",
        "Evo Lv.6 + Angelic Pants"
      ],
      description:
        "₹5,000 showcase tier packed with 257 weapon skins (17 Artifact & 43 Mythic), Blue Criminal, Clown masks, Squid Game outfit, and multiple Evo skins."
    },
    {
      id: "ff-8000",
      code: "#FF-8K",
      title: "6-Year Veteran 3x Evo Max Vault",
      category: "Evo Max",
      rank: "BR 7249 S52",
      level: 70,
      evos: 8,
      bundles: 265,
      likes: "16,457",
      price: 8000,
      status: "Hot",
      theme: "crimson",
      image: "assets/accounts/acc-8000.jpg",
      ffDetails: {
        demoUid: "1371344554 (Demo Tag)",
        demoIgn: "DEDBULL00",
        server: "India • Dark Fighter",
        csRank: "BR 7249 S52 • Rusher 15",
        passes: "6 Years Old Badges • Emblem 17",
        kdStats: "16,457 Likes • Lv.70 Veteran",
        glooAndEmotes: "3x Evo Lv.7 Max + 5x Evo Lv.4",
        evoGunsList: [
          "Green Evo Lv.7 Max",
          "Purple Evo Lv.7 Max",
          "Crimson Evo Lv.7 Max",
          "Draco AK & Woodpecker Lv.4"
        ],
        rareBundlesList: [
          "Red Clown Joker Mask",
          "Tiger Fur Jacket Set",
          "Golden Mythic Hoodie",
          "Ninja Scarf Combo"
        ]
      },
      highlights: [
        "Lv.70 • 16,457 Likes",
        "3x Evo Guns Lv.7 Max",
        "6 Years Old Veteran",
        "BR 7249 Heroic S52"
      ],
      description:
        "₹8,000 showcase tier featuring 6-Year veteran tags, 3 maxed Lv.7 Evo weapons plus 5 Lv.4 Evo skins, Lv.70 profile, and 16.4K+ likes."
    },
    {
      id: "ff-10000",
      code: "#FF-10K",
      title: "8-Year OG Blue Criminal & Evo Max",
      category: "Old OG",
      rank: "CS ★3 S39",
      level: 74,
      evos: 7,
      bundles: 310,
      likes: "23,145",
      price: 10000,
      status: "Available",
      theme: "cyber",
      image: "assets/accounts/acc-10000.jpg",
      ffDetails: {
        demoUid: "248196579 (Demo Tag)",
        demoIgn: "RC ASVIN",
        server: "MENA / Global Showcase",
        csRank: "CS ★3 S39 • Rusher 6",
        passes: "8 Years Old Badges • Emblem 23",
        kdStats: "23,145 Likes • Lv.74 OG",
        glooAndEmotes: "Blue Criminal + Golden Set",
        evoGunsList: [
          "Blue Dragon Evo Lv.7 Max",
          "M1887 Evo Red",
          "Blue Flame Shotgun",
          "Cyber Scar Aqua"
        ],
        rareBundlesList: [
          "Blue Criminal OG",
          "Black Turtleneck",
          "Clown Mask Duo",
          "Angelic Red & Green Pants"
        ]
      },
      highlights: [
        "8 Years Old OG Account",
        "Lv.74 • 23,145 Likes",
        "Blue Criminal + Angelic",
        "Heroic Emblem 23"
      ],
      description:
        "₹10,000 8-Year Old OG showcase account featuring Lv.74 stats, 23,145 likes, Blue Criminal, Black Turtleneck, Angelic pants, and Lv.7 Max Evo."
    },
    {
      id: "ff-15000",
      code: "#FF-15K",
      title: "Yellow Criminal & Jujutsu Prime Vault",
      category: "Criminal & Bundles",
      rank: "CS ★70 S37",
      level: 70,
      evos: 7,
      bundles: 345,
      likes: "13,032",
      price: 15000,
      status: "Hot",
      theme: "purple",
      image: "assets/accounts/acc-15000.jpg",
      ffDetails: {
        demoUid: "9164469734 (Demo Tag)",
        demoIgn: "Prime-DURA!!",
        server: "CRIMINALS Guild • English",
        csRank: "CS ★70 S37 • Rifler 15",
        passes: "Heroic Emblem 20 • Prime",
        kdStats: "13,032 Likes • Lv.70",
        glooAndEmotes: "Puma & Jujutsu Collab Sets",
        evoGunsList: [
          "Golden Fist / Flame Punch",
          "Blue Cyber Shotgun",
          "Crimson Aura Bundle",
          "7x Showcase Evo Tiers"
        ],
        rareBundlesList: [
          "Yellow Criminal OG",
          "Jujutsu Kaisen Sukuna",
          "Puma Tracksuit Sets",
          "Clown Masks & Angelic Pants"
        ]
      },
      highlights: [
        "Yellow Criminal OG",
        "Sukuna & Puma Collabs",
        "CS ★70 Heroic S37",
        "13,032 Profile Likes"
      ],
      description:
        "₹15,000 Criminal-guild showcase featuring Yellow Criminal, Jujutsu Kaisen Sukuna top, Puma collab pants, CS ★70 rank, and 13K+ likes."
    },
    {
      id: "ff-20000",
      code: "#FF-20K",
      title: "NTS SHANKZ 54K Likes & Evo Lv.7 Vault",
      category: "Grandmaster",
      rank: "BR 7975 S52",
      level: 83,
      evos: 10,
      bundles: 440,
      likes: "54,696",
      price: 20000,
      status: "Featured",
      theme: "crimson",
      image: "assets/accounts/acc-20000.jpg",
      ffDetails: {
        demoUid: "766859607 (Demo Tag)",
        demoIgn: "NTS SHANKZ !",
        server: "India • Dark Fighter",
        csRank: "BR 7975 S52 • Heroic 31",
        passes: "7 Years Old • Headshot Artist • Conqueror",
        kdStats: "54,696 Likes • Lv.83 High-Tier",
        glooAndEmotes: "McLaren, Cobra, Trap & OPM Emotes",
        evoGunsList: [
          "Blue Dragon Evo Lv.7 Max",
          "Red M1014/Scar Evo Lv.7 Max",
          "Green Evo Lv.6",
          "Cobra/AK/UMP Lv.4–Lv.7"
        ],
        rareBundlesList: [
          "One Punch Man Pajama",
          "Blue Criminal",
          "Zombie Samurai & Red Oni",
          "Bunny & Money Heist Sets"
        ]
      },
      highlights: [
        "Lv.83 • 54,696 Likes",
        "7 Years Old + Conqueror",
        "One Punch Man + Samurai",
        "Cobra & McLaren Emotes"
      ],
      description:
        "₹20,000 high-level Lv.83 showcase profile with 54,696 likes, 7-Year & Headshot Artist titles, One Punch Man, Blue Criminal, Zombie Samurai, and Lv.7 Evo skins."
    },
    {
      id: "ff-30000",
      code: "#FF-30K",
      title: "Prime Level 8 • 613K Points Vault",
      category: "Grandmaster",
      rank: "CS ★122 S39",
      level: 74,
      evos: 9,
      bundles: 490,
      likes: "26,123",
      price: 30000,
      status: "Featured",
      theme: "purple",
      image: "assets/accounts/acc-30000.jpg",
      ffDetails: {
        demoUid: "PRIME-8-613617",
        demoIgn: "PRIME-8 SNIPER",
        server: "India • English",
        csRank: "CS ★122 S39 • Sniper 10",
        passes: "Prime Level 8 (613,617 Points) • Emblem 26",
        kdStats: "26,123 Likes • Lv.74 Prime 8",
        glooAndEmotes: "Golden Arm & Sniper Main Loadout",
        evoGunsList: [
          "Prime 8 Full Evo Arsenal",
          "Crimson Shotgun Evo",
          "Green Toxic Evo",
          "9x Showcase Evo Guns"
        ],
        rareBundlesList: [
          "Naruto Orange Hokage Top",
          "Black Turtleneck + Mask",
          "Golden Fist Arm Set",
          "Angelic Red & Green Pants"
        ]
      },
      highlights: [
        "Prime Level 8 (613K Pts)",
        "CS ★122 S39 Sniper",
        "26,123 Profile Likes",
        "Naruto + Angelic Vault"
      ],
      description:
        "₹30,000 Prime Level 8 showcase account boasting 613,617 Prime Points, Clash Squad ★122 stars, Sniper 10 badge, Black Turtleneck, and rare Angelic pants."
    },
    {
      id: "ff-50000",
      code: "#FF-50K",
      title: "Prime 8 • 854 Weapon Skins Max Vault",
      category: "Evo Max",
      rank: "BR 3787 S54",
      level: 80,
      evos: 14,
      bundles: 580,
      likes: "49,809",
      price: 50000,
      status: "Hot",
      theme: "crimson",
      image: "assets/accounts/acc-50000.jpg",
      ffDetails: {
        demoUid: "PRIME-8-854GUNS",
        demoIgn: "APEX-854-VAULT",
        server: "India • English",
        csRank: "BR 3787 S54 • Emblem 30",
        passes: "Prime Level 8 • Rifler 3",
        kdStats: "854 Weapon Skins • 49,809 Likes",
        glooAndEmotes: "15 Artifact • 156 Mythic • 271 Epic",
        evoGunsList: [
          "10+ Evo Guns Lv.7 Max",
          "Draco AK Lv.7 Max",
          "Blue Flame & Crimson Evo Lv.7",
          "M1887 / MP40 / Scar / UMP Lv.7"
        ],
        rareBundlesList: [
          "Pink & Blue Cyber Sets",
          "Golden Arm Shirtless Set",
          "Bandana & Rare Hairstyles",
          "580+ Vault Outfits"
        ]
      },
      highlights: [
        "854 Weapon Skins (156 Mythic)",
        "10+ Evo Guns Lv.7 Max",
        "Lv.80 • 49,809 Likes",
        "Prime Level 8 Account"
      ],
      description:
        "₹50,000 collector showcase featuring Prime Level 8, Lv.80 stats, 49,809 likes, and an extraordinary 854 weapon skins including 15 Artifact and 156 Mythic."
    },
    {
      id: "ff-80000",
      code: "#FF-80K",
      title: "Lv.87 • 92K Likes & 846 Skins Prime 8",
      category: "Evo Max",
      rank: "BR 9914 S53",
      level: 87,
      evos: 15,
      bundles: 650,
      likes: "92,227",
      price: 80000,
      status: "Featured",
      theme: "cyber",
      image: "assets/accounts/acc-80000.jpg",
      ffDetails: {
        demoUid: "PRIME-8-92227",
        demoIgn: "LEGEND-87-PRO",
        server: "India • English",
        csRank: "BR 9914 S53 • Rusher 12",
        passes: "Prime Level 8 • Emblem 33",
        kdStats: "92,227 Likes • Lv.87 • 846 Guns",
        glooAndEmotes: "15 Artifact • 154 Mythic • 263 Epic",
        evoGunsList: [
          "Blue Dragon & Red Evo Lv.7 Max",
          "UMP / MP40 / Scar / M1887 Lv.7 Max",
          "M1014 Scorpio & Cobra Lv.7",
          "15x Evo Showcase Arsenal"
        ],
        rareBundlesList: [
          "White & Black Turtlenecks",
          "Red Oni & Clown Masks",
          "Golden Bandana + Golden Arm",
          "Angelic White, Red & Violet Pants"
        ]
      },
      highlights: [
        "Lv.87 • 92,227 Likes",
        "846 Weapon Skins (Prime 8)",
        "BR 9914 • Heroic Emblem 33",
        "All Angelic & Turtleneck Sets"
      ],
      description:
        "₹80,000 elite Lv.87 showcase profile with 92,227 likes, Prime Level 8, Heroic Emblem 33, 846 weapon skins, multiple Lv.7 maxed Evos, and rare collector bundles."
    },
    {
      id: "ff-100000",
      code: "#FF-1L",
      title: "7-Year S1 Sakura & Multi-Prime 100K Vault",
      category: "Old OG",
      rank: "BR 5075 S53",
      level: 84,
      evos: 16,
      bundles: 740,
      likes: "66,469",
      price: 100000,
      status: "Featured",
      theme: "cyber",
      image: "assets/accounts/acc-100000.jpg",
      ffDetails: {
        demoUid: "1123762711 (Demo Tag)",
        demoIgn: "OG SAKURA LEGEND",
        server: "TH / Global OG Showcase",
        csRank: "BR 5075 S53 • Emblem 31",
        passes: "7 Years Old • Multi-Season Lv.143/104",
        kdStats: "66,469 Likes • 220K Gold • 200+ Diamonds",
        glooAndEmotes: "Full OG Collector Showcase",
        evoGunsList: [
          "16x Full Evo Max Collection",
          "Draco AK & Cobra MP40 Max",
          "M1887 & M1014 Evo Max",
          "Mythic Katana & Fist Skins"
        ],
        rareBundlesList: [
          "S1 Sakura Pink Top & Mask",
          "S2 Hip-Hop & Golden Shade",
          "Green Criminal + Bunny Warrior",
          "Oni Demon + Blue Samurai"
        ]
      },
      highlights: [
        "S1 Sakura + S2 Hip-Hop OG",
        "7 Years Old • Lv.84 • 66.4K Likes",
        "Lv.143 / Lv.104 Veteran Badges",
        "Green Criminal + 740 Bundles"
      ],
      description:
        "₹1,00,000 flagship OG showcase account featuring Season 1 Sakura & Season 2 Hip-Hop aesthetics, 7 Years Old badges, Lv.143 veteran pass history, Green Criminal, and 66,469 likes."
    }
  ];

  const THEMES = {
    crimson: {
      bg1: "#1a060e",
      bg2: "#0a0712",
      accent1: "#ff1e42",
      accent2: "#ff6b81"
    },
    purple: {
      bg1: "#160826",
      bg2: "#090712",
      accent1: "#a855f7",
      accent2: "#e879f9"
    },
    cyber: {
      bg1: "#19071d",
      bg2: "#070914",
      accent1: "#ff1e42",
      accent2: "#a855f7"
    }
  };

  function escapeXml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * Renders the uploaded showcase image when present, or falls back to a neon SVG emblem
   * for newly created Admin Demo listings without a custom image path.
   */
  function buildArtworkHTML(listing, mode = "card") {
    if (listing && listing.image) {
      const safeSrc = escapeXml(listing.image);
      const safeAlt = escapeXml(`${listing.title} (${listing.code}) Free Fire showcase screenshot`);
      const cls = mode === "detail" ? "account-img account-img--detail" : "account-img account-img--card";
      return `<img class="${cls}" src="${safeSrc}" alt="${safeAlt}" loading="lazy" />`;
    }

    const palette = THEMES[(listing && listing.theme) || "cyber"] || THEMES.cyber;
    const uid = String((listing && listing.id) || "x").replace(/[^a-zA-Z0-9_-]/g, "");
    const titleShort = escapeXml(((listing && listing.category) || "SHOWCASE").toUpperCase());
    const rankShort = escapeXml(((listing && listing.rank) || "DEMO TIER").toUpperCase());
    const levelLabel = "LV." + escapeXml((listing && listing.level) || 70);

    return `
      <svg viewBox="0 0 480 270" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette.bg1}" />
            <stop offset="55%" stop-color="${palette.bg2}" />
            <stop offset="100%" stop-color="#050509" />
          </linearGradient>
          <linearGradient id="stroke-${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${palette.accent1}" />
            <stop offset="100%" stop-color="${palette.accent2}" />
          </linearGradient>
        </defs>
        <rect width="480" height="270" fill="url(#bg-${uid})" />
        <g transform="translate(240 124)">
          <polygon points="0,-64 56,-32 56,32 0,64 -56,32 -56,-32"
                   fill="rgba(10,10,18,0.82)" stroke="url(#stroke-${uid})" stroke-width="2.5" />
          <path d="M-18 18 L0 -24 L18 18 L9 18 L0 -2 L-9 18 Z" fill="url(#stroke-${uid})" />
        </g>
        <rect x="18" y="210" width="444" height="42" rx="10" fill="rgba(7,7,14,0.78)" stroke="rgba(255,255,255,0.1)" />
        <text x="34" y="236" fill="#ffffff" font-family="Orbitron, sans-serif" font-size="13" font-weight="700">${titleShort}</text>
        <text x="245" y="236" text-anchor="middle" fill="#c4b5fd" font-family="Rajdhani, sans-serif" font-size="13" font-weight="700">${rankShort}</text>
        <text x="446" y="236" text-anchor="end" fill="${palette.accent1}" font-family="Orbitron, sans-serif" font-size="13" font-weight="800">${levelLabel}</text>
      </svg>
    `;
  }

  window.RC_ASVIN_DATA = {
    CATEGORIES,
    INITIAL_LISTINGS,
    buildArtworkHTML,
    buildArtworkSVG: buildArtworkHTML
  };
})();
