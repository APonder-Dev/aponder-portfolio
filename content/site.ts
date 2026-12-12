/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT: edit this file to change what the site says.
 *  Projects live in ./projects.ts, blog posts in ./posts/*.md
 *
 *  Rule of thumb: everything here should match your résumé and
 *  LinkedIn. If a recruiter asks about a line, you can explain it.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name:      'Anthony Ponder',
  handle:    'APonder',
  domain:    'aponder.dev',
  url:       'https://aponder.dev',
  role:      'Junior Software Developer',
  email:     'Anthony@aponder.dev',
  location:  'St. Louis area · Open to remote',

  available: true,
  availableLabel: 'Open to junior dev roles & freelance builds',

  /**
   * Link to a PDF résumé, e.g. put resume.pdf in /public and use '/resume.pdf'.
   * Use your SOFTWARE résumé here, not the warehouse/production one. Empty hides the button.
   */
  resumeUrl: '/resume.pdf', // public copy without phone number

  /** Optional booking link (Cal.com, Calendly…). Empty hides it. */
  calUrl: '',

  socials: {
    github:   'https://github.com/APonder-Dev',
    org:      'https://github.com/FadedCloud-LLC',
    linkedin: 'https://www.linkedin.com/in/aponderdev/',
    discord:  'aponder',
    coffee:   'https://buymeacoffee.com/aponder.dev',
  },

  seo: {
    title:       'Anthony Ponder: Junior Software Developer',
    description: 'Junior software developer with AAS degrees in Software Development and Cybersecurity & Networking. I build Minecraft server plugins, tools and web apps that real communities use.',
  },
}

export const hero = {
  kicker: 'Anthony Ponder · Junior Software Developer',
  lines:  ['I build things', 'people use.'],
  sub:    "Fresh graduate with two AAS degrees: Software Development, and Cybersecurity & Networking. For the past couple of years I've been building Minecraft server plugins and web projects for real communities, two of them open source.",
}

/** The band under the hero. Keep every number defensible. */
export const stats = [
  { value: 2, suffix: '',  label: 'AAS degrees, July 2026' },
  { value: 5, suffix: '+', label: 'Builds delivered to live servers' },
  { value: 2, suffix: '',  label: 'Open-source plugins on GitHub' },
  { value: 24, suffix: 'h', label: 'Typical reply time' },
]

export const marquee = [
  'Java', 'Paper API', 'Folia', 'SQLite', 'MySQL', 'Gradle', 'Git', 'TypeScript',
  'Next.js', 'React', 'Tailwind', 'Linux', 'Networking', 'Security fundamentals',
]

export const about = {
  heading: ['Career changer.', 'Builder at heart.'],
  intro: [
    "I'm Anthony. I spent years in fast-paced, high-accountability jobs (grocery, Amazon fulfillment, now overnight security) while going back to school for software. In July 2026 I finished two associate degrees at Southwestern Illinois College.",
    "Along the way I started building plugins for Minecraft communities. It turned into real work: server owners asking for features, players finding every bug, and me fixing them. I'm now looking for my first developer role on a team where I can keep learning fast.",
  ],
  facts: [
    { k: 'Role',      v: 'Junior Software Developer' },
    { k: 'Education', v: 'AAS × 2 · SWIC, 2026' },
    { k: 'Based',     v: 'St. Louis area · Remote OK' },
    { k: 'Open to',   v: 'Junior roles, internships, freelance' },
  ],
}

/**
 * Timeline: newest first. Matches the résumé; edit dates if needed.
 * `tech: true` marks software milestones (highlighted).
 */
export const journey = [
  { when: 'Now',        title: 'Looking for my first developer role', body: 'Open to junior, apprentice and internship roles. Still taking freelance builds.', tech: true },
  { when: 'Jul 2026',   title: 'Two AAS degrees · Southwestern Illinois College', body: 'Computer Information Systems: Software Development, and Cybersecurity & Networking.', tech: true },
  { when: '2025 – 26',  title: 'Plugins for live Minecraft servers', body: 'Built gameplay, economy and moderation systems for DaylightSMP and Fallen Halo, published NovaRelics as open source, and took on maintaining CrateReloaded.', tech: true },
  { when: '2024 – now', title: 'Security Officer · Allied Universal', body: 'Overnight shifts: patrols, incident response and detailed shift reports. Built software around it.' },
  { when: '2020 – 24',  title: 'Fulfillment Associate · Amazon, then Sam’s Club', body: 'High-volume order accuracy against productivity targets and tight deadlines.' },
  { when: '2016 – 21',  title: 'Customer Support Associate · Schnucks', body: 'My first job: teamwork, customer service and keeping operations running.' },
]

/** Honest framing of AI-assisted development. */
export const howIWork = {
  heading: ['I build with AI.', 'I own what ships.'],
  body: "I'll be upfront: AI tools are part of how I work, like they are for a lot of developers now. They help me move faster. They don't replace understanding. Here's what that looks like in practice:",
  steps: [
    { n: '01', title: 'Spec it',      body: 'I start by writing down what the feature must do, the edge cases, and how it should be configured.' },
    { n: '02', title: 'Build it',     body: 'I pair with AI to draft code and explore APIs, then read and rework it until I understand every part.' },
    { n: '03', title: 'Break it',     body: 'I test on real servers, try to exploit my own features, and fix what fails.' },
    { n: '04', title: 'Own it',       body: 'I support what I ship: bug reports, updates when Minecraft changes, and documentation.' },
  ],
}

export const toolkit = [
  {
    id: 'java', title: 'Java & Minecraft servers', size: 'lg',
    blurb: 'Where most of my building has happened: Paper/Spigot plugins with commands, GUIs, configs, databases and async tasks, including Folia support.',
    tags: ['Java', 'Paper API', 'Spigot', 'Folia', 'Vault', 'PlaceholderAPI', 'Gradle / Maven'],
  },
  {
    id: 'data', title: 'Data', size: 'sm',
    blurb: 'Storing player data safely and off the main thread.',
    tags: ['SQLite', 'MySQL', 'HikariCP', 'SQL'],
  },
  {
    id: 'web', title: 'Web', size: 'md',
    blurb: 'I designed and built this site with Next.js, TypeScript and three.js.',
    tags: ['TypeScript', 'Next.js', 'React', 'Tailwind'],
  },
  {
    id: 'ops', title: 'Networking & security', size: 'md',
    blurb: 'From my Cybersecurity & Networking degree, plus running my own Linux server.',
    tags: ['Networking', 'Security fundamentals', 'Linux', 'Git'],
  },
  {
    id: 'mc', title: 'Learning next', size: 'sm',
    blurb: 'What I’m actively levelling up on.',
    tags: ['Testing (JUnit)', 'Docker', 'CI/CD'],
  },
]

/** Freelance offers. Prices are starting points; edit freely. */
export const services = [
  {
    id: 'plugins', title: 'Custom plugins', from: '$15',
    body: 'Commands, GUIs, economies and gameplay systems built to your spec for Paper, Spigot, Purpur or Folia.',
    points: ['Built to your spec', 'Config-driven', 'Tested on a real server'],
  },
  {
    id: 'fix', title: 'Fixes & updates', from: 'Quote',
    body: 'Plugin broken after an update, or buggy? I track down the cause and fix it.',
    points: ['Bug fixes', 'Version updates', 'Small feature adds'],
  },
  {
    id: 'web', title: 'Websites', from: '$75',
    body: 'Clean, fast sites for servers, creators and small businesses.',
    points: ['Next.js + TypeScript', 'Mobile-friendly', 'Deployed for you'],
  },
]

export const process = [
  { n: '01', title: 'Scope', body: 'We agree on what it does and a price before I start.' },
  { n: '02', title: 'Build', body: 'I send progress updates as features come together.' },
  { n: '03', title: 'Test',  body: 'Tested on a real server before you get it.' },
  { n: '04', title: 'Ship',  body: 'Delivered with setup notes and a support window.' },
]

export const guarantees = [
  'Clear quote before work starts',
  'Setup notes with every build',
  'Bug fixes during the support window',
]

export const testimonials = [
  {
    quote: "He was genuinely kind throughout the entire process and helped bring my server's vision to life in a way the community immediately noticed. The features he built were a hit from day one. If you want someone who'll take your ideas seriously and actually deliver, he's your guy.",
    who: 'Owner', org: 'Fallen Halo',
  },
  {
    quote: "The work speaks for itself. Anthony understood exactly what our server needed and delivered without us having to micromanage a thing. Clean, polished, and exactly what the community was looking for.",
    who: 'Owner', org: 'DaylightSMP',
  },
]

export const faqs = [
  { q: 'Are you open to full-time roles?', a: "Yes. I'm looking for junior developer, apprentice or internship roles, remote or in the St. Louis area. Pick \"I'm hiring\" on the form below, or email me." },
  { q: 'Do you use AI to code?', a: 'Yes, openly. I use AI tools to draft and explore, and I read, test and debug everything before it ships. If you hire me, I can walk you through any line of my code.' },
  { q: 'How long does a plugin take?', a: 'Small plugins usually take a few days; bigger systems take one to two weeks. You get an estimate with the quote.' },
  { q: 'Do I get the source code?', a: 'Usually, yes. The quote spells out exactly what you receive.' },
  { q: 'What if something breaks after delivery?', a: 'Bugs reported during the support window are fixed free.' },
]
