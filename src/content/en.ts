import type { Content } from "./types";

export const en: Content = {
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Client Webs", href: "#client-web" },
    { label: "Competitions", href: "#competitions" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    greeting: "Hi, I'm",
    role: "IT Student · Developer & CAD Draughtsman · Ostrava, Czechia",
    bio: "I build web, VR and AI applications, draft technical CAD documentation, and run my own enterprise homelab infrastructure. Most of what I know comes from building things from scratch.",
    ctaProjects: "Projects",
    ctaContact: "Get in touch",
    trustSecondary: "Samsung Solve for Tomorrow · TOP 30 (SKAPLAR)",
    metrics: [
      {
        value: "2× 1st Place",
        label: "AT&T Hackathon 2026",
        detail: "Overall Winner + Best Idea · CZK\u00A025,000",
      },
      {
        value: "TOP 30",
        label: "Samsung Solve for Tomorrow",
        detail: "Advanced to Round 2 (CZ/SK) with SKAPLAR",
      },
      {
        value: "10+",
        label: "Live Webs & Apps",
        detail: "VR coach, 3D planner, booking systems & games",
      },
      {
        value: "2 Years",
        label: "CAD Drafting & 37U Lab",
        detail: "ZWCAD at Maxxi-Therm + Proxmox home server",
      },
    ],
  },
  highlight: {
    kicker: "AT&T Hackathon Junior 2026 · Brno · Team AYA",
    title: "Two first places and CZK\u00A025,000 in 24 hours",
    text: "With team AYA we built NoPrez in a single day — a Unity VR application for Meta Quest that analyses the speaker's gestures, voice and delivery and gives live feedback in front of a virtual audience. The jury awarded it both Overall Winner and Best Idea. Since the hackathon, I have expanded it into a full web and VR platform at noprez.com.",
    tags: ["Unity 6", "Meta Quest 2/3", "Cloudflare Workers & D1", "AI Analysis", "CZK 25,000"],
    image: "/images/hackathon-winner.jpg",
    imageAlt: "Team AYA on stage at AT&T Hackathon Junior 2026 in Brno holding the CZK 25,000 winner check and certificates",
    photoTag: "BRNO · 2026 · TEAM AYA",
    photoCaption: "Receiving the CZK 25,000 check — Overall Winner and Best Idea at AT&T Hackathon Junior 2026.",
    ctaLabel: "Visit noprez.com",
    ctaHref: "https://noprez.com",
  },
  competitions: {
    title: "Competitions & Awards",
    lead: "Hackathons and innovation challenges where my projects went in front of juries and live users.",
    projectLabel: "Project",
    items: [
      {
        name: "AT&T Hackathon Junior",
        place: "Brno, Czechia · Team AYA",
        year: "2026",
        project: "NoPrez",
        description:
          "Built a VR public-speaking coach in Unity for Meta Quest in 24 hours with live voice, gesture and delivery analysis in front of a virtual audience.",
        result: "2× 1st place: Overall Winner & Best Idea (CZK 25,000)",
        href: "https://noprez.com",
        linkLabel: "noprez.com",
      },
      {
        name: "Samsung Solve for Tomorrow",
        place: "Czechia & Slovakia · JA Czech · Team Atama",
        year: "2026/2027",
        project: "SKAPLAR",
        description:
          "National innovation competition by Samsung and JA Czech. Our screen-free, subscription-free modular smart wristband concept advanced among dozens of student teams.",
        result: "Advanced to Round 2 · TOP 30 teams",
        href: "https://skaplar.com",
        linkLabel: "skaplar.com",
      },
      {
        name: "Samsung Innovation Sprint",
        place: "Žilina, Slovakia",
        year: "2026",
        project: "SKAPLAR (Modular Wristband)",
        description:
          "International presentation and validation of a modular wearable electronics concept where users assemble only the sensors and features they truly want.",
        result: "International concept showcase",
        href: "https://skaplar.com",
        linkLabel: "skaplar.com",
      },
    ],
    photos: [
      {
        src: "/images/hackathon-hall.jpg",
        alt: "Group photo of participants, mentors and winners at AT&T Hackathon Junior 2026 in Brno",
        tag: "FIG. 02 / AT&T HACKATHON JUNIOR 2026",
        caption: "AT&T Hackathon Junior 2026 finale in Brno — all participating student teams, mentors and winners.",
      },
      {
        src: "/images/noprez-vr.jpg",
        alt: "3D virtual presentation hall inside NoPrez for Meta Quest showing a speaker avatar",
        tag: "FIG. 03 / NOPREZ · UNITY 6 VR HALL",
        caption: "Inside a 3D presentation hall in NoPrez — live gesture tracking, headset view and 3rd-person replay capture.",
      },
    ],
  },
  projects: {
    title: "Selected Projects",
    lead: "Live apps, competition winners, 3D worlds and custom tools taken from concept to deployment.",
    items: [
      {
        title: "NoPrez",
        tagline: "VR public-speaking coach & AI portal",
        badge: "AT&T Hackathon · 2× 1st Place",
        description:
          "What started as a 24-hour hackathon winner grew into a full platform: a Unity 6 VR app for Meta Quest 2/3 (5 virtual halls, hand-tracking, Stage HUD, Q&A and 3rd-person recording) paired with a Cloudflare Workers & D1 web portal, MediaPipe 3D avatar, AI coaching reports and a self-hosted encrypted S3 render pipeline.",
        tags: ["Unity 6", "Meta Quest", "Cloudflare Workers & D1", "MediaPipe", "AI Coach", "RustFS S3"],
        icon: "vr",
        image: "/images/noprez-web.jpg",
        imageAlt: "NoPrez web portal — VR presentation and exam rehearsal with an AI coach for Meta Quest",
        links: [
          { label: "noprez.com", href: "https://noprez.com", kind: "live" },
          { label: "GitHub", href: "https://github.com/NoPrez", kind: "repo" },
        ],
      },
      {
        title: "SKAPLAR",
        tagline: "Screen-free modular smart wristband",
        badge: "Samsung Solve for Tomorrow · TOP 30",
        description:
          "A wearable the size of a hair tie built from swappable snap-on modules. Instead of a smartwatch full of notifications and subscriptions, you pick only the data you care about: heart rate, GPS, gestures, sleep phases, UV or contactless payments over BLE and NFC — backed by custom Blender product renders and an interactive web studio.",
        tags: ["Modular Design", "BLE / NFC", "Blender 3D", "Next.js", "Open Source"],
        icon: "band",
        image: "/images/skaplar-terracotta.jpg",
        imageAlt: "Photorealistic 3D Blender render of the SKAPLAR modular smart wristband in terracotta finish",
        links: [
          { label: "skaplar.com", href: "https://skaplar.com", kind: "live" },
          { label: "GitHub", href: "https://github.com/JakoubekYT/Skaplar1", kind: "repo" },
        ],
      },
      {
        title: "MAXXI-THERM · Web & AI DWG",
        tagline: "HVAC office redesign & AI CAD converter",
        badge: "CAD Automation & Web",
        description:
          "Architectural web redesign and identity for an Ostrava HVAC/MEP engineering firm paired with a custom internal AI converter: turns native vector CAD PDFs in under a second (with Czech CID font repair and associative ISO-25 dimensions) as well as scanned on-site sketches calibrated 1:1 into production .dwg and ZWCAD scripts.",
        tags: ["Next.js", "Python AI", "ZWCAD / DWG", "OCR & Apple Vision", "HVAC / MEP"],
        icon: "cad",
        image: "/images/maxxitherm.jpg",
        imageAlt: "MAXXI-THERM HVAC engineering website redesign featuring an isometric building services cutaway",
        links: [
          { label: "maxxitherm.vercel.app", href: "https://maxxitherm.vercel.app", kind: "live" },
        ],
      },
      {
        title: "Vanto Studio",
        tagline: "Custom website & in-house booking platform",
        badge: "Full-stack & Booking",
        description:
          "Bespoke website for a private Ostrava barbershop engineered with a custom booking and administration platform — Google OAuth authentication, role-based staff scheduling, database storage and automated booking confirmation and cancellation emails.",
        tags: ["Next.js", "TypeScript", "Google OAuth", "Admin & DB", "Email Automation"],
        icon: "web",
        image: "/images/vanto-studio.jpg",
        imageAlt: "Vanto Studio — private Ostrava barbershop website with a custom booking platform",
        links: [
          { label: "vanto-studio.vercel.app", href: "https://vanto-studio.vercel.app", kind: "live" },
        ],
      },
      {
        title: "KREATIV STUDIO · IKEA 3D/VR",
        tagline: "Interactive 3D & Quest VR interior planner",
        badge: "3D Configurator & WebVR",
        description:
          "Browser-based 3D apartment and room planner featuring live IKEA catalogue search, AI photo-to-3D furniture generation, 2D floorplan and dollhouse views, and 1:1 scale virtual reality walkthroughs for Meta Quest.",
        tags: ["TypeScript", "Next.js", "Three.js / WebGL", "Quest VR", "AI Photo-to-3D"],
        icon: "cube",
        image: "/images/vr-ikea.jpg",
        imageAlt: "KREATIV STUDIO — interactive 3D and VR interior configurator with IKEA catalogue",
        links: [
          { label: "vr-ikea.vercel.app", href: "https://vr-ikea.vercel.app", kind: "live" },
          { label: "GitHub", href: "https://github.com/JakoubekYT/VR-Ikea", kind: "repo" },
        ],
      },
      {
        title: "Delivery Syndicate",
        tagline: "3D multiplayer parkour & economy browser game",
        badge: "Multiplayer 3D Game",
        description:
          "Full 3D multiplayer parkour and live-economy game running straight in the browser with zero external 3D models. Features three vertical city districts, Rapier3D physics, an authoritative 20 Hz Node.js WebSocket server, contracts, syndicates and procedural WebAudio.",
        tags: ["Three.js", "Rapier3D", "Node.js WebSockets", "WebAudio", "TypeScript"],
        icon: "game",
        image: "/images/delivery-syndicate.jpg",
        imageAlt: "Gameplay screenshot of the 3D multiplayer parkour game Delivery Syndicate on a twilight rooftop",
      },
    ],
    clientStudio: {
      kicker: "Ostrava Client Webs & Live Prototypes",
      title: "Deployed local business websites & design concepts",
      lead: "Live web builds and tailored concepts for local businesses in Ostrava — from booking integrations (Altegio, Bookio, Reservio) to interactive savings calculators.",
      visitLabel: "Open site",
      featured: [
        {
          name: "LÁSKA Beauty Studio",
          sector: "Cosmetics & Skincare · Ostrava",
          note: "Editorial visual language, searchable treatment pricing and direct Altegio booking integration.",
          href: "https://laska-beauty-ostrava.vercel.app",
          image: "/images/laska-studio.jpg",
          imageAlt: "Website concept for LÁSKA Beauty Studio in Ostrava",
        },
        {
          name: "BRIF Barbershop",
          sector: "Barbershop · Ostrava-Hrabůvka",
          note: "Minimal typographic identity with service pricing, barber profiles, gift vouchers and Bookio booking.",
          href: "https://brif1.vercel.app",
          image: "/images/brif-barbershop.jpg",
          imageAlt: "Website concept for BRIF Barbershop in Ostrava-Hrabůvka",
        },
      ],
      directory: [
        {
          name: "HOLLY Men's Salon",
          sector: "Barbershop · Ostrava",
          note: "Clean presentation with Reservio booking integration",
          href: "https://navrh-holly.vercel.app",
        },
        {
          name: "LPGeko.cz",
          sector: "Auto Service & LPG Conversions",
          note: "Interactive LPG fuel savings & ROI calculator",
          href: "https://lpgeko-ostrava-eight.vercel.app",
        },
        {
          name: "Head Spa Ostrava",
          sector: "Wellness & Hair Care",
          note: "Editorial ritual showcase and booking flow",
          href: "https://navrh-head-spa-ostrava.vercel.app",
        },
        {
          name: "Autoservis LM",
          sector: "Vehicle Service · Ostrava",
          note: "Structured service catalogue and quick inquiry flow",
          href: "https://navrh-autoservis-lm.vercel.app",
        },
        {
          name: "Studio Boogie",
          sector: "Hair & Beauty Studio",
          note: "Modern editorial website concept",
          href: "https://navrh-studio-boogie.vercel.app",
        },
      ],
    },
    secondaryItems: [
      {
        label: "Infrastructure & Hardware",
        title: "37U Server Rack, Proxmox Homelab & Custom PCs",
        tagline: "Private cloud, ZFS RAID 1 storage & desktop builds",
        description:
          "Self-engineered home infrastructure inside a 37U industrial rack running a dual-Xeon server (24 threads, 78 GB RAM) with Proxmox VE 9, ZFS Mirror RAID 1, isolated Ubuntu VMs, AES-256 encrypted RustFS S3 storage (with S3 Multipart and HTTP 206 video seeking for NoPrez), Coolify, Pelican Panel, Tailscale VPN and Cloudflare Tunnel — alongside custom desktop PC builds, cooling tuning and diagnostics.",
        tags: ["Proxmox VE 9", "ZFS Mirror", "RustFS S3 (AES-256)", "Coolify", "Cloudflare Tunnel", "Tailscale", "PC Hardware"],
        icon: "server",
      },
      {
        label: "Web & AI",
        title: "AI Chatbot & E-commerce",
        tagline: "A custom AI assistant connected to a shop",
        description:
          "A web application connecting a custom AI chatbot with e-commerce catalogue features and automated customer communication over REST APIs.",
        tags: ["JavaScript", "AI Chatbot", "E-commerce", "REST API"],
        icon: "chat",
      },
      {
        label: "3D & Visualisation",
        title: "3D Graphics & Visualisation in Blender",
        tagline: "Models, materials and photorealistic renders",
        description:
          "Custom 3D models, scenes and product visualisations in Blender – from geometry and procedural materials through studio lighting to final renders for SKAPLAR and standalone scenes.",
        tags: ["Blender", "3D Modelling", "Materials", "Rendering"],
        icon: "cube",
      },
    ],
  },
  experience: {
    title: "Experience",
    lead: "Two years of technical drafting, internal AI tooling and live event IT operations.",
    items: [
      {
        organization: "Maxxi-Therm",
        role: "CAD designer / draughtsman & internal tooling developer",
        meta: "2 years",
        points: [
          "Creating 2D technical documentation in ZWCAD.",
          "Designing air-conditioning, HVAC and building services (MEP) systems.",
          "Redrawing existing building documentation for building passports.",
          "Building the new company website and an internal AI converter from PDFs and field sketches into .dwg drawings.",
        ],
      },
      {
        organization: "Colours of Ostrava / Dolní Vítkovice",
        role: "Event and IT support",
        meta: "part-time",
        points: [
          "Managing VIP accreditations and installing festival branding.",
          "On-site technical and IT support – building and dismantling server racks, managing mobile network routers.",
        ],
      },
    ],
  },
  skills: {
    title: "Skills",
    lead: "Tools and technologies I have actually built products and operated infrastructure with.",
    items: [
      {
        title: "Programming languages",
        items: ["TypeScript", "JavaScript (ES6+)", "Python", "C#", "C", "Java", "HTML5", "CSS3", "SQL"],
      },
      {
        title: "Web, 3D and VR",
        items: ["Next.js & React", "Tailwind CSS", "Unity 6 (Meta Quest)", "Three.js & Rapier3D", "Cloudflare Workers & D1", "Node.js", "Phaser.js", "REST API"],
      },
      {
        title: "AI and automation",
        items: ["AI apps & chatbots", "MediaPipe & voice/vision analysis", "AI & OCR CAD conversion", "Data analysis"],
      },
      {
        title: "Infrastructure & DevOps",
        items: ["Proxmox VE & ZFS", "Linux (Ubuntu Server)", "Docker & Coolify", "RustFS S3 (AES-256)", "Cloudflare Tunnel & Tailscale", "Git & GitHub"],
      },
      {
        title: "CAD and 3D graphics",
        items: ["ZWCAD (HVAC, building services)", "Blender", "3D modelling & product renders"],
      },
      {
        title: "Embedded, PLC & databases",
        items: ["PLC programming (SCL, Ladder)", "TIA Portal", "Microcontrollers (MCUXpresso IDE)", "MS Access & SQL", "Network hardware management"],
      },
    ],
  },
  certifications: {
    title: "Certifications",
    lead: "Public badges from Credly issued by Cisco Networking Academy. Every certificate can be verified online.",
    profile: "Credly profile",
    verify: "Verify",
  },
  education: {
    title: "Education",
    school: "SPŠEI Ostrava",
    fullName: "Secondary Technical School of Electrical Engineering and IT, Ostrava",
    fieldLabel: "Field",
    field: "Information technology",
    focusLabel: "Focus",
    focus: "Programming and software development",
    status: "Studying",
  },
  contact: {
    title: "Contact",
    heading: "Let's build something",
    lead: "A custom website, booking platform, VR/AI prototype or technical drawings? The easiest way is email.",
    copy: "Copy",
    copied: "Copied",
    elsewhere: "Elsewhere",
    githubNote: "Open repositories & code",
    formTitle: "Send a message",
    formLead: "Name, email and a few lines about what you want to build.",
    formName: "Name",
    formNamePlaceholder: "Your name",
    formEmail: "Email",
    formEmailPlaceholder: "you@example.com",
    formMessage: "Message",
    formMessagePlaceholder: "What do you want to build?",
    formSubmit: "Open email",
    formNote: "The form opens your email client with the message ready. Nothing is stored.",
    formOpening: "Opening your email client…",
  },
  footer: {
    built: "Built with Next.js",
    backToTop: "Top",
    sectionsLabel: "Sections",
    detailsLabel: "Details",
    elsewhereLabel: "Elsewhere",
    note: "Portfolio 2026 · Ostrava",
  },
  gallery: {
    recordTitle: "Track record",
    recordLead: "Competitions, experience, certifications and education in one place.",
    hardwareLabel: "Infrastructure & Hardware",
  },
  logoCloud: {
    caption: "Tools I actually build with",
  },
  ui: {
    theme: "Toggle light and dark theme",
    language: "Language",
    skip: "Skip to content",
    nav: "Navigation",
    portfolio: "Portfolio 2026 · Ostrava",
    metricsLabel: "Key highlights",
  },
};
