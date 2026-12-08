/* ==========================================================================
   Prinseyy portfolio — editable content
   --------------------------------------------------------------------------
   Everything that grows over time lives here: websites, frames (photos),
   reel cuts and the lightbox galleries. Add an item, save, refresh.
   Set `published: false` to hide an item without deleting it.
   ========================================================================== */
window.PORTFOLIO = {
  site: {
    email: 'prinseandrewkatigbak@gmail.com',

    // Used by the live clock and the Open-Meteo "light report" (no key needed).
    location: { label: 'Dubai', lat: 25.2048, lon: 55.2708, timeZone: 'Asia/Dubai' },

    // Contact form: paste a free Web3Forms access key to receive messages by email
    // (https://web3forms.com). Leave empty and the form opens the visitor's email app instead.
    contactForm: { web3formsKey: '' },

    // "Live from GitHub" strip under Live websites. Set enabled: false to hide it.
    // `exclude` takes repo names you'd rather not show (this site's own repo is hidden by default).
    github: { enabled: true, user: 'Prinseyy17', exclude: ['Prinseyy17.github.io'], limit: 4 }
  },

  /* ---------- About · Certifications ----------
     image is a path without the extension: needs <name>.webp and <name>-sm.webp. */
  certificates: [
    {
      title: 'Python Intermediate',
      issuer: 'Sololearn',
      date: '2025-11-06',
      id: 'CC-4TOO7K4K',
      verify: 'https://www.sololearn.com/certificates/CC-4TOO7K4K',
      image: 'assets/img/certs/sololearn-python-intermediate',
      published: true
    }
  ],

  /* ---------- 03 · Live websites ---------- */
  websites: [
    {
      title: 'GoldAge HK',
      category: 'B2B jewellery',
      type: 'B2B trade catalogue',
      status: 'Live',
      description: 'A trade website for a Hong Kong fine-jewellery manufacturer: a SKU-first catalogue of 72 designs across six categories with search and filters, a request-for-quote cart, a buyer login, English and Traditional Chinese, and an animated p5.js background.',
      url: 'https://goldagehk.netlify.app/',
      domain: 'goldagehk.netlify.app',
      screenshot: 'assets/img/web/goldagehk.webp',
      meta: [['Role', 'Design & development'], ['Stack', 'HTML · CSS · JavaScript · p5.js'], ['Hosted', 'Netlify'], ['For', 'Goldage Jewellery Limited, Hong Kong']],
      published: true
    },
    {
      title: 'Elementesse',
      category: 'E-commerce',
      type: 'E-commerce website',
      status: 'Live',
      description: 'A budget-focused storefront built from the ground up, combining custom HTML, CSS and JavaScript with WordPress and WooCommerce, structured for clear product discovery.',
      url: 'https://elementesse.net/',
      domain: 'elementesse.net',
      screenshot: 'assets/img/web/elementesse.webp',
      meta: [['Role', 'Ground-up design & development'], ['Stack', 'HTML · CSS · JS · WordPress · WooCommerce'], ['For', 'Rayd Trading LLC']],
      published: true
    },
    {
      title: 'The Jewels Store',
      category: 'Luxury retail',
      type: 'Luxury e-commerce',
      status: 'Live',
      description: 'A WordPress and WooCommerce redesign with improved structure, presentation and shopping flow, aimed at a more premium customer experience.',
      url: 'https://thejewelsstore.com/',
      domain: 'thejewelsstore.com',
      screenshot: 'assets/img/web/the-jewels-store.webp',
      meta: [['Role', 'Redesign · content direction · management'], ['Stack', 'WordPress · WooCommerce'], ['For', 'Rayd Trading LLC']],
      published: true
    },
    {
      title: 'Al Barajeel 99',
      category: 'Business profile',
      type: 'Business profile website',
      status: 'In development',
      description: 'A business-profile site in active development. My part is the backend work and the visual presentation of the profile, built on a base coded by co-developer Christian James Dejolde.',
      url: 'https://albarajeel99.netlify.app/',
      domain: 'albarajeel99.netlify.app',
      screenshot: 'assets/img/web/albarajeel-99.webp',
      meta: [['Role', 'Backend · visual development'], ['Hosted', 'Netlify'], ['Credit', 'Base code by Christian James Dejolde']],
      published: true
    },
    {
      title: 'Sibs Style Beauty Lounge',
      category: 'Beauty & skincare',
      type: 'Business website',
      status: 'Live',
      description: 'A responsive front-end site for a skincare and beauty lounge, designed to present services clearly and turn visitors into enquiries.',
      url: 'https://sibs-style-beauty-lounge.onrender.com/',
      domain: 'sibs-style-beauty-lounge.onrender.com',
      screenshot: 'assets/img/web/sibs-style.webp',
      meta: [['Role', 'Front-end build'], ['Stack', 'HTML · CSS · JavaScript'], ['Hosted', 'Render']],
      published: true
    }
  ],

  /* ---------- 04 · Frames ----------
     layout: 'feature' (2×2), 'wide' (2×1), 'tall' (1×2) or 'standard' (1×1).
     thumb is optional — it falls back to src. w/h are the image's pixel size. */
  frames: [
    { title: 'Golden Hour', src: 'assets/photos/golden-hour.webp', thumb: 'assets/photos/golden-hour-sm.webp', alt: 'Palm silhouette on the beach as the sun sets', layout: 'feature', w: 1800, h: 1350, published: true },
    { title: 'Creek Lights', src: 'assets/photos/creek-lights.webp', thumb: 'assets/photos/creek-lights-sm.webp', alt: 'Dubai Creek skyline lit up at night, reflected in the water at Al Seef', layout: 'wide', w: 2000, h: 1500, published: true },
    { title: 'Souk Lantern', src: 'assets/photos/souk-lantern.webp', thumb: 'assets/photos/souk-lantern-sm.webp', alt: 'A patterned lantern glowing between dark wooden beams at Al Seef', layout: 'tall', w: 1500, h: 2000, published: true },
    { title: 'Light Trails', src: 'assets/photos/light-trails.webp', thumb: 'assets/photos/light-trails-sm.webp', alt: 'Long-exposure streaks of golden light along the Al Seef promenade', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Open Water', src: 'assets/photos/open-water.webp', thumb: 'assets/photos/open-water-sm.webp', alt: 'Calm sea horizon under a pale sky', layout: 'wide', w: 1800, h: 1350, published: true },
    { title: 'Palm Silhouette', src: 'assets/photos/palm-silhouette.webp', thumb: 'assets/photos/palm-silhouette-sm.webp', alt: 'Tall silhouette of a palm tree against a dusk sky over water', layout: 'tall', w: 1500, h: 2000, published: true },
    { title: 'Dhow at Night', src: 'assets/photos/dhow-at-night.webp', thumb: 'assets/photos/dhow-at-night-sm.webp', alt: 'A dinner dhow strung with lights on Dubai Creek at night', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Blue Hour Lake', src: 'assets/photos/blue-hour-lake.webp', thumb: 'assets/photos/blue-hour-lake-sm.webp', alt: 'Still lake at blue hour with a line of trees reflected in the water', layout: 'wide', w: 2000, h: 1500, published: true },
    { title: 'Dome Grid', src: 'assets/photos/dome-grid.webp', thumb: 'assets/photos/dome-grid-sm.webp', alt: 'Looking up into a glass dome ceiling with a curved steel grid', layout: 'tall', w: 1325, h: 2000, published: true },
    { title: 'Coastal Wide', src: 'assets/photos/coastal-wide.webp', thumb: 'assets/photos/coastal-wide-sm.webp', alt: 'Wide view of the Dubai coastline in daylight', layout: 'standard', w: 1800, h: 1350, published: true },
    { title: 'Dusk Canopy', src: 'assets/photos/dusk-canopy.webp', thumb: 'assets/photos/dusk-canopy-sm.webp', alt: 'Silhouetted trees against a pink and orange dusk sky', layout: 'wide', w: 2000, h: 1500, published: true },
    { title: 'Glass & Palms', src: 'assets/photos/glass-and-palms.webp', thumb: 'assets/photos/glass-and-palms-sm.webp', alt: 'Looking up through a glass atrium roof at palm trees', layout: 'tall', w: 1325, h: 2000, published: true },
    { title: 'Souk Canopy', src: 'assets/photos/souk-canopy.webp', thumb: 'assets/photos/souk-canopy-sm.webp', alt: 'Strings of fairy lights under a shade canopy along the Al Seef walkway', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Atrium Palm', src: 'assets/photos/atrium-palm.webp', thumb: 'assets/photos/atrium-palm-sm.webp', alt: 'A tall palm in the middle of a multi-level mall atrium', layout: 'wide', w: 2000, h: 1325, published: true },
    { title: 'Lake & Clouds', src: 'assets/photos/lake-and-clouds.webp', thumb: 'assets/photos/lake-and-clouds-sm.webp', alt: 'Bright lake under wispy clouds with trees on the far shore', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Garden Gazebo', src: 'assets/photos/garden-gazebo.webp', thumb: 'assets/photos/garden-gazebo-sm.webp', alt: 'A warmly lit garden gazebo at night', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Dusk Skies', src: 'assets/photos/dusk-skies.webp', thumb: 'assets/photos/dusk-skies-sm.webp', alt: 'Pastel dusk sky over a line of trees', layout: 'wide', w: 1800, h: 1350, published: true },
    { title: 'Tents After Dark', src: 'assets/photos/tents-after-dark.webp', thumb: 'assets/photos/tents-after-dark-sm.webp', alt: 'Camping tents pitched on sand at night', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Ghaf Canopy', src: 'assets/photos/ghaf-canopy.webp', thumb: 'assets/photos/ghaf-canopy-sm.webp', alt: 'Looking up through the branches of a desert tree against a blue sky', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Sandwritten', src: 'assets/photos/sandwritten.webp', thumb: 'assets/photos/sandwritten-sm.webp', alt: 'Word written by hand in beach sand', layout: 'standard', w: 1800, h: 1350, published: true },
    { title: 'Palm & Sun', src: 'assets/photos/palm-and-sun.webp', thumb: 'assets/photos/palm-and-sun-sm.webp', alt: 'A palm tree and the low sun over an empty beach on Dubai Islands', layout: 'standard', w: 2000, h: 1500, published: true },
    { title: 'Blossom & Blue', src: 'assets/photos/blossom-blue.webp', thumb: 'assets/photos/blossom-blue-sm.webp', alt: 'White blossoms on a tree against a clear blue sky', layout: 'wide', w: 1800, h: 1350, published: true }
  ],

  /* ---------- Event coverage ----------
     Each event shows its first 5 photos; all of them open in the lightbox. */
  events: [
    {
      id: 'mati', title: 'MATI 3rd Foundation Day', org: 'Metaverse Age Training Institute',
      tagline: 'Celebrating Growth and Excellence',
      description: 'Day-long coverage of the institute’s third foundation day — the balloon arches going up, the trophy table, student booths and the gaming corner.',
      photos: [
        { src: 'assets/img/events/mati-01', alt: 'Balloon arch framing the 3rd Foundation Day banner' },
        { src: 'assets/img/events/mati-02', alt: 'Row of gold trophies in front of the Foundation Day banner' },
        { src: 'assets/img/events/mati-03', alt: 'Silver MATI letter balloons over the hall entrance' },
        { src: 'assets/img/events/mati-04', alt: 'Camera screen framing the Foundation Day stage, behind the scenes' },
        { src: 'assets/img/events/mati-05', alt: 'Handmade keychains and clips laid out at a student booth' },
        { src: 'assets/img/events/mati-06', alt: 'Students playing a fighting game at the gaming booth' }
      ],
      published: true
    },
    {
      id: 'yes2024', title: 'YES 2024', org: 'Year End Socializing',
      tagline: 'The most awaited event of the year',
      description: 'Ballroom coverage of a year-end gala, from the stage build and the control desk to the full room once the night got going.',
      photos: [
        { src: 'assets/img/events/yes2024-01', alt: 'Year End Socializing title on the projection screen' },
        { src: 'assets/img/events/yes2024-02', alt: 'Black, silver and gold balloon stage with 2024 letters' },
        { src: 'assets/img/events/yes2024-03', alt: 'The stage lit in blue and green' },
        { src: 'assets/img/events/yes2024-04', alt: 'Laptops and a mixing desk at the event control table' },
        { src: 'assets/img/events/yes2024-05', alt: 'Wide view of the full ballroom during the programme' },
        { src: 'assets/img/events/yes2024-06', alt: 'Stage lights over the ballroom tables' }
      ],
      published: true
    },
    {
      id: 'unity-games', title: 'Unity Games', org: 'Community sports',
      tagline: 'Opening parade & finals',
      description: 'Team march-ins and the opening ceremony at Rashid Bin Hamdan Hall, then courtside at the basketball finals.',
      photos: [
        { src: 'assets/img/events/unity-games-01', alt: 'Teams marching in with banners at the opening ceremony' },
        { src: 'assets/img/events/unity-games-02', alt: 'Teams lined up behind their banners in the sports hall' },
        { src: 'assets/img/events/unity-games-03', alt: 'Parade into Rashid Bin Hamdan Hall with drums and cheer sticks' },
        { src: 'assets/img/events/unity-games-04', alt: 'A player shooting a free throw at the basketball finals' },
        { src: 'assets/img/events/unity-games-05', alt: 'Team in green jerseys walking off the court' },
        { src: 'assets/img/events/unity-games-06', alt: 'Basketball team group photo on court after the finals' }
      ],
      published: true
    }
  ],

  /* ---------- 05 · Edits & motion ----------
     type 'drive' → a Google Drive share/preview link (file must be shared as "Anyone with the link").
     type 'video' → a local .mp4 in assets/videos. */
  reel: [
    { title: 'Fighting Gold But Meta', description: 'Short edit built around fast cuts and motion.', type: 'drive', src: 'https://drive.google.com/file/d/1dCVsN5u4b2lstu2yS3fQvaVa1fvI0UCF/preview', published: true },
    { title: 'Filipino Project — Final Cut', description: 'Final cut for a class filmmaking project.', type: 'drive', src: 'https://drive.google.com/file/d/1sbc6ElpePeexXKCALR7cKEg2RA2eZOvk/preview', published: true },
    { title: 'Tom Cruise Edit', description: 'Fan edit, cut for pace and punch.', type: 'video', src: 'assets/videos/tom-cruise-edit.mp4', published: true },
    { title: 'Metaverse Server Teaser', description: 'Teaser edit for a community game server.', type: 'drive', src: 'https://drive.google.com/file/d/1ILAAxO3DypBn_ZSCxQSut__HpNeO5iA_/preview', published: true },
    { title: 'Green Screen Test', description: 'First pass at a chroma-key composite.', type: 'video', src: 'assets/videos/green-screen-test.mp4', published: true }
  ],

  /* ---------- PrinsegoesPla · Instagram (@yeetmanjones17) ----------
     Each post shows as Instagram's official embed (no API key needed).
     Optional: save the photo yourself (e.g. assets/img/instagram/<code>.webp) and set `image`
     to show a native card instead, which loads faster and matches the site's look.
     `code` is the part after /p/ in the post's link. category: 'gunpla' or 'warframe'. */
  instagram: {
    name: 'PrinsegoesPla',
    handle: 'yeetmanjones17',
    showFirst: 6,
    posts: [
      { code: 'Dfk237FDm-T', date: '2026-11-10', category: 'warframe', subject: 'Styanax', series: 'Warframe', quote: 'Spartans! Get ready for glory!', image: '' },
      { code: 'Dfk2IOzjgbD', date: '2026-11-10', category: 'warframe', subject: 'Slayer Rhino', series: 'Warframe', quote: 'The only thing they fear, is you.', image: '' },
      { code: 'Dfk1T6JDj9i', date: '2026-11-10', category: 'warframe', subject: 'Rhino', series: 'Warframe', quote: 'For The Emperor! For Ultramar!', image: '' },
      { code: 'DeBjAgijggg', date: '2026-10-03', category: 'gunpla', subject: 'MS-06S Zaku Commander Type (Red Comet)', series: 'HGUC GTO · Mobile Suit Gundam (1979)', quote: 'Hey, Garma, if you’re hearing this, blame this on the misfortune of your birth.', by: 'Char Aznable', image: '' },
      { code: 'DYcvsX2DiPS', date: '2026-05-17', category: 'gunpla', subject: 'Strike Gundam + Striker Packs', series: 'HGCE GAT-X105+AQM/E-X01 · Mobile Suit Gundam SEED', quote: 'I make the impossible, possible.', by: 'Mu La Flaga', image: '' },
      { code: 'DWzRYGwDmi9', date: '2026-04-06', category: 'gunpla', subject: 'RX-0 Unicorn Gundam', series: 'HGUC · Mobile Suit Gundam Unicorn', quote: 'We must believe in the human possibility, Full Frontal!', by: 'Banagher Links', image: '' },
      { code: 'DUoS_c9k08J', date: '2026-02-11', category: 'gunpla', subject: 'RX-77-2 Guncannon', series: 'HGUC · Mobile Suit Gundam', quote: 'Kai Shiden, Guncannon, launching!', by: 'Kai Shiden', image: '' },
      { code: 'DUSBfRMjKIy', date: '2026-02-02', category: 'gunpla', subject: 'RGM-79S GM Spartan', series: 'HG P-Bandai · Mobile Suit Gundam MSV', quote: 'Into the thick jungles of Asia.', image: '' },
      { code: 'DULjjNHD9Cw', date: '2026-01-31', category: 'gunpla', subject: 'XXXG-00W0 Wing Gundam Zero', series: 'HGAC · Gundam Wing (TV ver.)', quote: 'Mission accepted.', by: 'Heero Yuy', image: '' },
      { code: 'DUJuRtDE5zD', date: '2026-01-30', category: 'gunpla', subject: 'GN-002 Gundam Dynames', series: 'HG · Mobile Suit Gundam 00', quote: 'Shooting into the future!', by: 'Lockon Stratos', image: '' },
      { code: 'DUJtDcHk8fy', date: '2026-01-30', category: 'gunpla', subject: 'RX-78-2 Gundam', series: 'HGUC · Mobile Suit Gundam (1979)', quote: 'The one who started it all.', image: '' },
      { code: 'DTr2dycDzvS', date: '2026-01-19', category: 'gunpla', subject: 'GM', series: 'Gunpla', quote: 'I’m GM’ing it.', image: '' }
    ]
  },

  /* ---------- Lightbox galleries for the case studies ---------- */
  galleries: {
    posters: [
      { src: 'assets/img/posters/01-split-grid.webp', caption: 'Concept 01 — Split Grid', alt: 'Fresher’s Party ’26 poster, concept 01 Split Grid' },
      { src: 'assets/img/posters/02-side-a-side-b.webp', caption: 'Concept 02 — Side A / Side B', alt: 'Fresher’s Party ’26 poster, concept 02 Side A / Side B' },
      { src: 'assets/img/posters/03-two-eras.webp', caption: 'Concept 03 — Two Eras', alt: 'Fresher’s Party ’26 poster, concept 03 Two Eras' },
      { src: 'assets/img/posters/04-engraved-hud.webp', caption: 'Concept 04 — Engraved / HUD', alt: 'Fresher’s Party ’26 poster, concept 04 Engraved / HUD' },
      { src: 'assets/img/posters/05-duality.webp', caption: 'Concept 05 — Duality', alt: 'Fresher’s Party ’26 poster, concept 05 Duality' }
    ],
    reallux: [
      { src: 'assets/img/reallux/process-01-wireframe.webp', caption: 'Real Lux · 01 Wireframe' },
      { src: 'assets/img/reallux/process-02-first-pass.webp', caption: 'Real Lux · 02 First visual pass' },
      { src: 'assets/img/reallux/process-03-final.webp', caption: 'Real Lux · 03 Final direction' },
      { src: 'assets/img/reallux/homepage-hero.webp', caption: 'Real Lux · Desktop homepage hero' },
      { src: 'assets/img/reallux/homepage-gold.webp', caption: 'Real Lux · Full homepage, gold (final)' },
      { src: 'assets/img/reallux/homepage-mono.webp', caption: 'Real Lux · Full homepage, mono (alternate)' },
      { src: 'assets/img/reallux/section-features.webp', caption: 'Real Lux · Smart Features' },
      { src: 'assets/img/reallux/section-why.webp', caption: 'Real Lux · Why Choose Real Lux?' },
      { src: 'assets/img/reallux/section-partners.webp', caption: 'Real Lux · Shared Success Model' },
      { src: 'assets/img/reallux/section-placement.webp', caption: 'Real Lux · Any Space, Any Setup' }
    ]
  }
};
