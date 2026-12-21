export type Shot = { file: string; caption: string }; // file lives in /public/projects

export type Project = {
  title: string;
  tag: string;
  images: Shot[];
  description: string;
  highlights?: string[];
  stack: string[];
  pending?: boolean;
  featured?: boolean;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Tripklik — Online Travel Agency Platform",
    tag: "SaaS · Backend",
    featured: true,
    link: "https://v2b2c.tripklik.com/",
    images: [
      { file: "tripklik-ota-home.jpg", caption: "Booking site" },
      { file: "tripklik-ota-results.jpg", caption: "Flight search results" },
      { file: "tripklik-crm-inbox.png", caption: "CRM · Unified inbox" },
      { file: "tripklik-crm-settings.png", caption: "CRM · Channels" },
    ],
    description:
      "A SaaS-based Online Travel Agency platform. I work on the backend services and RESTful APIs that power it, integrate third-party travel providers and external systems, and keep the database and performance healthy in production.",
    highlights: [
      "Third-party integrations with travel service providers and external systems",
      "Backend services and RESTful APIs powering the platform features",
      "Database and performance optimization for reliability",
      "Social Media CRM: companies connect Facebook & Instagram, then reply to and track every conversation from one dashboard, with an admin panel to manage it",
    ],
    stack: ["SaaS", "REST APIs", "Third-party Integrations", "DB Optimization", "Meta Graph API", "CRM"],
  },
  {
    title: "Bareeq — Mobile Car Wash App (Saudi Arabia)",
    tag: "Full Stack · Built for KSA",
    featured: true,
    link: "https://bareeqx.com/ar/landing",
    images: [
      { file: "bareeq-landing.jpg", caption: "Landing page" },
      { file: "bareeq-zones.png", caption: "Coverage zones map" },
      { file: "bareeq-packages.png", caption: "Subscription packages" },
      { file: "bareeq-reports.png", caption: "Reports & analytics" },
      { file: "bareeq-schedule.png", caption: "Work schedules" },
    ],
    description:
      "A mobile steam car-wash service built for the Saudi market: customers book a professional wash at their home, office or anywhere they choose, and the team comes to them. I built it end to end as a full stack engineer, from the customer-facing landing page and booking flow to the operations dashboard that runs the business, and shipped it to production.",
    highlights: [
      "Customer app and bilingual (Arabic / English) landing page with booking, before/after gallery, customer reviews and FAQs",
      "Coverage zones drawn on an interactive map, with work schedules and capacity per time slot and vehicle",
      "Subscription packages with pricing, discounts, wash counts and renewal tracking",
      "Operations dashboard: orders, live map, customers, vehicles, field workers, services and offers",
      "Reports and analytics: revenue, orders, top services and field-worker performance",
    ],
    stack: ["Full Stack", "Admin Dashboard", "Maps & Zones", "Subscriptions", "Bilingual AR/EN", "Production"],
  },
  {
    title: "Aman Car — Auto Repair Workshop System",
    tag: "Full Stack · Management System",
    images: [
      { file: "aman-dashboard.png", caption: "Dashboard" },
      { file: "aman-work-order.png", caption: "Work order" },
      { file: "aman-roles.png", caption: "Roles & permissions" },
    ],
    description:
      "A management system for a car repair workshop with branches in Makkah and Jeddah. Staff issue work orders for each customer and vehicle, track repairs through to delivery and payment, and follow the workshop's accounts from one dashboard, with role-based access for every team member.",
    stack: ["Full Stack", "Dashboard", "Work Orders", "Roles & Permissions", "Multi-branch"],
  },
  {
    title: "Biruni — Multi-tenant Cloud ERP Platform",
    tag: "SaaS · Full Stack · DevOps",
    featured: true,
    images: [
      { file: "biruni-tenants.png", caption: "Tenants & databases" },
      { file: "biruni-subscriptions.png", caption: "Subscriptions" },
    ],
    description:
      "A cloud platform that runs an ERP for many companies at once. Each company gets its own subdomain and its own isolated database, created and managed from a central super-admin panel. I built the platform and was also responsible for deploying it and setting up the wildcard subdomains that route every tenant to its workspace.",
    highlights: [
      "Multi-tenant architecture: one app serving many companies, with a separate database per tenant",
      "Wildcard subdomains: every new company is reachable on its own subdomain automatically",
      "Central admin panel to provision tenants and track database size, environment and status",
      "Plans, packages and subscriptions with trial periods and expiry dates",
      "Prospects CRM, support tickets, failure log and sector-based setup profiles",
      "Handled production deployment end to end",
    ],
    stack: ["Multi-tenancy", "Wildcard Subdomains", "Database per Tenant", "SaaS", "Deployment", "Admin Panel"],
  },
  {
    title: "WAW — Coupon Marketplace",
    tag: "MM2 · Marketplace",
    images: [],
    description:
      "Backend for a multi-country coupon marketplace for selling coupons to vendors: REST APIs, database operations and performance tuning with PHP and Laravel.",
    stack: ["PHP", "Laravel", "REST API", "MySQL"],
  },
];

export const experience = [
  {
    when: "Jan 2026 — Present",
    role: "Backend Developer",
    company: "Tripklik",
    where: "Nasr City, Egypt",
    points: [
      "Develop and maintain backend services for a SaaS-based Online Travel Agency (OTA) platform.",
      "Integrate third-party travel service providers and external systems.",
      "Optimize database operations and backend performance to improve reliability.",
      "Collaborate with cross-functional teams to deliver scalable full-stack solutions.",
      "Built a Social Media CRM that lets companies connect Facebook & Instagram and manage replies and conversations from one dashboard.",
    ],
  },
  {
    when: "Feb 2025 — Dec 2025",
    role: "Backend Developer",
    company: "MM2 – Marketing & Trading",
    where: "Maadi, Egypt",
    points: [
      "Maintained backend functionality for WAW, a multi-country coupon marketplace.",
      "Built backend features, RESTful APIs and database operations with PHP and Laravel.",
      "Optimized database performance and supported reliable day-to-day operations.",
    ],
  },
  {
    when: "Nov 2024 — Jan 2025",
    role: "Full-Stack PHP Developer",
    company: "RQMMMYAT",
    where: "Nasr City, Egypt",
    points: [
      "Developed web application features using PHP and MySQL.",
      "Implemented frontend enhancements with HTML, CSS and JavaScript.",
      "Resolved technical issues and optimized application performance.",
    ],
  },
  {
    when: "May 2024 — Sep 2024",
    role: "Intensive Training Program",
    company: "ITI",
    where: "Information Technology Institute, Benha Branch",
    points: ["Full Stack Web Development using PHP track."],
  },
];

export const skills: Record<string, string[]> = {
  Practices: ["DB Performance Optimization", "SaaS Architecture", "Scalable Backend Design", "REST API Design", "Third-party API Integration"],
  Languages: ["Arabic — Native", "English — Intermediate"],
};

export const links = {
  email: "moatazibrahim04@gmail.com",
  phone: "+201126240502",
  phoneLabel: "+20 112 624 0502",
  github: "https://github.com/Moataz1121",
  linkedin: "https://www.linkedin.com/in/moataz-ibrahim-b458a2224/",
  cv: "/cv/Moataz-Ibrahim-CV.pdf",
};
