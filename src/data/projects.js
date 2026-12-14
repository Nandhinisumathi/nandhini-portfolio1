// ============================================================
//  PROJECTS. Only put facts here that are true.
//  - liveUrl / repoUrl: leave '' unless the link genuinely exists (the button is hidden).
//  - Every optional field is hidden on the website while it is empty:
//    no blank cards, no empty sections, nothing invented.
//
//  Vasantha Mayil case-study fields (all optional, fill in only what is true):
//    tagline, intro, roleTitle, statusNote, image (hero/card preview),
//    overview: { what, purpose, users, problem, why }
//    features: [{ title, text, icon }]      icon: sparkles, users, payment, bell, lock, file,
//                                           mobile, dashboard, database, server, shield, ...
//    contribution: { summary, built: [], parts: [], tech: [], challenges: [] }
//    stack: ['React', ...]  or  [{ name, role }]
//    screenshots: [{ src, alt, caption, group }]   group e.g. 'Home', 'Application', 'Admin'
//    process: [{ title, text, icon }]       only the steps that really happened
// ============================================================
// status: 'realworld' | 'live' | 'demo' | 'prototype'
export const projects = [
  {
    id: 'vasantha-mayil',
    featured: true,
    title: 'Vasantha Mayil',
    category: 'Real-world project',
    year: '',
    status: 'realworld',
    description: 'A real-world project built for actual use, not a practice exercise.',

    // ---- FILL THESE IN with real information (see README, "Vasantha Mayil") ----
    tagline: '',
    intro: '',
    roleTitle: '',
    statusNote: '',
    overview: { what: '', purpose: '', users: '', problem: '', why: '' },
    features: [],
    contribution: { summary: '', built: [], parts: [], tech: [], challenges: [] },
    stack: [],
    screenshots: [],
    process: [],
    liveUrl: '',
    repoUrl: '',
    image: '/projects/vasantha-mayil/screenshot.jpg', // real screenshot (1600x1000 jpg); card shows a plain title panel until the file exists
  },
  {
    id: 'elite-fitness',
    title: 'Elite Fitness Studio',
    category: 'Website demo',
    year: '2026',
    status: 'demo',
    description:
      'A completed fitness studio website demo built with React and Vite, deployed on Vercel.',
    stack: ['React', 'Vite', 'CSS'],
    image: '/projects/elite-fitness/screenshot.jpg', // real screenshot (1600x1000 jpg); card shows a plain title panel until the file exists
    liveUrl: 'https://elite-fitness-studio-five.vercel.app/',
    repoUrl: '', // TODO: add only if github.com/Nandhinisumathi/elite-fitness-studio exists and is public
    features: [
      'Built with React and Vite',
      'Deployed on Vercel',
      'Responsive layout for mobile, tablet and desktop',
    ],
  },
  {
    id: 'fraudshield',
    title: 'FraudShield AI',
    category: 'Data / ML web app',
    year: '2026',
    status: 'prototype',
    description:
      'A machine-learning prototype that flags suspicious credit-card transactions and presents model results in an interactive Streamlit dashboard.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    image: '/projects/fraudshield/screenshot.jpg', // real screenshot (1600x1000 jpg); card shows a plain title panel until the file exists
    liveUrl: '', // TODO: add the deployed FraudShield URL here
    repoUrl: '',
    features: [
      'Dataset exploration and preprocessing',
      'Class-imbalance handling during training',
      'Comparison of Logistic Regression, Decision Tree and Random Forest',
      'Interactive prediction and results dashboard',
    ],
    note: 'A learning project, not a production fraud-detection system.',
  },
  // ---- Added: Velora Boutique (appended last so the existing project order is unchanged) ----
  {
    id: 'velora-boutique',
    title: 'Velora Boutique',
    category: 'Full-Stack E-commerce Application',
    year: '2026',
    status: 'live',
    description:
      "A full-stack women's fashion store with a customer storefront, secure Razorpay checkout and a complete admin dashboard for orders, inventory, returns and refunds.",
    tagline: "A women's fashion store, from product page to refund, built end to end.",
    intro:
      'Velora Boutique is a full-stack e-commerce application built with Next.js 15, React 19, TypeScript, Supabase (PostgreSQL, Auth, Storage) and Razorpay. It is deployed publicly on Vercel. It covers the shopper journey (browse, bag, checkout, order tracking, returns) and the owner’s back office (analytics, orders, stock, coupons, refunds) in one codebase.',
    roleTitle: 'Full-stack developer',
    statusNote: 'Deployed on Vercel',
    image: '/projects/velora-boutique/screenshot.jpg', // real screenshot (1600x1000 jpg); card shows a plain title panel until the file exists
    stack: [
      { name: 'Next.js 15', role: 'App Router, server actions, route handlers' },
      { name: 'React 19', role: 'UI components' },
      { name: 'TypeScript', role: 'Typed app code and DB types' },
      { name: 'Tailwind CSS', role: 'Responsive styling' },
      { name: 'Supabase', role: 'Auth, Storage, row-level security' },
      { name: 'PostgreSQL', role: 'Schema, functions, triggers' },
      { name: 'Razorpay', role: 'Payments, webhooks, refunds' },
    ],
    overview: {
      what: "A premium women's fashion boutique with a public storefront and a protected admin area, both served by one Next.js application on top of a Supabase PostgreSQL database.",
      purpose: 'To let a small fashion brand sell online and run the shop day to day: catalogue, stock, orders, payments, returns and customer messages, without separate tools.',
      users: 'Shoppers (browse, order, track, return) and the store owner or staff (manage the catalogue and fulfil orders from /admin).',
      problem: 'Online stores can oversell stock, trust prices sent by the browser, or mark orders paid on an unverified callback. This project was designed to prevent those failures.',
      why: 'To build a realistic, production-style commerce system instead of a tutorial clone: real payment flow, real database rules, real back-office workflow.',
    },
    features: [
      { title: 'Storefront with search and filters', text: 'Home, shop with filters, sort, search and pagination, and product pages with gallery, size and colour selection and live stock state.', icon: 'sparkles' },
      { title: 'Accounts and order history', text: 'Register, login, password reset, profile, saved addresses, order history and an order timeline.', icon: 'users' },
      { title: 'Server-verified Razorpay checkout', text: 'Totals recomputed on the server, payment signature verified, and a webhook as a second source of truth.', icon: 'payment' },
      { title: 'Stock reservation and expiry', text: 'Stock is reserved when an order starts, deducted on verified payment, and released on failure, cancellation or timeout.', icon: 'database' },
      { title: 'Returns and refunds', text: 'Customers can cancel or request a return; admins mark returns received and issue Razorpay refunds from the dashboard.', icon: 'check' },
      { title: 'Admin dashboard', text: 'Analytics, orders, returns, payments, products, categories, inventory, customers, coupons, messages and settings.', icon: 'dashboard' },
      { title: 'Row-level security', text: 'Customers can only read their own data; only server code with the service role can run order functions.', icon: 'shield' },
      { title: 'Guest order tracking', text: 'A track-order page for looking up an order without signing in.', icon: 'search' },
    ],
    sections: [
      {
        id: 'problem', after: 'overview', kicker: 'PROBLEM STATEMENT', title: 'The problem it solves',
        lead: 'A boutique needs more than a catalogue page. Money, stock and order status have to stay consistent even when payments fail, customers abandon checkout, or the same request arrives twice. Velora Boutique treats those cases as first-class requirements.',
        items: [
          { title: 'Never trust the browser', text: 'Prices, shipping, tax and discounts are recalculated on the server from database prices before any payment is created.', icon: 'lock' },
          { title: 'Never oversell', text: 'Stock is locked and reserved inside a database function, so two shoppers cannot buy the last item.', icon: 'database' },
          { title: 'Never lose a payment', text: 'If the browser callback is missed, the signed Razorpay webhook still marks the order paid.', icon: 'payment' },
          { title: 'Run the shop without developer help', text: 'Catalogue, inventory, coupons, returns and refunds are all handled from the admin UI.', icon: 'dashboard' },
        ],
      },
      {
        id: 'customer', after: 'features', kicker: 'CUSTOMER SIDE', title: 'Customer-side functionality',
        items: [
          { title: 'Browse and discover', text: 'Shop page with category filters, sorting, search (backed by a full-text index) and pagination; featured and new-arrival sections on the home page.', icon: 'search' },
          { title: 'Product detail', text: 'Image gallery, size and colour variants with per-variant stock, related products and a recently viewed list.', icon: 'sparkles' },
          { title: 'Bag and wishlist', text: 'Both are stored per signed-in user in the database, so they persist across devices. Guests are asked to sign in before adding.', icon: 'list' },
          { title: 'Checkout', text: 'Choose a saved address, apply a coupon, review server-calculated totals and pay through Razorpay Checkout.', icon: 'payment' },
          { title: 'Account area', text: 'Profile, saved addresses, order history, and an order detail page with a status timeline, cancellation and return requests.', icon: 'users' },
          { title: 'Support pages', text: 'About, Contact (stored for admins), FAQ, Privacy, Terms, newsletter signup and guest order tracking.', icon: 'file' },
        ],
      },
      {
        id: 'admin', after: 'features', kicker: 'ADMIN DASHBOARD', title: 'Admin dashboard',
        lead: 'A separate, protected /admin area with a sidebar of working tools. Badges show how many orders need processing, returns await action and messages are unresolved.',
        items: [
          { title: 'Analytics', text: 'Revenue, order count, customers, average order value, a 30-day sales chart, top products and low-stock alerts.', icon: 'dashboard' },
          { title: 'Orders', text: 'Status workflow (processing, shipped with tracking number, delivered), internal notes and a full order detail view.', icon: 'list' },
          { title: 'Returns and refunds', text: 'Review return requests, mark items received and issue refunds through the Razorpay API.', icon: 'payment' },
          { title: 'Payments', text: 'Payment records with a “check with Razorpay” action to reconcile a payment against the gateway.', icon: 'shield' },
          { title: 'Products and categories', text: 'Create and edit products with variants (size, colour, SKU), upload images to Supabase Storage, manage categories.', icon: 'layers' },
          { title: 'Inventory', text: 'Stock adjustments with a reason, recorded in a stock-movement ledger.', icon: 'database' },
          { title: 'Customers, coupons, messages, settings', text: 'Customer list, percentage or fixed coupons with limits and expiry, contact-message inbox, and store settings for shipping and tax.', icon: 'users' },
        ],
      },
      {
        id: 'database', after: 'stack', kicker: 'DATABASE ARCHITECTURE', title: 'Database architecture',
        lead: 'The PostgreSQL schema lives in four ordered migrations (schema, functions, row-level security, storefront additions) plus a seed file, so the whole database can be rebuilt from the repository.',
        items: [
          { title: '23 tables', text: 'Profiles, addresses, categories, products, images, variants, stock movements, cart, wishlist, coupons, orders, order items, status history, payments, webhook events, coupon redemptions, newsletter, banners, settings, contact messages and more.', icon: 'database' },
          { title: 'Business rules in the database', text: 'Functions such as create_order, mark_order_paid, release_order_stock, expire_unpaid_orders and adjust_stock run the order lifecycle inside transactions.', icon: 'server' },
          { title: 'Enforced status transitions', text: 'A transition table and trigger reject illegal order-status changes and write every change to an order history table.', icon: 'check' },
          { title: 'Money as integer paise', text: 'All amounts are whole numbers in paise, avoiding floating-point errors. create_order rejects a subtotal that does not match.', icon: 'payment' },
          { title: 'Search and performance', text: 'A GIN full-text index on products and composite indexes on orders, images, variants and stock movements.', icon: 'zap' },
        ],
      },
      {
        id: 'auth', after: 'stack', kicker: 'AUTHENTICATION & AUTHORIZATION', title: 'Authentication and authorization',
        items: [
          { title: 'Supabase Auth', text: 'Email registration and login, forgot and reset password, and an auth callback route; sessions are refreshed in Next.js middleware.', icon: 'lock' },
          { title: 'Protected routes', text: 'Middleware redirects signed-out visitors away from /account, /checkout, /wishlist and /admin to login, preserving the destination.', icon: 'shield' },
          { title: 'Admin role', text: 'Admin is a row in an admin_users table. Every admin page and every admin server action re-checks it on the server.', icon: 'users' },
          { title: 'Row-level security', text: 'RLS policies let customers read only their own addresses, orders and payments; browsers cannot write orders at all.', icon: 'database' },
          { title: 'Hardening', text: 'Redirect targets are validated to block open redirects, inputs are validated with Zod, and the checkout endpoint is rate limited.', icon: 'lock' },
        ],
      },
      {
        id: 'payments', after: 'stack', kicker: 'PAYMENT INTEGRATION', title: 'Payment integration using Razorpay',
        lead: 'The payment flow is split between three server endpoints so that no single browser call can mark an order as paid.',
        items: [
          { title: '1 · Create', text: 'The server prices the bag, creates a pending order and reserves stock through the database, then creates a Razorpay order. A retry reuses the same Razorpay order.', icon: 'payment' },
          { title: '2 · Verify', text: 'After checkout, the server verifies the HMAC-SHA256 signature (with a timing-safe comparison) before calling mark_order_paid. Orders belonging to another user are refused.', icon: 'check' },
          { title: '3 · Webhook', text: 'A signed webhook handles payment captured, failed and refund events. Events are de-duplicated by event ID and failed processing is retried.', icon: 'bell' },
          { title: '4 · Expire', text: 'A daily cron route, protected by a secret, releases stock held by unpaid orders after the reservation window.', icon: 'zap' },
          { title: '5 · Refund', text: 'Admins issue refunds from the dashboard through the Razorpay refunds API and the order moves to refunded.', icon: 'payment' },
        ],
      },
      {
        id: 'testing', after: 'stack', kicker: 'TESTING & VERIFICATION', title: 'Testing and verification',
        lead: 'Automated tests and manual end-to-end checks are kept separate, because they prove different things.',
        items: [
          { title: 'Automated: 20 unit tests', text: 'Run with npm test using the Node test runner. They cover pricing, coupons, shipping and tax, order status transitions, Razorpay payment and webhook signature verification, and input validators.', icon: 'check' },
          { title: 'Manual: end-to-end checks', text: 'Flows that need live services (Supabase Auth and Storage, Razorpay checkout, webhook delivery, refunds, admin workflows) follow a written manual test script. They are not covered by the 20 automated tests.', icon: 'list' },
        ],
      },
      {
        id: 'challenges', after: 'stack', kicker: 'CHALLENGES & SOLUTIONS', title: 'Challenges and solutions', layout: 'pairs',
        items: [
          { title: 'Overselling under concurrent orders', problem: 'Two shoppers could buy the last unit at the same moment.', solution: 'create_order locks variant rows, checks stock and reserves it in one transaction; stock is finalized only when payment is verified.' },
          { title: 'Duplicate or missing payment confirmations', problem: 'The browser callback can fail, and Razorpay can deliver a webhook more than once.', solution: 'Both paths call the same idempotent mark_order_paid function, and webhook events are stored by ID so duplicates are ignored.' },
          { title: 'Abandoned checkouts holding stock', problem: 'Closing the payment window leaves reserved stock stuck.', solution: 'Reservations expire; a cron route calls expire_unpaid_orders to cancel the order and release stock.' },
          { title: 'Keeping admin tools private', problem: 'Hiding links is not security.', solution: 'Middleware, the admin layout and each server action all verify the admin role, and service-role keys stay in server-only code.' },
          { title: 'Price tampering', problem: 'Totals sent from the client cannot be trusted.', solution: 'Totals are recomputed from database prices, and the database function rejects any mismatched subtotal.' },
        ],
      },
    ],
    contribution: {
      summary: 'I designed and built Velora Boutique as a full-stack application: the database, the server-side business logic, the customer storefront and the admin dashboard.',
      built: [
        'Customer storefront: shop, product pages, bag, wishlist, checkout, account area',
        'Admin dashboard with orders, returns, payments, inventory, products, coupons and settings',
        'Supabase PostgreSQL schema, functions, triggers and row-level security policies',
        'Razorpay order creation, signature verification, webhook and refund handling',
      ],
      parts: [
        'Next.js App Router pages, server actions and route handlers',
        'Authentication, middleware route protection and admin authorization',
        'Reusable Tailwind CSS components for storefront and admin',
      ],
      tech: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Razorpay', 'Zod'],
      challenges: [
        'Preventing overselling with transactional stock reservation',
        'Making payment confirmation safe and idempotent',
        'Enforcing legal order-status transitions in the database',
      ],
    },
    screenshots: [
      { src: '/projects/velora-boutique/hero.jpg', alt: 'Velora Boutique storefront hero artwork', caption: 'Storefront hero artwork', group: 'Storefront art' },
      { src: '/projects/velora-boutique/editorial.jpg', alt: 'Velora Boutique editorial banner artwork', caption: 'Editorial banner artwork', group: 'Storefront art' },
      { src: '/projects/velora-boutique/sarees.jpg', alt: 'Sarees category artwork', caption: 'Category: Sarees', group: 'Categories' },
      { src: '/projects/velora-boutique/dresses.jpg', alt: 'Dresses category artwork', caption: 'Category: Dresses', group: 'Categories' },
      { src: '/projects/velora-boutique/kurtis.jpg', alt: 'Kurtis and ethnic wear category artwork', caption: 'Category: Kurtis & Ethnic Wear', group: 'Categories' },
      { src: '/projects/velora-boutique/co-ord.jpg', alt: 'Co-ord sets category artwork', caption: 'Category: Co-ord Sets', group: 'Categories' },
      { src: '/projects/velora-boutique/blazer.jpg', alt: 'Structured linen blazer demo product artwork', caption: 'Demo product: Structured Linen Blazer', group: 'Demo products' },
      { src: '/projects/velora-boutique/anarkali.jpg', alt: 'Embroidered anarkali kurta set demo product artwork', caption: 'Demo product: Embroidered Anarkali Set', group: 'Demo products' },
    ],
    screenshotsHeading: {
      kicker: 'VISUALS',
      title: 'Storefront artwork',
      note: 'Artwork shipped with the project: generated illustrations used for the storefront and demo catalogue, not photography and not application screenshots.',
    },
    liveUrl: 'https://velora-boutique-store.vercel.app/',
    repoUrl: 'https://github.com/Nandhinisumathi/velora-boutique',
    note: 'Publicly deployed on Vercel. Automated testing: 20 unit tests pass (pricing, order status transitions, Razorpay signature verification, input validators). End-to-end flows such as checkout, webhooks, refunds and the admin workflow are checked by hand, not by automated tests.',
  },
];

export const statusLabels = {
  realworld: 'Real-world project',
  live: 'Live Deployment',
  demo: 'Completed demo',
  prototype: 'Learning project',
};
