/* ------------------------------------------------------------------ */
/*  SINGLE SOURCE OF TRUTH FOR BRANDING + CONTENT                      */
/*  Rebrand the whole website by editing this one file.                */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Blue Orange Tech",
  legalName: "Blue Orange Tech",
  tagline: "Your Complete IT Partner",
  description:
    "IT infrastructure, software development, networking, cybersecurity and business technology solutions — all under one roof.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  location: "Bhubaneswar, Odisha, India",
  contact: {
    phone: "+91 9668977093",
    phoneHref: "tel:+919668977093",
    email: "blueorangetech.bot@gmail.com",
    address: "Panchasakha Nagar, Bhubaneswar, Odisha",
    hours: "Mon–Fri 8:30am–5:30pm · 24/7 for managed clients",
    // Digits only, international format, no "+". Replace with your real number.
    whatsapp: "919668977093",
    whatsappMessage: "Hi Blue Orange Tech, I'd like to discuss an IT project.",
  },
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
  ],
};

export function whatsappHref(message = site.contact.whatsappMessage) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ----------------------------- Services ---------------------------- */

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: string;
  tagline: string;
  summary: string;
  overview: string[];
  features: { title: string; description: string }[];
};

export const services: Service[] = [
  {
    slug: "it-infrastructure-networking",
    title: "IT Infrastructure & Networking",
    short: "Infrastructure & Networking",
    icon: "network",
    tagline: "Robust networks and infrastructure that keep your business always on.",
    summary:
      "Design, build and run the networks, servers and cabling your business depends on — monitored around the clock.",
    overview: [
      "Your network is the foundation everything else runs on. We design and deploy LAN, WAN and Wi-Fi environments that are fast, secure and built to grow with you — from a single office to multi-site operations spanning cities.",
      "From structured cabling and server rooms to firewalls, VPNs and cloud connectivity, we deliver infrastructure that is documented, monitored and supported by engineers who know your environment.",
    ],
    features: [
      { title: "LAN, WAN & Wi-Fi setup", description: "High-performance wired and wireless networks, designed and certified." },
      { title: "Server installation & management", description: "Physical and virtual servers, provisioned, patched and maintained." },
      { title: "Network monitoring", description: "24/7 alerting on outages, saturation and anomalies before users notice." },
      { title: "Firewall & VPN configuration", description: "Perimeter security, site-to-site links and secure remote access." },
      { title: "Structured cabling", description: "Certified Cat6/fibre installs for offices, floors and fit-outs." },
      { title: "Cloud infrastructure", description: "Hybrid and cloud-hosted environments connected seamlessly." },
    ],
  },
  {
    slug: "software-development",
    title: "Software Development",
    short: "Software Development",
    icon: "code",
    tagline: "Custom software, web and mobile apps engineered around your business.",
    summary:
      "From marketing websites to full ERP platforms — software built to fit how your business actually works.",
    overview: [
      "Off-the-shelf software forces your business to work its way. We build the opposite: web applications, mobile apps, customer portals and internal tools shaped around your processes, your data and your growth plans.",
      "We work in modern, well-supported stacks (Next.js, TypeScript, PostgreSQL) and ship in clear milestones, so you always know what is being built, when it lands and what it costs.",
    ],
    features: [
      { title: "Custom business software", description: "Internal tools and platforms that automate your unique workflows." },
      { title: "Website development", description: "Fast, SEO-ready marketing sites that convert visitors into enquiries." },
      { title: "Web applications", description: "Dashboards, portals and customer-facing apps in the browser." },
      { title: "Mobile applications", description: "iOS and Android apps for staff and customers." },
      { title: "ERP & CRM solutions", description: "Implementation and customisation of the systems that run your business." },
      { title: "API integration", description: "Connect your accounting, payments, logistics and third-party tools." },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short: "Cybersecurity",
    icon: "shield",
    tagline: "Protect your data, devices and people with layered, proactive security.",
    summary:
      "Security audits, endpoint protection, monitoring and backup — a layered defence managed by specialists.",
    overview: [
      "Threats target businesses of every size, and most incidents exploit known, unpatched gaps. We take a layered approach: assess your risk, harden your systems, monitor continuously and make recovery fast if the worst happens.",
      "From security audits and endpoint protection to backup and disaster recovery, we help you meet obligations, protect customer trust and sleep at night.",
    ],
    features: [
      { title: "Security audits", description: "A clear report of your risks, ranked by impact, with a fix plan." },
      { title: "Endpoint protection", description: "Managed antivirus, EDR and device hardening across your fleet." },
      { title: "Data protection", description: "Encryption, access control and data-loss prevention." },
      { title: "Security monitoring", description: "Continuous alerting on suspicious activity and intrusions." },
      { title: "Backup & disaster recovery", description: "Tested, automated backups with rapid restore targets." },
      { title: "Staff awareness training", description: "Phishing simulations and training that reduce human risk." },
    ],
  },
  {
    slug: "hardware-technical-support",
    title: "Hardware & Technical Support",
    short: "Hardware & Support",
    icon: "wrench",
    tagline: "Fast, friendly hardware and end-user support — on-site and remote.",
    summary:
      "Keep your people working: desktop and laptop support, hardware repairs, printers and annual maintenance contracts.",
    overview: [
      "When a laptop dies or a printer stops, productivity stops with it. Our support team resolves everyday issues fast — remotely in minutes, on-site across Bhubaneswar when hands are needed.",
      "Annual maintenance contracts (AMC) give you predictable costs and a single number to call for everything with a power button.",
    ],
    features: [
      { title: "Desktop & laptop support", description: "Setup, upgrades, repairs and replacements for your team." },
      { title: "Hardware troubleshooting", description: "Diagnosis and resolution of servers, workstations and devices." },
      { title: "Printer & peripherals", description: "Network printers, scanners, POS and office devices kept working." },
      { title: "IT AMC services", description: "Annual maintenance contracts with predictable monthly cost." },
      { title: "Remote technical support", description: "Secure remote assistance that fixes most issues in minutes." },
      { title: "Procurement & lifecycle", description: "Right-sized purchasing, asset tracking and refresh planning." },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    short: "Cloud & DevOps",
    icon: "cloud",
    tagline: "Move to the cloud and ship faster with automated, managed infrastructure.",
    summary:
      "Cloud migration, hosting, CI/CD automation and infrastructure management on Azure and AWS.",
    overview: [
      "The cloud rewards businesses that plan and punishes those that lift-and-shift blindly. We assess your workloads, design the right landing zone and migrate with zero surprises — often reducing cost along the way.",
      "Then we keep it fast: infrastructure as code, automated CI/CD pipelines, monitoring and cost management, so deployments are boring and bills are predictable.",
    ],
    features: [
      { title: "Cloud migration", description: "Assessment-first migration of servers, apps and data to Azure/AWS." },
      { title: "Cloud hosting", description: "Managed hosting for websites, apps and business systems." },
      { title: "Server deployment", description: "Cloud and hybrid servers provisioned securely in hours, not weeks." },
      { title: "CI/CD automation", description: "Automated build, test and release pipelines for your software." },
      { title: "Infrastructure as code", description: "Repeatable, versioned environments with Terraform/Bicep." },
      { title: "Cloud cost management", description: "Right-sizing and governance that keeps cloud bills sane." },
    ],
  },
  {
    slug: "it-consulting-managed-services",
    title: "IT Consulting & Managed Services",
    short: "Consulting & Managed IT",
    icon: "compass",
    tagline: "Strategic technology guidance and fully managed IT, end to end.",
    summary:
      "Your entire IT department — or the expert guidance to steer your own — with plans that scale with you.",
    overview: [
      "Most growing businesses do not need more tools; they need a coherent plan and someone accountable for it. We act as your IT department: strategy, budgeting, vendors, projects and day-to-day operations under one roof.",
      "Whether you need a virtual CIO for a few days a month or fully managed IT with 24/7 support, you get clear advice in plain English and one team that owns the outcome.",
    ],
    features: [
      { title: "IT consulting", description: "Independent, plain-English advice on technology decisions." },
      { title: "Annual maintenance contracts", description: "Proactive care for your entire environment, billed simply." },
      { title: "IT infrastructure planning", description: "Roadmaps and budgets aligned to where the business is going." },
      { title: "Business technology solutions", description: "Systems selection and rollout for operations, sales and finance." },
      { title: "24/7 support plans", description: "Round-the-clock helpdesk and emergency response for critical ops." },
      { title: "vCIO & vendor management", description: "Strategy sessions and supplier coordination, handled for you." },
    ],
  },
];

/* ---------------------------- Industries --------------------------- */

export const industries = [
  { icon: "heart", name: "Healthcare & Clinics", description: "Reliable, compliant systems for practices and clinic groups — from patient Wi-Fi to secure records." },
  { icon: "bank", name: "Finance & Insurance", description: "Security-first infrastructure, data protection and audit-ready controls." },
  { icon: "store", name: "Retail & E-commerce", description: "Store networks, POS, inventory systems and online stores that scale." },
  { icon: "school", name: "Education", description: "Safe, managed IT for schools and campuses — content filtering to device fleets." },
  { icon: "factory", name: "Manufacturing & Logistics", description: "ERP systems, shop-floor connectivity and OT/IT integration." },
  { icon: "crane", name: "Real Estate & Construction", description: "Site connectivity, mobility and the tools that keep projects moving." },
  { icon: "briefcase", name: "Professional Services", description: "Managed IT for firms that bill by the hour and cannot afford downtime." },
  { icon: "hotel", name: "Hospitality", description: "Guest Wi-Fi, booking systems and POS that never miss a service." },
];

/* ----------------------------- Projects ---------------------------- */

export type Project = {
  title: string;
  industry: string;
  serviceSlug: string;
  year: string;
  summary: string;
  results: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    title: "Multi-Site Network Modernisation",
    industry: "Retail Group",
    serviceSlug: "it-infrastructure-networking",
    year: "2025",
    summary:
      "Replaced an ageing WAN across 12 stores with SD-WAN, unified Wi-Fi and central cloud management.",
    results: ["99.98% uptime achieved", "60% faster inter-site links", "Single-pane network management"],
    stack: ["SD-WAN", "Ubiquiti", "Azure"],
  },
  {
    title: "Custom ERP Implementation",
    industry: "Manufacturing",
    serviceSlug: "software-development",
    year: "2025",
    summary:
      "Designed and built a modular ERP covering inventory, production scheduling and dispatch for a growing manufacturer.",
    results: ["35% reduction in stock waste", "Real-time production dashboards", "4-week rollout per site"],
    stack: ["Next.js", "PostgreSQL", "Node.js"],
  },
  {
    title: "Cloud Migration & DevOps",
    industry: "Financial Services",
    serviceSlug: "cloud-devops",
    year: "2024",
    summary:
      "Migrated legacy on-premise servers to Azure with infrastructure as code and automated CI/CD pipelines.",
    results: ["45% lower infrastructure cost", "Zero-downtime deployments", "Recovery from days to minutes"],
    stack: ["Azure", "Terraform", "GitHub Actions"],
  },
  {
    title: "Healthcare Security Overhaul",
    industry: "Healthcare",
    serviceSlug: "cybersecurity",
    year: "2024",
    summary:
      "Endpoint protection, access control, security monitoring and backup across a five-clinic group.",
    results: ["100% endpoint coverage", "Ransomware-ready recovery", "Compliance passed first attempt"],
    stack: ["Microsoft 365", "EDR", "Veeam"],
  },
  {
    title: "24/7 Managed IT Partnership",
    industry: "Legal",
    serviceSlug: "it-consulting-managed-services",
    year: "2025",
    summary:
      "Full managed IT agreement: helpdesk, patching, asset lifecycle and after-hours emergency cover for a law firm.",
    results: ["8-minute median response", "40% fewer tickets year-on-year", "Predictable monthly cost"],
    stack: ["RMM", "PSA", "Microsoft 365"],
  },
  {
    title: "E-commerce Platform Build",
    industry: "Retail",
    serviceSlug: "software-development",
    year: "2024",
    summary:
      "Designed and built a high-conversion online store integrated with in-store inventory and payments.",
    results: ["2.3× online revenue growth", "Sub-second page loads", "Real-time stock sync with ERP"],
    stack: ["Next.js", "Stripe", "PostgreSQL"],
  },
];

/* -------------------------- Support plans -------------------------- */

export const supportPlans = [
  {
    name: "Essential",
    blurb: "For small teams that need a dependable safety net.",
    featured: false,
    features: [
      "Business-hours helpdesk (9–5, Mon–Fri)",
      "Remote support & troubleshooting",
      "Operating system & patch management",
      "Backup monitoring",
      "Monthly IT health report",
    ],
  },
  {
    name: "Business",
    blurb: "For growing businesses that need certainty every day.",
    featured: true,
    features: [
      "Extended-hours helpdesk",
      "On-site support across Bhubaneswar",
      "Proactive 24/7 monitoring & alerting",
      "Backup verification & recovery testing",
      "Vendor management included",
      "Quarterly technology review",
    ],
  },
  {
    name: "Enterprise",
    blurb: "For mission-critical operations that can never wait.",
    featured: false,
    features: [
      "24/7 priority helpdesk",
      "Dedicated account manager",
      "1-hour emergency response",
      "Security operations & compliance support",
      "Annual strategy & budgeting roadmap",
    ],
  },
];

/* ------------------------------- FAQs ------------------------------ */

export const faqs = [
  {
    q: "How fast do you respond to a support request?",
    a: "Business-plan clients get a response within 4 business hours, and critical issues on Enterprise plans are acknowledged within 1 hour, 24/7. Most remote issues are resolved on the first contact.",
  },
  {
    q: "Do you support businesses outside Bhubaneswar?",
    a: "Yes. We support clients remotely across India. On-site coverage is available across Bhubaneswar and Odisha, with regional visits arranged as part of managed agreements.",
  },
  {
    q: "Can you work alongside our existing IT person or team?",
    a: "Absolutely — co-managed IT is one of our most popular models. We handle monitoring, security and specialist projects while your internal team stays in control.",
  },
  {
    q: "What is an AMC and is it worth it?",
    a: "An Annual Maintenance Contract covers proactive maintenance, patching and support for a fixed recurring cost. It almost always costs less than a single serious outage, and it turns unpredictable IT bills into a flat monthly number.",
  },
  {
    q: "Do you offer emergency after-hours support?",
    a: "Yes. Business plans include arranged after-hours cover, and Enterprise plans include genuine 24/7 emergency response with a 1-hour acknowledgement target.",
  },
  {
    q: "Will you help us move to the cloud?",
    a: "Yes — starting with an assessment. We map your workloads, estimate costs, identify risks and then migrate in stages with rollback plans, so nothing is disrupted mid-move.",
  },
];

/* --------------------------- Testimonials -------------------------- */

export const testimonials = [
  {
    quote:
      "Blue Orange Tech rebuilt our network across three sites. Downtime went from a weekly event to virtually zero — and the monthly report means we always know where we stand.",
    name: "Operations Manager",
    role: "Multi-site Retail Group",
  },
  {
    quote:
      "They delivered a custom ERP that finally fits how we manufacture. The return on investment was obvious within the first quarter.",
    name: "Managing Director",
    role: "Manufacturing Company",
  },
  {
    quote:
      "Fast, honest and always available. Their managed support plan is the best operational decision we made this year.",
    name: "Practice Principal",
    role: "Legal Firm",
  },
];

/* ------------------------------ Stats ------------------------------ */

export const stats = [
  { value: "12+", label: "Years of experience" },
  { value: "250+", label: "Projects delivered" },
  { value: "150+", label: "Clients supported" },
  { value: "99.9%", label: "Average client uptime" },
];

/* --------------------------- Why choose us ------------------------- */

export const whyChooseUs = [
  "One accountable partner for all of your technology",
  "Proactive 24/7 monitoring — not break-fix firefighting",
  "Security-first engineering on every project",
  "Clear communication and plain-English advice",
  "Local Bhubaneswar team with enterprise-grade capability",
  "Flexible plans that scale as your business grows",
];

export const expectations = [
  { icon: "lifebuoy", title: "Rapid response", text: "Critical issues acknowledged in minutes, not days." },
  { icon: "shield", title: "Security-first", text: "Every change is assessed against security best practice." },
  { icon: "activity", title: "Proactive monitoring", text: "We fix problems before your team ever notices them." },
  { icon: "report", title: "Plain-English reporting", text: "Monthly reports you can actually read and act on." },
];

/* ------------------------- Products catalogue ---------------------- */
/*  Products we supply. Prices are quoted on request — clients add     */
/*  products to a quote list and submit a quotation request.           */

export type ProductCategory = { id: string; name: string; icon: string };

export type Product = {
  id: string;
  name: string;
  category: string; // productCategories[].id
  brands: string;
  icon: string;
  blurb: string;
  specs: string[];
};

export const productCategories: ProductCategory[] = [
  { id: "laptops-desktops", name: "Laptops & Desktops", icon: "laptop" },
  { id: "servers-storage", name: "Servers & Storage", icon: "server" },
  { id: "networking", name: "Networking", icon: "network" },
  { id: "security-surveillance", name: "Security & Surveillance", icon: "shield" },
  { id: "office-hardware", name: "Office Hardware", icon: "printer" },
  { id: "software-licences", name: "Software & Licences", icon: "appwindow" },
];

export const products: Product[] = [
  {
    id: "business-laptops",
    name: "Business Laptops",
    category: "laptops-desktops",
    brands: "Lenovo · HP · Dell · ASUS",
    icon: "laptop",
    blurb: "Business-grade laptops with Pro operating systems, TPM security and onsite warranty options.",
    specs: ["Windows 11 Pro / macOS", "3-year onsite warranty options", "Volume pricing for teams"],
  },
  {
    id: "custom-workstations",
    name: "Custom Workstations & Desktops",
    category: "laptops-desktops",
    brands: "Built-to-order",
    icon: "monitor",
    blurb: "Workstations spec'd for CAD, video editing, development and data work — built and supported by us.",
    specs: ["Spec'd to your software", "Cable-managed & tested", "Local warranty support"],
  },
  {
    id: "rack-servers",
    name: "Rack & Tower Servers",
    category: "servers-storage",
    brands: "Dell PowerEdge · HPE ProLiant",
    icon: "server",
    blurb: "File, application and virtualisation servers — supplied, configured and deployed by our engineers.",
    specs: ["RAID & virtualisation ready", "Installed & configured", "Ongoing management available"],
  },
  {
    id: "nas-backup-storage",
    name: "NAS & Backup Storage",
    category: "servers-storage",
    brands: "Synology · QNAP",
    icon: "harddrive",
    blurb: "Network storage and backup targets with automated, tested backups for ransomware recovery.",
    specs: ["Automated backup jobs", "Offsite & cloud replication", "Immutable snapshot options"],
  },
  {
    id: "managed-switches",
    name: "Managed Network Switches",
    category: "networking",
    brands: "Cisco · Aruba · Ubiquiti · TP-Link",
    icon: "network",
    blurb: "PoE and core switches for offices, floors and multi-site networks — configured and documented.",
    specs: ["PoE for APs & cameras", "VLANs & QoS configured", "Cabling certification included"],
  },
  {
    id: "wifi-access-points",
    name: "Wi-Fi 6 / 6E Access Points",
    category: "networking",
    brands: "Ubiquiti · Aruba · TP-Link Omada",
    icon: "wifi",
    blurb: "Seamless whole-office wireless with guest networks, roaming and cloud management.",
    specs: ["Site survey included", "Guest & staff separation", "Cloud-managed fleets"],
  },
  {
    id: "firewall-appliances",
    name: "Firewall & VPN Appliances",
    category: "security-surveillance",
    brands: "Fortinet · SonicWall · Ubiquiti",
    icon: "shield",
    blurb: "Next-generation firewalls with intrusion prevention, content filtering and secure remote access.",
    specs: ["NGFW with IPS & filtering", "Site-to-site & remote VPN", "Managed by our security team"],
  },
  {
    id: "cctv-surveillance",
    name: "IP CCTV & NVR Systems",
    category: "security-surveillance",
    brands: "Hikvision · Dahua · Axis",
    icon: "video",
    blurb: "High-definition camera systems with remote viewing, motion alerts and long-retention recording.",
    specs: ["4K cameras & NVR bundles", "Remote mobile viewing", "Installs certified & warrantied"],
  },
  {
    id: "access-control",
    name: "Door Access Control",
    category: "security-surveillance",
    brands: "Hikvision · ZKTeco · Schneider",
    icon: "keyround",
    blurb: "Card, fob and biometric door access with audit trails — for offices, server rooms and stores.",
    specs: ["Card, fob & biometric", "Time & attendance ready", "Audit trails & alerts"],
  },
  {
    id: "printers-mfps",
    name: "Laser Printers & MFPs",
    category: "office-hardware",
    brands: "HP · Brother · Canon",
    icon: "printer",
    blurb: "Network printers and multifunction devices with scan-to-email, follow-me printing and toner plans.",
    specs: ["Network & secure print", "Scan-to-email/SharePoint", "Toner & service plans"],
  },
  {
    id: "ups-systems",
    name: "UPS & Power Protection",
    category: "office-hardware",
    brands: "APC · Eaton",
    icon: "plugzap",
    blurb: "Uninterruptible power for servers, networks and workstations — sized, installed and monitored.",
    specs: ["Sized to your load", "Graceful shutdown setup", "Rack & tower options"],
  },
  {
    id: "microsoft-365",
    name: "Microsoft 365 Licences",
    category: "software-licences",
    brands: "Microsoft CSP",
    icon: "appwindow",
    blurb: "Business Email, Teams, Office apps and cloud storage — licensed, migrated and supported monthly.",
    specs: ["Monthly billing, no lock-in", "Mail migration included", "Local support desk"],
  },
  {
    id: "endpoint-security",
    name: "Antivirus & Endpoint Security",
    category: "software-licences",
    brands: "Microsoft Defender · ESET · Bitdefender",
    icon: "lock",
    blurb: "Managed endpoint protection across your fleet, with alerting and response handled by us.",
    specs: ["Managed detection & response", "Central console reporting", "Per-device monthly pricing"],
  },
];
