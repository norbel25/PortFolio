const SITE_CONFIG = {
  githubUrl: 'https://github.com/norbel25',
  resumePath: 'assets/docs/Lebron-James-Miravalles-Resume.pdf',
  resumeFilename: 'Lebron-James-Miravalles-Resume.pdf',
  email: 'lebronlebron2526@gmail.com',
  phone: '09422794391'
};

// newest projects first
const PROJECTS = [
  {
    id: 'meatfuse',
    index: '01',
    date: 'Nov 2026',
    category: 'IoT & Mobile',
    highlight: '1st Place — Quezon Agri-Fishery Forum',
    title: 'MeatFuse — IoT & Computer Vision Meat Quality System',
    role: 'Capstone Leader & Sole Developer',
    summary: 'Embedded gas sensors and YOLO computer vision paired with an offline-first Flutter PWA for pork and beef quality assessment.',
    stack: ['Flutter', 'Firebase', 'SQLite', 'Python', 'YOLO', 'Orange Pi 5'],
    thumbType: 'image',
    thumbSrc: 'assets/images/meatfuse-showcase.jpg',
    thumbWidth: 1024,
    thumbHeight: 682,
    links: {
      github: null,
      live: null
    },
    visuals: [
      {
        label: 'System & Hardware',
        type: 'image',
        src: 'assets/images/meatfuse-showcase.jpg',
        width: 1024,
        height: 682,
        alt: 'MeatFuse IoT hardware unit and Flutter Progressive Web App login screen'
      },
      {
        label: 'Real-Time Advisory',
        type: 'image',
        src: 'assets/images/meatfuse-realtime-advisory.png',
        width: 1024,
        height: 490,
        alt: 'MeatFuse real-time gas sensor advisory dashboard showing Hydrogen Sulfide and Ammonia readings'
      },
      {
        label: 'Inspection History',
        type: 'image',
        src: 'assets/images/meatfuse-inspection-history.png',
        width: 1024,
        height: 489,
        alt: 'MeatFuse inspection history table with scan thumbnails and freshness summary'
      },
      {
        label: 'Admin Analytics',
        type: 'image',
        src: 'assets/images/meatfuse-admin-overview.png',
        width: 1024,
        height: 482,
        alt: 'MeatFuse admin overview displaying total scans, daily scan activity chart, and recent users'
      },
      {
        label: 'Users Directory',
        type: 'image',
        src: 'assets/images/meatfuse-users-directory.png',
        width: 1024,
        height: 489,
        alt: 'MeatFuse users directory showing market inspector accounts, assignments, and compliance'
      },
      {
        label: 'LGU Report',
        type: 'image',
        src: 'assets/images/meatfuse-lgu-report.png',
        width: 1024,
        height: 489,
        alt: 'MeatFuse official LGU Market Meat Quality Monitoring Report for Sariaya, Quezon'
      },
      {
        label: 'Agri-Fishery 1st Place',
        type: 'image',
        src: 'assets/images/agri-fishery-first-place.jpg',
        width: 940,
        height: 788,
        alt: '1st Place at 2nd Quezon Province Agri-Fishery Research Forum — Digitalization & Smart Agriculture'
      },
      {
        label: 'SM Megamall Expo',
        type: 'image',
        src: 'assets/images/iot-conference-megamall.jpg',
        width: 1024,
        height: 819,
        alt: 'MeatFuse showcased at 4th IoT Conference Philippines and 1st AI Philippine Expo at SM Megamall'
      }
    ],
    overview: 'MeatFuse combines gas-sensing hardware and computer vision to give local pork and beef vendors an objective, portable layer of freshness verification—even in public markets with unstable internet connectivity.',
    ownership: 'Proposed the system concept directly to our capstone adviser and dean, led the team, and solely architected and coded the embedded hardware, YOLO model integration, and Flutter PWA stack. Won 1st Place at the 2nd Quezon Province Agri-Fishery Research Forum (Digitalization & Smart Agriculture) and exhibited at SM Megamall, Mandaluyong City.',
    features: [
      {
        title: 'Dual-Layer IoT & Computer Vision Sensing',
        desc: 'Integrated MQ-136 and MQ-137 gas sensors alongside a YOLO computer vision model running on an Orange Pi 5 for pork and beef quality assessment.'
      },
      {
        title: 'Offline-First Flutter Progressive Web App',
        desc: 'Engineered a Flutter PWA dashboard backed by local SQLite caching with automatic Firebase cloud synchronization once internet connectivity returns.'
      },
      {
        title: 'Field-Validated Evaluation (3.71 Mean)',
        desc: 'Evaluated by IT experts, NMIS personnel, and local meat vendors, achieving a 3.71 (Highly Acceptable) overall evaluation mean.'
      }
    ],
    specs: [
      { label: 'Frontend / App', value: 'Flutter, Dart, Progressive Web App (PWA)' },
      { label: 'Data & Sync', value: 'SQLite (local cache), Firebase (cloud sync)' },
      { label: 'AI & Embedded', value: 'Python, YOLO, Orange Pi 5, MQ-136 & MQ-137 Sensors' },
      { label: 'Recognition', value: '1st Place Agri-Fishery Forum · SM Megamall Expo' }
    ]
  },
  {
    id: 'worldskills',
    index: '02',
    date: 'Mar 2026',
    category: 'Full-Stack',
    highlight: 'Champion (Gold) — TESDA WorldSkills',
    title: 'Products & Companies Management System',
    role: 'Sole Developer — 3-Hour Build & UI Recreation',
    summary: 'Full-stack Laravel admin portal, bilingual JSON API, and bulk GTIN validator—originally built in a 3-hour competition and recreated with an upgraded UI to make it presentable.',
    stack: ['PHP', 'Laravel', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    thumbType: 'image',
    thumbSrc: 'assets/images/worldskills-admin-home.jpg',
    thumbWidth: 1024,
    thumbHeight: 492,
    links: {
      github: null,
      live: null
    },
    visuals: [
      {
        label: 'Admin Home (Recreated UI)',
        type: 'image',
        src: 'assets/images/worldskills-admin-home.jpg',
        width: 1024,
        height: 492,
        alt: 'France Products Admin management home showing company, product, and GTIN verification actions'
      },
      {
        label: 'Companies Directory',
        type: 'image',
        src: 'assets/images/worldskills-companies.jpg',
        width: 1024,
        height: 488,
        alt: 'Manage Active Companies table with owner, contact, and status controls'
      },
      {
        label: 'Products Catalog',
        type: 'image',
        src: 'assets/images/worldskills-products.jpg',
        width: 1024,
        height: 487,
        alt: 'Manage Products catalog displaying GTIN records, brands, companies, and visibility controls'
      },
      {
        label: 'Company Detail View',
        type: 'image',
        src: 'assets/images/worldskills-company-detail.jpg',
        width: 1024,
        height: 489,
        alt: 'Company detail view showing company details, owner and contact cards, and associated products'
      },
      {
        label: 'GTIN Bulk Verifier',
        type: 'image',
        src: 'assets/images/worldskills-gtin-verifier.jpg',
        width: 847,
        height: 900,
        alt: 'Public Verification Portal for bulk GTIN code checking with valid and invalid result badges'
      },
      {
        label: 'Live Build (Mar 2026)',
        type: 'image',
        src: 'assets/images/worldskills-hands-on.jpg',
        width: 768,
        height: 1024,
        alt: 'Hands-on coding during TESDA WorldSkills Web Technologies competition'
      },
      {
        label: 'Competitor Banner (Mar 2026)',
        type: 'image',
        src: 'assets/images/worldskills-tarpaulin.jpg',
        width: 768,
        height: 1024,
        alt: 'TESDA WorldSkills Philippines Web Technologies competitor tarpaulin banner'
      }
    ],
    overview: 'Originally built from scratch in 3 hours during the TESDA WorldSkills Philippines – Quezon Provincial Meet, and later recreated with a clean, redesigned UI to make the administrative and public views presentable.',
    ownership: 'Solely designed the normalized relational schema, backend API, admin authentication, and responsive interfaces—earning Champion (Gold Medalist) in Web Technologies before recreating the project with refined UI polish.',
    features: [
      {
        title: 'Admin Portal & Cascading Visibility',
        desc: 'Passphrase-protected authentication, company and product CRUD, image uploads, and cascading visibility rules backed by a normalized, indexed MySQL database.'
      },
      {
        title: 'Paginated Bilingual JSON API',
        desc: 'Dynamic GTIN lookups, proper 404 responses for hidden or missing records, and bilingual (English/French) keyword search.'
      },
      {
        title: 'Public Product Pages & Bulk GTIN Validator',
        desc: 'Mobile-friendly public product pages with EN/FR language switching and a bulk GTIN verification tool powered by server-side validation.'
      }
    ],
    specs: [
      { label: 'Backend', value: 'PHP, Laravel' },
      { label: 'Database', value: 'MySQL (normalized, indexed GTIN schema)' },
      { label: 'Frontend', value: 'HTML5, CSS3, JavaScript (Recreated UI)' },
      { label: 'Origin', value: '3-Hour Competition Build (Gold) · Recreated with UI Polish' }
    ]
  },
  {
    id: 'compress',
    index: '03',
    date: '2026',
    category: 'Client-Side',
    highlight: 'Zero-Upload Privacy Utility',
    title: 'Compress — Browser-Based Folder & File Archiver',
    role: 'Creator & Front-End Engineer',
    summary: '100% client-side static web utility that packages nested folders and files into .zip archives with zero server uploads and SRI security.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'File System API', 'JSZip (SRI)'],
    thumbType: 'image',
    thumbSrc: 'assets/images/compress-dropzone.png',
    thumbWidth: 1024,
    thumbHeight: 487,
    links: {
      github: null,
      live: null
    },
    visuals: [
      {
        label: 'Dropzone UI',
        type: 'image',
        src: 'assets/images/compress-dropzone.png',
        width: 1024,
        height: 487,
        alt: 'Compress dark-mode dropzone supporting folder selection, file upload, and clipboard paste'
      },
      {
        label: 'File Staging Queue',
        type: 'image',
        src: 'assets/images/compress-file-queue.png',
        width: 1024,
        height: 486,
        alt: 'Compress staging view listing nested files, archive name field, and Store/Balanced/Max presets'
      },
      {
        label: 'Live Compression',
        type: 'image',
        src: 'assets/images/compress-progress.png',
        width: 1024,
        height: 489,
        alt: 'Compress active archiving view displaying live path progress and 100% completion bar'
      },
      {
        label: 'Archive Complete',
        type: 'image',
        src: 'assets/images/compress-complete.png',
        width: 503,
        height: 888,
        alt: 'Compress completion summary showing created zip size reduction, Download again, and New archive actions'
      }
    ],
    overview: 'Compress is a 100% client-side static web utility that packages and compresses nested folders and files into downloadable .zip archives directly inside the browser—guaranteeing zero server uploads.',
    ownership: 'Designed and engineered from the ground up with strict attention to modern web standards, keyboard/screen-reader accessibility, and defensive client-side security practices.',
    features: [
      {
        title: 'Flexible Zero-Upload Input',
        desc: 'Folder drag-and-drop preserving nested directory structures, webkitdirectory folder picker, multi-file selection, and direct clipboard file paste.'
      },
      {
        title: 'Interactive Staging & Compression Presets',
        desc: 'Live file count, total size, extension-preserving smart truncation, per-file removal, editable .zip filename, and 3 presets: Store, Balanced (DEFLATE 6), and Max (DEFLATE 9).'
      },
      {
        title: 'Live Progress, Accessibility & Defensive Security',
        desc: 'Native <progress> tracking, before/after size comparison, Download Again, keyboard navigation, safe DOM rendering (textContent / replaceChildren), and SRI-pinned JSZip 3.10.2.'
      }
    ],
    specs: [
      { label: 'Markup', value: 'HTML5 (semantic landmarks, native <progress>, accessible controls)' },
      { label: 'Styling', value: 'CSS3 (@layer cascade, container queries, light-dark(), forced-colors)' },
      { label: 'JavaScript & APIs', value: 'Vanilla JS (ES6+), File System & Drag-and-Drop APIs, Blob URLs' },
      { label: 'Security', value: 'JSZip 3.10.2 pinned with Subresource Integrity (SRI)' }
    ]
  },
  {
    id: 'zenfi',
    index: '04',
    date: '2025',
    category: 'Full-Stack',
    highlight: 'Full-Stack E-Commerce Storefront',
    title: 'ZenFi Audio — Audio E-Commerce Web Application',
    role: 'Full-Stack Developer',
    summary: 'End-to-end audio storefront featuring transactional stock integrity, 4-stage order tracking, OAuth 2.0, and an admin dashboard.',
    stack: ['PHP 8.2', 'MySQL', 'JavaScript', 'Bootstrap 5', 'OAuth 2.0', 'Maps API'],
    thumbType: 'image',
    thumbSrc: 'assets/images/zenfi-audio-hero.jpg',
    thumbWidth: 1021,
    thumbHeight: 775,
    links: {
      github: null,
      live: null
    },
    visuals: [
      {
        label: 'Storefront Hero',
        type: 'image',
        src: 'assets/images/zenfi-audio-hero.jpg',
        width: 1021,
        height: 775,
        alt: 'ZenFi Audio storefront hero featuring ZenFi Air headphones and color selector'
      },
      {
        label: 'Shop Catalog',
        type: 'image',
        src: 'assets/images/zenfi-shop-catalog.png',
        width: 1024,
        height: 489,
        alt: 'ZenFi Audio Shop All page with category filters for Headphones, Earphones, and Earbuds'
      },
      {
        label: 'Color Variants',
        type: 'image',
        src: 'assets/images/zenfi-product-variants.png',
        width: 1024,
        height: 489,
        alt: 'Product cards showing live stock counts, descriptions, and interactive color variant swatches'
      },
      {
        label: 'Shopping Cart',
        type: 'image',
        src: 'assets/images/zenfi-cart.png',
        width: 1024,
        height: 487,
        alt: 'Shopping cart page with item selection checkboxes, stock checks, and quantity controls'
      },
      {
        label: 'Checkout Flow',
        type: 'image',
        src: 'assets/images/zenfi-checkout.png',
        width: 1024,
        height: 709,
        alt: 'Checkout page with shipping details, payment method selection, and itemized order summary'
      },
      {
        label: 'Order Tracking',
        type: 'image',
        src: 'assets/images/zenfi-order-tracking.png',
        width: 862,
        height: 867,
        alt: 'Track My Orders page displaying the 4-stage lifecycle progress bar from Order Placed to To Review'
      },
      {
        label: 'Store Locator',
        type: 'image',
        src: 'assets/images/zenfi-store-locator.jpg',
        width: 1024,
        height: 489,
        alt: 'Find a ZenFi Audio Store Near You interactive Google Maps locator with custom store pins'
      },
      {
        label: 'Admin Orders',
        type: 'image',
        src: 'assets/images/zenfi-admin-orders.png',
        width: 1024,
        height: 491,
        alt: 'Admin Dashboard order management tab with summary metrics and tracking status controls'
      },
      {
        label: 'Admin Inventory',
        type: 'image',
        src: 'assets/images/zenfi-admin-inventory.png',
        width: 1024,
        height: 491,
        alt: 'Admin Dashboard inventory view with quick stock increment/decrement and product creation controls'
      },
      {
        label: 'Users & Roles',
        type: 'image',
        src: 'assets/images/zenfi-admin-users.png',
        width: 1024,
        height: 487,
        alt: 'Admin Dashboard users and roles view supporting User/Admin role switching and sign-in provider badges'
      }
    ],
    overview: 'ZenFi Audio is a full-stack e-commerce web application built for headphones, earphones, and earbuds—engineered with transactional stock integrity, social authentication, and full order lifecycle management.',
    ownership: 'Built the complete frontend, PHP 8.2 backend with mysqli prepared statements and SQL transactions, relational database schema (zenfi_audio), OAuth integrations, and administrative dashboard.',
    features: [
      {
        title: 'Product Catalog, AJAX Cart & Transactional Inventory',
        desc: 'Color variant selection, real-time stock validation, AJAX cart updates with selective checkout checkboxes, and automatic stock deduction inside database transactions.'
      },
      {
        title: '4-Stage Order Tracking & Customer Reviews',
        desc: 'End-to-end order lifecycle (Order Placed → Shipped Out → To Deliver → To Review) with interactive star ratings, customer reviews, and saved shipping preferences.'
      },
      {
        title: 'Admin Dashboard, Role Switching & Store Locator',
        desc: 'Dedicated admin panel to manage order statuses, restock or add products, and switch accounts between User and Admin roles—paired with Google Maps Store Locator, Google OAuth 2.0, and Facebook Login SDK.'
      }
    ],
    specs: [
      { label: 'Frontend', value: 'HTML5, CSS3, JavaScript (ES6+), Bootstrap 5, Google Maps JS API' },
      { label: 'Backend', value: 'PHP 8.2 (mysqli prepared statements & SQL transactions)' },
      { label: 'Database', value: 'MySQL / MariaDB (zenfi_audio)' },
      { label: 'Auth & Server', value: 'XAMPP (Apache), Google OAuth 2.0, Facebook Login SDK' }
    ]
  },
  {
    id: 'archipelago-pos',
    index: '05',
    date: '2023',
    category: 'Desktop',
    highlight: '1st-Year College POS System',
    title: 'Archipelago Appetite — Food & Beverage POS System',
    role: 'Sole Developer (Team Project) — 1st Year College',
    summary: 'C# & SQL Server desktop POS system built in my 1st year of college using parameterized ADO.NET queries, on-screen receipts, inventory tracking, and an admin analytics dashboard.',
    stack: ['C#', '.NET WinForms', 'ADO.NET', 'SQL Server'],
    thumbType: 'image',
    thumbSrc: 'assets/images/pos-splash.jpg',
    thumbWidth: 1024,
    thumbHeight: 524,
    links: {
      github: null,
      live: null
    },
    visuals: [
      {
        label: 'Splash Screen',
        type: 'image',
        src: 'assets/images/pos-splash.jpg',
        width: 1024,
        height: 524,
        alt: 'Archipelago Appetite 2023 loading splash screen with circular progress ring'
      },
      {
        label: 'Login Screen',
        type: 'image',
        src: 'assets/images/pos-login.jpg',
        width: 1024,
        height: 532,
        alt: 'Archipelago Appetite login screen with username, password toggle, and Create Account trigger'
      },
      {
        label: 'Account Sign Up',
        type: 'image',
        src: 'assets/images/pos-signup.jpg',
        width: 1024,
        height: 504,
        alt: 'Archipelago Appetite multi-step registration form for user account creation'
      },
      {
        label: 'POS Menu Grid',
        type: 'image',
        src: 'assets/images/pos-buy-product.jpg',
        width: 1024,
        height: 542,
        alt: 'Archipelago Appetite POS cashier ordering view with All, Meal, Fastfood, and Drinks category filters and Search Bar'
      },
      {
        label: 'Active Order Cart',
        type: 'image',
        src: 'assets/images/pos-order-cart.jpg',
        width: 1024,
        height: 538,
        alt: 'Archipelago Appetite POS Buy Product screen showing populated Current Order items, quantities, amounts, and total calculation'
      },
      {
        label: 'Admin Dashboard',
        type: 'image',
        src: 'assets/images/pos-admin-dashboard.png',
        width: 1024,
        height: 544,
        alt: 'Archipelago Appetite POS Admin Dashboard displaying Orders, Profits, Products, Customers KPIs, Sales/Amount chart, and Top 5 Best Sellers'
      }
    ],
    overview: 'A C# and Microsoft SQL Server desktop Point-of-Sale (POS) application built in 2023 during my 1st year of college—combining account onboarding, menu ordering with on-screen receipt output, inventory tracking, and an admin analytics dashboard.',
    ownership: 'Served as the sole programmer on a team project (where teammates supplied product images)—building the complete C# Windows Forms UI, parameterized ADO.NET database layer, checkout workflow, stock updates, and Admin Dashboard.',
    features: [
      {
        title: 'User / Cashier Menu & Filtering',
        desc: 'Categorized catalog of meals, fast food, and drinks with radio filters (All, Meal, Fastfood, Drinks), keyword search bar, multi-step sign-up, login authentication, and account settings.'
      },
      {
        title: 'Live Order Cart & On-Screen Receipt Checkout',
        desc: 'Interactive Current Order sidebar backed by parameterized ADO.NET SQL queries—calculating subtotals and running totals while displaying an on-screen printable receipt and updating stock and buyer records upon Pay Now.'
      },
      {
        title: 'Admin Dashboard, Stock & Order History',
        desc: 'Tracks Orders, Profits, Products, and Customers with timeframe filters (this week, past 14 days, past 30 days), Sales/Amount charts, Top 5 Best Sellers, product stock levels, and buyer purchase logs.'
      }
    ],
    specs: [
      { label: 'Language & UI', value: 'C# · .NET Framework (Windows Forms)' },
      { label: 'Database & Data Layer', value: 'Microsoft SQL Server · ADO.NET (Parameterized Queries)' },
      { label: 'User Dashboard', value: 'Auth/onboarding, menu search & filters, Current Order cart, on-screen receipt' },
      { label: 'Admin Dashboard', value: 'KPIs, Sales/Amount chart, Top 5 Best Sellers, Stock & Buyer History' }
    ]
  }
];

// ordered newest to oldest
const GALLERY_ITEMS = [
  {
    fig: 'FIG. 02',
    date: 'Nov 2026',
    src: 'assets/images/agri-fishery-first-place.jpg',
    width: 940,
    height: 788,
    caption: '1st Place — Research Paper Presentation (Digitalization & Smart Agriculture), 2nd Quezon Province Agri-Fishery Research Forum'
  },
  {
    fig: 'FIG. 03',
    date: 'Nov 2026',
    src: 'assets/images/iot-conference-megamall.jpg',
    width: 1024,
    height: 819,
    caption: 'MeatFuse Showcase — 4th IoT Conference Philippines & 1st AI Philippine Expo, SM Megamall, Mandaluyong City'
  },
  {
    fig: 'FIG. 04',
    date: 'Mar 2026',
    src: 'assets/images/worldskills-hands-on.jpg',
    width: 768,
    height: 1024,
    caption: 'TESDA WorldSkills Philippines — Live 3-Hour Hands-On Web Technologies Build'
  },
  {
    fig: 'FIG. 05',
    date: 'Mar 2026',
    src: 'assets/images/worldskills-tarpaulin.jpg',
    width: 768,
    height: 1024,
    caption: 'Official Competitor Banner — Web Technologies, CSTC Representative'
  }
];
