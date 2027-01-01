export type Locale = "cs" | "en";

export type NavItem = { label: string; href: string };

export type Metric = {
  value: string;
  label: string;
  detail: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "repo";
};

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  icon: "vr" | "chat" | "game" | "cube" | "chip" | "band" | "web" | "server" | "cad";
  badge?: string;
  image?: string;
  imageAlt?: string;
  links?: ProjectLink[];
};

export type ClientSite = {
  name: string;
  sector: string;
  note: string;
  href: string;
  image?: string;
  imageAlt?: string;
};

export type Job = {
  organization: string;
  role: string;
  meta: string;
  points: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type Competition = {
  name: string;
  place: string;
  year: string;
  project: string;
  description: string;
  result: string;
  href?: string;
  linkLabel?: string;
};

export type CompetitionPhoto = {
  src: string;
  alt: string;
  tag: string;
  caption: string;
};

export type Content = {
  nav: NavItem[];
  hero: {
    greeting: string;
    role: string;
    bio: string;
    ctaProjects: string;
    ctaContact: string;
    intro: string;
    open: string;
    scroll: string;
    metrics: Metric[];
  };
  highlight: {
    kicker: string;
    title: string;
    text: string;
    tags: string[];
    image: string;
    imageAlt: string;
    photoTag: string;
    photoCaption: string;
    ctaLabel: string;
    ctaHref: string;
  };
  competitions: {
    title: string;
    lead: string;
    projectLabel: string;
    items: Competition[];
    photos: CompetitionPhoto[];
  };
  projects: {
    title: string;
    grid: string;
    list: string;
    detail: string;
    more: string;
    items: Project[];
    secondaryItems: Array<Project & { label: string }>;
    clientStudio: {
      kicker: string;
      title: string;
      lead: string;
      visitLabel: string;
      featured: ClientSite[];
      directory: ClientSite[];
    };
  };
  experience: {
    title: string;
    lead: string;
    items: Job[];
  };
  skills: {
    title: string;
    lead: string;
    items: SkillGroup[];
  };
  certifications: {
    title: string;
    lead: string;
    profile: string;
    verify: string;
  };
  education: {
    title: string;
    school: string;
    fullName: string;
    fieldLabel: string;
    field: string;
    focusLabel: string;
    focus: string;
    status: string;
  };
  contact: {
    title: string;
    heading: string;
    lead: string;
    copy: string;
    copied: string;
    elsewhere: string;
    githubNote: string;
    formTitle: string;
    formLead: string;
    formName: string;
    formNamePlaceholder: string;
    formEmail: string;
    formEmailPlaceholder: string;
    formMessage: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    formNote: string;
    formOpening: string;
  };
  footer: {
    built: string;
    backToTop: string;
    sectionsLabel: string;
    detailsLabel: string;
    elsewhereLabel: string;
    note: string;
  };
  about: string;
  desktop: {
    screen: {
      title: string;
      softness: string;
      lines: string;
      reset: string;
    };
    title: string;
    start: string;
    home: string;
    minimize: string;
    maximize: string;
    restore: string;
    show: string;
    time: string;
  };
  logoCloud: {
    caption: string;
  };
  ui: {
    theme: string;
    language: string;
    skip: string;
    nav: string;
    close: string;
    previous: string;
    next: string;
    metricsLabel: string;
  };
};
