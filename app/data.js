'use strict';

// A US online price snapshot. Every amount is in cents. Reference labels retain
// the retailer's wording, and each outbound link identifies the checked item.
window.FRIDAY_PRODUCTS = (() => {
  const origins = {
    'Target': 'https://www.target.com', 'Best Buy': 'https://www.bestbuy.com',
    'Apple': 'https://www.apple.com', 'Walmart': 'https://www.walmart.com',
    'Keychron': 'https://www.keychron.com', 'Logitech G': 'https://www.logitechg.com',
    Amazon: 'https://www.amazon.com', Dell: 'https://www.dell.com', 'TechSpot Store': 'https://store.techspot.com',
    PureVoltage: 'https://purevoltage.com', RackNerd: 'https://www.racknerd.com', CometVPS: 'https://cometvps.com',
    TypingMind: 'https://www.typingmind.com', ElevenLabs: 'https://elevenlabs.io', MindPal: 'https://mindpal.space',
    'PDF Pals': 'https://pdfpals.com', Carry: 'https://carry.md', Adobe: 'https://www.adobe.com'
  };
  function quote(store, price, reference, basis, path, checked, gift = 0) {
    return { store, price, reference, basis, url: origins[store] + path, checked, gift };
  }
  return [
    {
      id: 'airpods-pro-3', name: 'AirPods Pro 3', category: 'Audio', art: 'earbuds',
      variant: 'USB-C charging case', code: 'MFHP4LL/A',
      offers: [
        quote('Amazon', 14900, 24900, 'List price', '/dp/B0FQFB8FMG', '2026-11-27T22:43:07Z'),
        quote('Target', 14999, 24999, 'Regular', '/p/-/A-85978609', '2026-11-27T20:03:00Z'),
        quote('Best Buy', 14999, 24999, 'Comparable value', '/product/apple-airpods-pro-3-wireless-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F', '2026-11-27T20:03:00Z'),
        quote('Apple', 24900, 24900, 'Listed', '/shop/buy-airpods/airpods-pro-3', '2026-11-27T20:03:00Z', 5000)
      ]
    },
    {
      id: 'keychron-k10-he', name: 'Keychron K10 HE', category: 'Keyboards', art: 'keyboard',
      variant: 'Special Edition · Black / orange · Ultra-fast Lime', code: 'K10H-F4',
      offers: [quote('Keychron', 11599, 14499, 'Compare at', '/products/keychron-k10-he-wireless-magnetic-switch-keyboard?variant=43244852183129', '2026-11-27T20:23:30Z')]
    },
    {
      id: 'keurig-k-express-essentials', name: 'Keurig K-Express Essentials', category: 'Kitchen', art: 'coffee',
      variant: 'Black · 30 oz reservoir', code: 'Walmart item 12516374178',
      offers: [quote('Walmart', 3500, 6899, 'Was', '/ip/Keurig-K-Express-Essentials-Black-Single-Serve-K-Cup-Pod-Coffee-Maker/12516374178?athAsset=eyJhdGhjcGlkIjoiMTI1MTYzNzQxNzgiLCJhdGhzdGlkIjoiQ1MwMjAiLCJhdGhhbmNpZCI6IlByaXNtSXRlbUNhcm91c2VsIiwiYXRocmsiOjAuMH0%3D&athbdg=L1800&athena=true', '2026-11-27T20:18:00Z')]
    },
    {
      id: 'beats-studio-pro', name: 'Beats Studio Pro', category: 'Audio', art: 'headphones',
      variant: 'White and Black · Over-ear', code: 'Walmart item 20630967817',
      offers: [quote('Walmart', 9900, 29900, 'Was', '/ip/Beats-Studio-Pro-Wireless-Headphones-White-Black/20630967817?athAsset=eyJhdGhjcGlkIjoiMjA2MzA5Njc4MTciLCJhdGhzdGlkIjoiQ1MwMjAiLCJhdGhhbmNpZCI6IlByaXNtSXRlbUNhcm91c2VsIiwiYXRocmsiOjAuMH0%3D&athbdg=L1800&athena=true', '2026-11-27T20:18:00Z')]
    },
    {
      id: 'sony-wh-1000xm5', name: 'Sony WH-1000XM5', category: 'Audio', art: 'headphones',
      variant: 'Black · Over-ear', code: 'WH1000XM5/B',
      offers: [
        quote('Best Buy', 16999, 39800, 'Comparable value', '/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727?extStoreId=129', '2026-11-27T20:18:00Z'),
        quote('Target', 39999, null, '', '/p/-/A-86314264', '2026-11-27T20:15:00Z')
      ]
    },
    {
      id: 'beats-pill', name: 'Beats Pill', category: 'Speakers', art: 'speaker',
      variant: 'Matte Black · Portable Bluetooth speaker', code: 'MW443LL/A',
      offers: [
        quote('Target', 9499, 14999, 'Regular', '/p/-/A-92268975', '2026-11-27T20:16:00Z'),
        quote('Best Buy', 9499, 14999, 'Comparable value', '/product/beats-pill-portable-wireless-bluetooth-speaker-and-portable-charger-matte-black/JJGCQ3YW54', '2026-11-27T20:17:00Z'),
        quote('Apple', 14999, 14999, 'Listed', '/shop/product/mw443ll/a/beats-pill-wireless-bluetooth-speaker-matte-black', '2026-11-27T20:16:00Z', 2500)
      ]
    },
    {
      id: 'logitech-g502-x', name: 'Logitech G502 X', category: 'Mice', art: 'mouse',
      variant: 'Black · Wired · HERO 25K', code: '910-006136',
      offers: [
        quote('Logitech G', 3999, 9999, 'Listed reference', '/en-us/shop/p/g502-x-wired-lightforce.910-006136', '2026-11-27T20:24:00Z'),
        quote('Best Buy', 3999, 9999, 'Comparable value', '/product/logitech-g502-x-wired-usb-optical-gaming-mouse-with-hero-25k-sensor-wired-black/6512118', '2026-11-27T20:19:00Z')
      ]
    },
    {
      id: 'keurig-k-elite', name: 'Keurig K-Elite', category: 'Kitchen', art: 'coffee',
      variant: 'Silver · 75 oz reservoir', code: 'UPC 611247369449',
      offers: [quote('Target', 13999, 20999, 'Regular', '/p/-/A-53205904', '2026-11-27T20:17:00Z')]
    },
    {
      id: 'powerbeats-pro-2', name: 'Powerbeats Pro 2', category: 'Audio', art: 'sport',
      variant: 'Jet Black · Earhook earbuds', code: 'MX723LL/A',
      offers: [
        quote('Target', 17999, 24999, 'Regular', '/p/-/A-94577837', '2026-11-27T20:15:00Z'),
        quote('Best Buy', 17999, 24999, 'Comparable value', '/product/beats-powerbeats-pro-2-true-wireless-active-noise-canceling-earbuds-jet-black/JJGCQ3FZLV', '2026-11-27T20:17:00Z'),
        quote('Apple', 24999, 24999, 'Listed', '/shop/product/mx723ll/a/powerbeats-pro-2-high-performance-earbuds-jet-black', '2026-11-27T20:18:00Z', 5000)
      ]
    },
    {
      id: 'keychron-k3-he', name: 'Keychron K3 HE', category: 'Keyboards', art: 'compact',
      variant: 'Black · Low-profile magnetic Lime switches', code: 'K3H-F1',
      offers: [quote('Keychron', 9599, 11999, 'Compare at', '/products/keychron-k3-he-wireless-magnetic-switch-custom-keyboard?variant=43170640363609', '2026-11-27T20:23:38Z')]
    },
    {
      id: 'sony-wh-1000xm6', name: 'Sony WH-1000XM6', category: 'Audio', art: 'headphones',
      variant: 'Black · Over-ear', code: 'WH1000XM6/B',
      offers: [
        quote('Best Buy', 34800, 45800, 'Comparable value', '/product/sony-wh1000xm6-best-wireless-noise-canceling-headphones-black/J7XSRH5RCF', '2026-11-27T20:23:00Z'),
        quote('Target', 34999, 45899, 'Regular', '/p/-/A-94649372', '2026-11-27T20:23:00Z')
      ]
    },
    {
      id: 'ninja-slushi', name: 'Ninja SLUSHi', category: 'Kitchen', art: 'slush',
      variant: 'Green · 96 oz · 5 presets', code: 'FS310GN',
      offers: [quote('Walmart', 16900, 31900, 'Was', '/ip/Ninja-SLUSHi-96-Oz-Frozen-Drink-Machine-with-RapidChill-Technology-5-Presets-Dishwasher-Safe-Slushy-Maker-FS310GN-Green/18893414176?athAsset=eyJhdGhjcGlkIjoiMTg4OTM0MTQxNzYiLCJhdGhzdGlkIjoiQ1MwMjAiLCJhdGhhbmNpZCI6IlByaXNtSXRlbUNhcm91c2VsIiwiYXRocmsiOjAuMH0%3D&athbdg=L1800&athena=true', '2026-11-27T20:18:00Z')]
    },
    {
      id: 'beats-solo-4', name: 'Beats Solo 4', category: 'Audio', art: 'headphones',
      variant: 'Matte Black · On-ear', code: 'MUW23LL/A',
      offers: [
        quote('Target', 9999, 19999, 'Regular', '/p/-/A-91747217', '2026-11-27T20:16:00Z'),
        quote('Apple', 19999, 19999, 'Listed', '/shop/product/muw23ll/a/beats-solo-4-on-ear-wireless-headphones-matte-black', '2026-11-27T20:16:00Z', 5000)
      ]
    },
    {
      id: 'keychron-m7', name: 'Keychron M7 8K', category: 'Mice', art: 'mouse',
      variant: 'Black · PixArt 3950 · 8K polling', code: 'M7-A23',
      offers: [quote('Keychron', 5949, 6999, 'Compare at', '/products/keychron-m7-wireless-mouse?variant=42219900928089', '2026-11-27T20:13:46Z')]
    },
    {
      id: 'beats-studio-buds-plus', name: 'Beats Studio Buds +', category: 'Audio', art: 'earbuds',
      variant: 'Transparent · Noise-cancelling earbuds', code: 'MQLK3LL/A',
      offers: [
        quote('Target', 8999, 16999, 'Regular', '/p/-/A-88999832', '2026-11-27T20:23:00Z'),
        quote('Apple', 16999, 16999, 'Listed', '/shop/product/mqlk3ll/a/beats-studio-buds-true-wireless-noise-cancelling-earbuds-transparent', '2026-11-27T20:23:00Z', 5000)
      ]
    },
    {
      id: 'keychron-v6-8k', name: 'Keychron V6 8K', category: 'Keyboards', art: 'keyboard',
      variant: 'Black · Assembled knob · Super Red switches', code: 'V6W-D1',
      offers: [quote('Keychron', 7649, 8499, 'Compare at', '/products/keychron-v6-8k-qmk-wired-custom-mechanical-keyboard?variant=43013178753113', '2026-11-27T20:23:44Z')]
    },
    {
      id: 'keychron-m6', name: 'Keychron M6', category: 'Mice', art: 'mouse',
      variant: 'Black · Premium wheel · 1K silent version', code: 'M6S-A1',
      offers: [quote('Keychron', 3999, 4999, 'Compare at', '/products/keychron-m6-wireless-mouse?variant=42814359273561', '2026-11-27T20:23:55Z')]
    },
    {
      id: 'keychron-k10-pro', name: 'Keychron K10 Pro', category: 'Keyboards', art: 'keyboard',
      variant: 'Black · White backlight · K Pro Brown switches', code: 'K10P-A3',
      offers: [quote('Keychron', 6299, 8999, 'Compare at', '/products/keychron-k10-pro-qmk-via-wireless-mechanical-keyboard?variant=40618606231641', '2026-11-27T20:23:50Z')]
    },
    {
      id: 'macbook-air-m5-midnight', name: 'MacBook Air 13-inch M5', category: 'Computers', art: 'laptop',
      variant: 'Midnight · 16 GB / 512 GB', code: 'MDHE4LL/A',
      offers: [quote('Amazon', 99900, 129900, 'List price', '/dp/B0GR1JTFP8', '2026-11-27T22:43:10Z')]
    },
    {
      id: 'switch-2-mario-kart', name: 'Switch 2 + Mario Kart World', category: 'Gaming', art: 'console',
      variant: 'Console · Game download · Three months of Nintendo Switch Online', code: 'Best Buy SKU 6689812',
      priceSource: 'TechRadar', sourceUrl: 'https://www.techradar.com/seasonal-sales/21-top-deals-from-the-best-buy-black-friday-sale-hp-laptops-lg-oled-tvs-cheap-ps5-games-macbooks-sony-headphones-and-more',
      offers: [quote('Best Buy', 49999, 54999, 'Reported regular', '/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812', '2026-11-27T22:56:11Z')]
    },
    {
      id: 'hp-omnibook-5-oled', name: 'HP OmniBook 5 OLED', category: 'Computers', art: 'laptop',
      variant: 'Starlit Blue · 14-inch touch · Core 5 · 8 GB / 256 GB', code: 'Best Buy SKU 6690110',
      priceSource: 'TechRadar', sourceUrl: 'https://www.techradar.com/seasonal-sales/21-top-deals-from-the-best-buy-black-friday-sale-hp-laptops-lg-oled-tvs-cheap-ps5-games-macbooks-sony-headphones-and-more',
      offers: [quote('Best Buy', 44999, 79999, 'Reported regular', '/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-storage-starlit-blue/J3KSW748W6/sku/6690110', '2026-11-27T22:56:11Z')]
    },
    {
      id: 'sony-wh-1000xm6-sand-pink', name: 'Sony WH-1000XM6 · Sand Pink', category: 'Audio', art: 'headphones',
      variant: 'Sand Pink · Over-ear', code: 'WH1000XM6P.UC',
      offers: [quote('Amazon', 34800, 45999, 'List price', '/dp/B0G6J3SV7P', '2026-11-27T22:43:11Z')]
    },
    {
      id: 'dell-xps-13-core5', name: 'Dell XPS 13', category: 'Computers', art: 'laptop',
      variant: 'Sky · 13.4-inch touch · Core 5 320 · 8 GB / 256 GB', code: 'DX13260_SO_42',
      terms: 'The price applies to the Sky configuration. Check availability for your ZIP code at Dell.',
      offers: [quote('Dell', 54999, 74999, 'Estimated value', '/en-us/shop/laptop-computers/spd/xps13dx13260', '2026-11-27T22:43:11Z')]
    },
    {
      id: 'typingmind-premium', name: 'TypingMind Premium', category: 'Software', art: 'software',
      variant: 'Lifetime license · Bring your own model API key', code: 'Premium lifetime', license: true,
      terms: 'One payment. Use BLACKFRIDAY2026 if the discount is not applied. Model API usage is billed separately.',
      offers: [quote('TypingMind', 7920, 19800, 'Regular', '/buy', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'elevenlabs-creator', name: 'ElevenLabs Creator', category: 'Software', art: 'software',
      variant: 'Creator · First annual term', code: 'Creator annual', billing: 'year',
      terms: 'The first year costs $99 in one payment ($8.25 per month equivalent). The next annual payment is $220. Offer ends Dec 1.',
      offers: [quote('ElevenLabs', 9900, 22000, 'Annual renewal', '/pricing', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'mindpal-pro', name: 'MindPal Pro', category: 'Software', art: 'software',
      variant: 'Pro · First annual term', code: 'Pro annual', billing: 'year',
      terms: 'Annual charge of $187.20 for the first year ($15.60 per month equivalent). Code BLACKFRIDAY2026 applies through Dec 11.',
      offers: [quote('MindPal', 18720, 46800, 'Regular annual', '/pricing', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'pdf-pals-lifetime', name: 'PDF Pals Lifetime', category: 'Software', art: 'software',
      variant: 'macOS · Four Macs · Lifetime updates', code: 'Lifetime license', license: true,
      terms: 'One payment for four Macs, including future updates. The lifetime promotion runs through Dec 1.',
      offers: [quote('PDF Pals', 14900, 24900, 'Regular', '/buy', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'adobe-firefly-pro-monthly', name: 'Adobe Firefly Pro', category: 'Software', art: 'software',
      variant: 'Individual · Monthly plan · First six months', code: 'Firefly Pro monthly', billing: 'month',
      terms: 'First-time eligible subscribers pay $9.99 a month for six months, then $19.99 a month. Offer ends Dec 6. The annual commitment has separate pricing.',
      offers: [quote('Adobe', 999, 1999, 'Monthly renewal', '/offer-terms/ff-special-offer.html', '2026-11-27T23:04:55Z')]
    },
    {
      id: 'adobe-firefly-pro-plus-monthly', name: 'Adobe Firefly Pro Plus', category: 'Software', art: 'software',
      variant: 'Individual · Monthly plan · First six months', code: 'Firefly Pro Plus monthly', billing: 'month',
      terms: 'First-time eligible subscribers pay $19.99 a month for six months, then $49.99 a month. Offer ends Dec 6. The annual commitment has separate pricing.',
      offers: [quote('Adobe', 1999, 4999, 'Monthly renewal', '/offer-terms/ff-special-offer.html', '2026-11-27T23:04:55Z')]
    },
    {
      id: 'carry-lifetime', name: 'Carry Lifetime', category: 'Software', art: 'software',
      variant: 'Browser extension · Chat export to Markdown', code: 'Lifetime license', license: true,
      terms: 'One payment with code BLACKFRIDAY20. The store lists Dec 1 as the final day.',
      offers: [quote('Carry', 5900, 7900, 'Regular', '/', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'office-pro-plus-2024', name: 'Office 2024 Professional Plus', category: 'Software', art: 'software',
      variant: 'Windows · One PC · Perpetual license', code: 'Professional Plus 2024', license: true,
      terms: 'Sold by TechSpot Store. This license is for one Windows PC.',
      offers: [quote('TechSpot Store', 3997, 24999, 'Suggested price', '/sales/microsoft-office-2024-professional-plus', '2026-11-27T22:43:11Z')]
    },
    {
      id: 'purevoltage-bolt-16', name: 'PureVoltage Bolt VPS', category: 'Hosting', art: 'server',
      variant: '4 vCPU · 16 GB RAM · 200 GB NVMe', code: 'Bolt 16 GB', billing: 'year',
      terms: 'Annual billing, renewing at $75 a year. The comparison is 12 months at the regular $56 monthly rate. The sale ends Dec 10 or when capacity sells out.',
      offers: [quote('PureVoltage', 7500, 67200, 'Regular, annualized', '/blog/2026/11/25/black-friday-cyber-monday-server-deals/', '2026-11-27T22:43:05Z')]
    },
    {
      id: 'purevoltage-ryzen-9950x', name: 'PureVoltage Ryzen 9 9950X', category: 'Hosting', art: 'server',
      variant: 'Dedicated server · 64 GB DDR5 · Two 1 TB NVMe drives', code: 'Ryzen 9 9950X', billing: 'month',
      terms: 'Monthly charge with no setup fee. The advertised allocation is limited. Promotion ends Dec 10.',
      offers: [quote('PureVoltage', 20000, 37900, 'Regular monthly', '/blog/2026/11/25/black-friday-cyber-monday-server-deals/', '2026-11-27T22:43:05Z')]
    },
    {
      id: 'racknerd-vps-1', name: 'RackNerd 1 GB KVM VPS', category: 'Hosting', art: 'server',
      variant: '1 vCPU · 20 GB SSD · 3 TB monthly transfer', code: 'Black Friday 1 GB', billing: 'year', priceOnly: true,
      terms: 'The Black Friday page quotes an annual bill and publishes no comparison price.',
      offers: [quote('RackNerd', 1598, null, 'Not listed', '/BlackFriday/', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'racknerd-vps-25', name: 'RackNerd 2.5 GB KVM VPS', category: 'Hosting', art: 'server',
      variant: '2 vCPU · 30 GB SSD · 6 TB monthly transfer', code: 'Black Friday 2.5 GB', billing: 'year', priceOnly: true,
      terms: 'The Black Friday page quotes an annual bill and publishes no comparison price.',
      offers: [quote('RackNerd', 2798, null, 'Not listed', '/BlackFriday/', '2026-11-27T22:43:06Z')]
    },
    {
      id: 'cometvps-standard-1', name: 'CometVPS Standard 1 GB', category: 'Hosting', art: 'server',
      variant: '1 vCPU · 20 GB NVMe · 2 TB monthly transfer', code: 'Standard 1 GB', billing: 'year', priceOnly: true,
      terms: 'Billed yearly. The store publishes no regular price for this offer. The event ends Dec 6 at 11:59 p.m. CT.',
      offers: [quote('CometVPS', 1299, null, 'Not listed', '/black-friday', '2026-11-27T22:43:06Z')]
    }
  ];
})();
