import type { Content } from "./types";

export const cs: Content = {
  nav: [
    { label: "Projekty", href: "#projects" },
    { label: "Klientské weby", href: "#client-web" },
    { label: "Soutěže", href: "#competitions" },
    { label: "Praxe", href: "#experience" },
    { label: "Dovednosti", href: "#skills" },
    { label: "Certifikace", href: "#certifications" },
    { label: "Kontakt", href: "#contact" },
  ],
  hero: {
    greeting: "Ahoj, jsem",
    role: "Student informačních technologií · Vývojář & CAD projektant · Ostrava",
    bio: "Stavím webové, VR a AI aplikace, navrhuji technické výkresy v CADu a doma provozuji vlastní serverovou infrastrukturu. Většinu věcí se učím tím, že je zkusím postavit od nuly.",
    ctaProjects: "Projekty",
    ctaContact: "Napsat",
    trustSecondary: "Samsung Solve for Tomorrow · TOP 30 (SKAPLAR)",
    metrics: [
      {
        value: "2× 1. místo",
        label: "AT&T Hackathon 2026",
        detail: "Celkový vítěz + Nejlepší nápad · 25\u00A0000\u00A0Kč",
      },
      {
        value: "TOP 30",
        label: "Samsung Solve for Tomorrow",
        detail: "Postup do 2. kola v ČR/SR s projektem SKAPLAR",
      },
      {
        value: "10+",
        label: "Živých webů & aplikací",
        detail: "VR trenažér, 3D konfigurátor, rezervace i hry",
      },
      {
        value: "2 roky",
        label: "CAD praxe & 37U Homelab",
        detail: "ZWCAD v Maxxi-Therm + vlastní Proxmox server",
      },
    ],
  },
  highlight: {
    kicker: "AT&T Hackathon Junior 2026 · Brno · Tým AYA",
    title: "Dvě první místa a 25\u00A0000\u00A0Kč za 24 hodin",
    text: "S týmem AYA jsme za jediný den postavili NoPrez — VR aplikaci v Unity pro Meta Quest, která analyzuje gesta, hlas a projev řečníka a dává mu okamžitou zpětnou vazbu před virtuálním publikem. Porota ji ocenila jako celkového vítěze i nejlepší nápad. Od té doby projekt rozvíjím dál jako plnou webovou i VR platformu na noprez.com.",
    tags: ["Unity 6", "Meta Quest 2/3", "Cloudflare Workers & D1", "AI analýza", "25 000 Kč"],
    image: "/images/hackathon-winner.jpg",
    imageAlt: "Tým AYA na pódiu AT&T Hackathon Junior 2026 v Brně s vítězným šekem na 25 000 Kč a certifikáty",
    photoTag: "BRNO · 2026 · TÝM AYA",
    photoCaption: "Předání vítězného šeku na 25 000 Kč — celkový vítěz a nejlepší nápad AT&T Hackathon Junior 2026.",
    ctaLabel: "Otevřít noprez.com",
    ctaHref: "https://noprez.com",
  },
  competitions: {
    title: "Soutěže a úspěchy",
    lead: "Hackathony a inovační soutěže, kde moje projekty prošly porotou i živým testováním.",
    projectLabel: "Projekt",
    items: [
      {
        name: "AT&T Hackathon Junior",
        place: "Brno, Česko · Tým AYA",
        year: "2026",
        project: "NoPrez",
        description:
          "Za 24 hodin jsme navrhli a naprogramovali VR trenažér pro veřejné vystupování v Unity pro Meta Quest s analýzou hlasu, gest a projevu před virtuálním publikem.",
        result: "2× 1. místo: Celkový vítěz a Nejlepší nápad (25 000 Kč)",
        href: "https://noprez.com",
        linkLabel: "noprez.com",
      },
      {
        name: "Samsung Solve for Tomorrow",
        place: "Česko & Slovensko · JA Czech · Tým Atama",
        year: "2026/2027",
        project: "SKAPLAR",
        description:
          "Soutěž technologických inovací od Samsungu a JA Czech. S konceptem modulárního náramku bez displeje, notifikací a předplatného jsme uspěli v konkurenci desítek studentských týmů.",
        result: "Postup do 2. kola · TOP 30 týmů",
        href: "https://skaplar.com",
        linkLabel: "skaplar.com",
      },
      {
        name: "Samsung Innovation Sprint",
        place: "Žilina, Slovensko",
        year: "2026",
        project: "SKAPLAR (Modulární náramek)",
        description:
          "Mezinárodní prezentace a validace konceptu modulární nositelné elektroniky, u které si každý skládá jen moduly, které opravdu chce používat.",
        result: "Mezinárodní prezentace konceptu",
        href: "https://skaplar.com",
        linkLabel: "skaplar.com",
      },
    ],
    photos: [
      {
        src: "/images/hackathon-hall.jpg",
        alt: "Společná fotografie účastníků a vítězů AT&T Hackathon Junior 2026 v Brně",
        tag: "FIG. 02 / AT&T HACKATHON JUNIOR 2026",
        caption: "Finále AT&T Hackathon Junior 2026 v Brně — společné foto všech týmů, mentorů a vítězů.",
      },
      {
        src: "/images/noprez-vr.jpg",
        alt: "Virtuální prezentační místnost v aplikaci NoPrez pro Meta Quest s avatarem řečníka",
        tag: "FIG. 03 / NOPREZ · UNITY 6 VR SÁL",
        caption: "Náhled 3D prezentační místnosti v NoPrez — sledování gest, headsetu a záznam vystoupení ze třetí osoby.",
      },
    ],
  },
  projects: {
    title: "Vybrané projekty",
    lead: "Živé aplikace, soutěže, 3D světy a vlastní nástroje postavené od prvního návrhu po nasazení.",
    items: [
      {
        title: "NoPrez",
        tagline: "VR kouč pro veřejné vystupování & AI portál",
        badge: "AT&T Hackathon · 2× 1. místo",
        description:
          "Z 24hodinového vítězného prototypu vyrostla kompletní platforma: VR aplikace v Unity 6 pro Meta Quest 2/3 (5 virtuálních sálů, hand-tracking, Stage HUD, Q&A a 3rd-person záznam) propojená s webovým portálem na Cloudflare Workers & D1, 3D avatarem přes MediaPipe, AI rozborem a vlastním šifrovaným S3 render serverem.",
        tags: ["Unity 6", "Meta Quest", "Cloudflare Workers & D1", "MediaPipe", "AI analýza", "RustFS S3"],
        icon: "vr",
        image: "/images/noprez-web.jpg",
        imageAlt: "Webový portál NoPrez — VR trenažér prezentací a maturity s AI koučem pro Meta Quest",
        links: [
          { label: "noprez.com", href: "https://noprez.com", kind: "live" },
          { label: "GitHub", href: "https://github.com/NoPrez", kind: "repo" },
        ],
      },
      {
        title: "SKAPLAR",
        tagline: "Modulární chytrý náramek bez displeje",
        badge: "Samsung Solve for Tomorrow · TOP 30",
        description:
          "Koncept náramku velikosti gumičky do vlasů, který si každý složí z vyměnitelných modulů. Místo chytrých hodinek plných notifikací a předplatného nabízí jen data, o která stojíte: tep, GPS, gesta, fáze spánku, UV záření nebo platby přes BLE a NFC. Doplněno o vlastní 3D produktové rendery v Blenderu a webový konfigurátor.",
        tags: ["Modulární design", "BLE / NFC", "Blender 3D", "Next.js", "Open source"],
        icon: "band",
        image: "/images/skaplar-terracotta.jpg",
        imageAlt: "Fotorealistický 3D render modulárního chytrého náramku SKAPLAR v terakotovém provedení",
        links: [
          { label: "skaplar.com", href: "https://skaplar.com", kind: "live" },
          { label: "GitHub", href: "https://github.com/JakoubekYT/Skaplar1", kind: "repo" },
        ],
      },
      {
        title: "MAXXI-THERM · Web & AI DWG",
        tagline: "TZB redesign a AI převodník výkresů do DWG",
        badge: "CAD Automatizace & Web",
        description:
          "Nový architektonický web a logo pro ostravskou projekční kancelář TZB, doplněný o vlastní interní AI nástroj: převádí nativní PDF výkresy pod sekundu (s opravou českých CID fontů a asociativním ISO-25 kótováním) i naskenované ruční náčrty ze stavby s kalibrací 1:1 přímo do produkčních .dwg a ZWCAD skriptů.",
        tags: ["Next.js", "Python AI", "ZWCAD / DWG", "OCR & Apple Vision", "TZB / HVAC"],
        icon: "cad",
        image: "/images/maxxitherm.jpg",
        imageAlt: "Webový redesign projekční kanceláře MAXXI-THERM s izometrickým řezem budovy TZB",
        links: [
          { label: "maxxitherm.vercel.app", href: "https://maxxitherm.vercel.app", kind: "live" },
        ],
      },
      {
        title: "Vanto Studio",
        tagline: "Web a vlastní rezervační & admin systém",
        badge: "Full-stack & Rezervace",
        description:
          "Kompletní zakázkový web pro privátní ostravský barbershop včetně vlastního rezervačního systému na míru — přihlašování přes Google OAuth, role-based administrace termínů a barberů, vlastní databáze i automatizované potvrzovací a storno e-maily.",
        tags: ["Next.js", "TypeScript", "Google OAuth", "Admin & DB", "E-mail automatizace"],
        icon: "web",
        image: "/images/vanto-studio.jpg",
        imageAlt: "Vanto Studio — privátní ostravský barbershop s vlastním rezervačním systémem",
        links: [
          { label: "vanto-studio.vercel.app", href: "https://vanto-studio.vercel.app", kind: "live" },
        ],
      },
      {
        title: "KREATIV STUDIO · IKEA 3D/VR",
        tagline: "Interaktivní 3D a Quest VR plánovač interiérů",
        badge: "3D Konfigurátor & WebVR",
        description:
          "Webový konfigurátor místností a bytů v reálném 3D prostoru s vyhledáváním v katalogu IKEA, AI převodem fotografie nábytku do 3D modelu, přepínáním mezi 2D půdorysem, dollhouse řezem a 1:1 procházkou ve virtuální realitě pro Meta Quest.",
        tags: ["TypeScript", "Next.js", "Three.js / WebGL", "Quest VR", "AI Photo-to-3D"],
        icon: "cube",
        image: "/images/vr-ikea.jpg",
        imageAlt: "KREATIV STUDIO — interaktivní 3D a VR konfigurátor interiérů s katalogem IKEA",
        links: [
          { label: "vr-ikea.vercel.app", href: "https://vr-ikea.vercel.app", kind: "live" },
          { label: "GitHub", href: "https://github.com/JakoubekYT/VR-Ikea", kind: "repo" },
        ],
      },
      {
        title: "Delivery Syndicate",
        tagline: "3D multiplayer parkour a ekonomická hra",
        badge: "Multiplayer 3D Hra",
        description:
          "Plnohodnotná 3D parkourová hra běžící přímo v prohlížeči bez jediného externího 3D modelu. Obsahuje tři vertikální čtvrti, fyziku Rapier3D, autoritativní 20Hz Node.js WebSocket server, zakázky, syndikáty, žebříčky i procedurálně generovaný zvuk přes WebAudio.",
        tags: ["Three.js", "Rapier3D", "Node.js WebSockets", "WebAudio", "TypeScript"],
        icon: "game",
        image: "/images/delivery-syndicate.jpg",
        imageAlt: "Gameplay screenshot 3D multiplayerové parkourové hry Delivery Syndicate na noční střeše",
      },
    ],
    clientStudio: {
      kicker: "Ostravské weby & návrhy na míru",
      title: "Klientské weby v provozu a živé prototypy",
      lead: "Další reálně nasazené weby a návrhy pro lokální firmy v Ostravě — od rezervačních integrací (Altegio, Bookio, Reservio) až po interaktivní kalkulačky.",
      visitLabel: "Otevřít web",
      featured: [
        {
          name: "LÁSKA Beauty Studio",
          sector: "Kosmetika & péče · Centrum Ostravy",
          note: "Redakční vizuál, přehledný vyhledávatelný ceník procedur a přímé napojení na rezervace Altegio.",
          href: "https://laska-beauty-ostrava.vercel.app",
          image: "/images/laska-studio.jpg",
          imageAlt: "Webový návrh pro LÁSKA Beauty Studio v Ostravě",
        },
        {
          name: "BRIF Barbershop",
          sector: "Pánské holičství · Ostrava-Hrabůvka",
          note: "Minimalistický typografický koncept s ceníkem, přehledem barberů, dárkovými poukazy a rezervací přes Bookio.",
          href: "https://brif1.vercel.app",
          image: "/images/brif-barbershop.jpg",
          imageAlt: "Webový návrh pro BRIF Barbershop v Ostravě-Hrabůvce",
        },
      ],
      directory: [
        {
          name: "HOLLY pánský salon",
          sector: "Barbershop · Ostrava",
          note: "Moderní prezentace s napojením na Reservio",
          href: "https://navrh-holly.vercel.app",
        },
        {
          name: "LPGeko.cz",
          sector: "Autoservis & přestavby LPG",
          note: "Interaktivní kalkulačka úspor a návratnosti LPG",
          href: "https://lpgeko-ostrava-eight.vercel.app",
        },
        {
          name: "Head Spa Ostrava",
          sector: "Wellness & péče o vlasy",
          note: "Čistá prezentace rituálů a rezervační tok",
          href: "https://navrh-head-spa-ostrava.vercel.app",
        },
        {
          name: "Autoservis LM",
          sector: "Servis vozidel · Ostrava",
          note: "Přehled služeb, poptávka a rychlý kontakt",
          href: "https://navrh-autoservis-lm.vercel.app",
        },
        {
          name: "Studio Boogie",
          sector: "Kadeřnictví & beauty",
          note: "Redakční vizuál a přehled služeb",
          href: "https://navrh-studio-boogie.vercel.app",
        },
      ],
    },
    secondaryItems: [
      {
        label: "Infrastruktura & Hardware",
        title: "37U Server Rack, Proxmox Homelab & PC sestavy",
        tagline: "Vlastní privátní cloud, ZFS RAID 1 a stavba stolních PC",
        description:
          "Vlastní serverová infrastruktura ve 37U průmyslovém racku na dvouprocesorovém Xeonu (24 vláken, 78 GB RAM) s Proxmox VE 9, ZFS Mirror RAID 1, oddělenými Ubuntu VM, AES-256 šifrovaným S3 úložištěm RustFS (včetně S3 Multipart a HTTP 206 video streamingu pro NoPrez), Coolify, Pelican Panelem, Tailscale VPN a Cloudflare Tunnelem — vedle stavby, chlazení a diagnostiky stolních PC sestav.",
        tags: ["Proxmox VE 9", "ZFS Mirror", "RustFS S3 (AES-256)", "Coolify", "Cloudflare Tunnel", "Tailscale", "PC Hardware"],
        icon: "server",
      },
      {
        label: "Web & AI",
        title: "AI Chatbot & E-commerce",
        tagline: "AI asistent propojený s e-shopem",
        description:
          "Webová aplikace, která spojuje vlastního AI chatbota s e-shopem, produktovým katalogem a automatizovanou komunikací se zákazníkem přes REST API.",
        tags: ["JavaScript", "AI chatbot", "E-commerce", "REST API"],
        icon: "chat",
      },
      {
        label: "3D & Vizualizace",
        title: "3D grafika a vizualizace v Blenderu",
        tagline: "Modely, materiály a fotorealistické rendery",
        description:
          "Vlastní 3D modely, scény a produktové vizualizace v Blenderu – od modelování a materiálů přes studiové nasvícení až po finální rendery pro SKAPLAR i samostatné scény.",
        tags: ["Blender", "3D modelování", "Materiály", "Rendering"],
        icon: "cube",
      },
    ],
  },
  experience: {
    title: "Praxe",
    lead: "Dva roky technické projekce, interní AI automatizace a brigády, kde se IT potkává s reálným provozem.",
    items: [
      {
        organization: "Maxxi-Therm",
        role: "CAD projektant / kreslič & vývojář interních nástrojů",
        meta: "2 roky",
        points: [
          "Tvorba 2D technické výkresové dokumentace v programu ZWCAD.",
          "Návrhy klimatizačních systémů, vzduchotechniky (HVAC) a technických zařízení budov (TZB).",
          "Zpracování a překreslování stávajícího stavu objektů pro pasportizaci staveb.",
          "Vývoj nového firemního webu a interního AI převodníku PDF/náčrtů přímo do .dwg výkresů.",
        ],
      },
      {
        organization: "Colours of Ostrava / Dolní Vítkovice",
        role: "Event a IT podpora",
        meta: "brigáda",
        points: [
          "Správa VIP akreditací a instalace festivalového brandingu.",
          "Technická a IT podpora v terénu – stavba a demontáž serverových racků, správa mobilních síťových routerů.",
        ],
      },
    ],
  },
  skills: {
    title: "Dovednosti",
    lead: "Nástroje a technologie, se kterými jsem reálně stavěl projekty a provozoval systémy.",
    items: [
      {
        title: "Programovací jazyky",
        items: ["TypeScript", "JavaScript (ES6+)", "Python", "C#", "C", "Java", "HTML5", "CSS3", "SQL"],
      },
      {
        title: "Web, 3D a VR",
        items: ["Next.js & React", "Tailwind CSS", "Unity 6 (Meta Quest)", "Three.js & Rapier3D", "Cloudflare Workers & D1", "Node.js", "Phaser.js", "REST API"],
      },
      {
        title: "AI a automatizace",
        items: ["AI aplikace a chatboti", "MediaPipe & analýza hlasu/obrazu", "AI & OCR převod CAD výkresů", "Datová analýza"],
      },
      {
        title: "Serverová infrastruktura & DevOps",
        items: ["Proxmox VE & ZFS", "Linux (Ubuntu Server)", "Docker & Coolify", "RustFS S3 (AES-256)", "Cloudflare Tunnel & Tailscale", "Git & GitHub"],
      },
      {
        title: "CAD a 3D grafika",
        items: ["ZWCAD (TZB, HVAC, pasporty)", "Blender", "3D modelování a produktové rendery"],
      },
      {
        title: "Embedded, PLC a databáze",
        items: ["PLC programování (SCL, Ladder)", "TIA Portal", "Mikrokontroléry (MCUXpresso IDE)", "MS Access & SQL", "Správa síťových prvků"],
      },
    ],
  },
  certifications: {
    title: "Certifikace",
    lead: "Veřejné odznaky z Credly od Cisco Networking Academy. Každý certifikát lze ověřit u vydavatele.",
    profile: "Profil na Credly",
    verify: "Ověřit",
  },
  education: {
    title: "Vzdělání",
    school: "SPŠEI Ostrava",
    fullName: "Střední průmyslová škola elektrotechniky a informatiky Ostrava",
    fieldLabel: "Obor",
    field: "Informační technologie",
    focusLabel: "Zaměření",
    focus: "Programování a vývoj softwaru",
    status: "Studuji",
  },
  contact: {
    title: "Kontakt",
    heading: "Pojďme něco postavit",
    lead: "Web na míru, rezervační systém, VR/AI prototyp nebo technický výkres? Nejjednodušší je napsat e-mail.",
    copy: "Kopírovat",
    copied: "Zkopírováno",
    elsewhere: "Jinde na internetu",
    githubNote: "Otevřené repozitáře a projekty",
    formTitle: "Napište mi",
    formLead: "Stačí jméno, e-mail a pár vět o tom, co chcete postavit.",
    formName: "Jméno",
    formNamePlaceholder: "Vaše jméno",
    formEmail: "E-mail",
    formEmailPlaceholder: "vas@email.cz",
    formMessage: "Zpráva",
    formMessagePlaceholder: "Co chcete postavit?",
    formSubmit: "Otevřít e-mail",
    formNote: "Formulář otevře váš e-mailový klient s připravenou zprávou. Nic se neukládá.",
    formOpening: "Otevírám e-mailový klient…",
  },
  footer: {
    built: "Postaveno v Next.js",
    backToTop: "Nahoru",
    sectionsLabel: "Sekce",
    detailsLabel: "Detaily",
    elsewhereLabel: "Jinde na internetu",
    note: "Portfolio 2026 · Ostrava",
  },
  gallery: {
    recordTitle: "Dosavadní záznam",
    recordLead: "Soutěže, praxe, certifikace a vzdělání v jednom přehledu.",
    hardwareLabel: "Infrastruktura & Hardware",
  },
  logoCloud: {
    caption: "Nástroje, se kterými reálně stavím",
  },
  ui: {
    theme: "Přepnout světlý a tmavý režim",
    language: "Jazyk",
    skip: "Přeskočit na obsah",
    nav: "Navigace",
    portfolio: "Portfolio 2026 · Ostrava",
    metricsLabel: "Klíčové milníky",
  },
};
