/**
 * PROJECTS: featured ones get big case-study cards on the homepage
 * and a page at /projects/<slug>. Order here = order on the site.
 */

export type Project = {
  slug:      string
  name:      string
  kind:      string
  tagline:   string
  summary:   string
  status:    'Open source' | 'Client · private' | 'Private'
  stack:     string[]
  metric:    { value: string; label: string }
  color:     string            // accent for the generated block-art
  featured?: boolean
  github?:   string
  highlights?:   string[]
  architecture?: string
}

export const projects: Project[] = [
  {
    slug: 'minedex',
    name: 'MineDex',
    kind: 'Core server platform',
    tagline: 'Fifteen gameplay systems, one modular JAR.',
    summary: 'An all-in-one Paper/Purpur core: collection progression, achievements, GUI trading, economy, crates, kits, safe zones, automated world resets and a live Discord bridge.',
    status: 'Private',
    stack: ['Java 17', 'Paper/Purpur', 'Vault', 'SQLite', 'HikariCP', 'JDA'],
    metric: { value: '15+', label: 'independent modules' },
    color: '#b5f26b',
    featured: true,
    highlights: [
      '15+ feature modules in a single JAR, each toggleable per server without a recompile',
      'Live Discord bridge (JDA): chat, deaths and joins relayed in real time',
      'Automated world-reset scheduler with cron-style timing and countdowns',
      'All database work off the main thread via pooled async SQLite',
      'Animated GUI crates and kits with per-player cooldown tracking',
    ],
    architecture: 'Modular command router with a shared ServiceLocator. Each feature registers as an isolated module at startup; cross-module state flows through a central EventBus, so modules stay decoupled and independently testable.',
  },
  {
    slug: 'cratereloaded',
    name: 'CrateReloaded',
    kind: 'Open-source maintainer',
    tagline: 'Modernizing a popular legacy plugin: one jar, Minecraft 1.8.8 → 26.x.',
    summary: 'I maintain a modernized continuation of Hazebyte’s CrateReloaded (via the Fruit-Servers fork): key, mystery and supply crates with animated openings, holograms, NPC crates and a claim system, now running on Paper, Spigot and Folia from Minecraft 1.8.8 to 26.x in a single jar.',
    status: 'Open source',
    stack: ['Java 8+', 'Paper', 'Spigot', 'Folia', 'SQLite / MySQL', 'CI'],
    metric: { value: '1 jar', label: '1.8.8 → 26.x support' },
    color: '#f5c542',
    featured: true,
    github: 'https://github.com/APonder-Dev/CrateReloaded',
    highlights: [
      'One universal jar for Paper, Spigot and Folia from Minecraft 1.8.8 to 26.x, on Java 8 or newer',
      'Rewards are saved as a claim before each animation and paid out exactly once, even across quits, reloads or crashes',
      'Blocked item duplication in every crate menu, even when another plugin un-cancels the click',
      'Load-tested on Paper 26.3: 5,000 claims written in 10 seconds with no tick over 51 ms',
      'Keeps the original commands, data folder and config format, so existing servers upgrade without changes',
    ],
    architecture: 'A GPLv3 continuation of Hazebyte’s original plugin, built on the Fruit-Servers fork. The modernization replaced per-version builds with one universal jar, made reward delivery crash-safe by persisting a claim before every opening, and added CI checks against the 1.8.8, 1.12.2, 1.16.5, 1.20.4, 1.21.11 and 26.3 APIs alongside testing on real servers.',
  },
  {
    slug: 'novarelics',
    name: 'NovaRelics',
    kind: 'Open-source framework',
    tagline: 'An ability engine other plugins can build on.',
    summary: 'A relic, charm and artifact framework with 30 abilities, 28 trigger types and 21 persistent auras, plus a public API so other plugins can register their own.',
    status: 'Open source',
    stack: ['Java 17', 'Paper API', 'NBT', 'SQLite'],
    metric: { value: '30', label: 'abilities · 28 triggers' },
    color: '#a98bff',
    featured: true,
    github: 'https://github.com/FadedCloud-LLC/NovaRelics',
    highlights: [
      '28 trigger types: on-kill, on-damage, on-sneak, timed auras and more',
      '21 aura effects persisted across relogs',
      'Pure NBT item identity, fully vanilla-compatible',
      'Public developer API for third-party relics and triggers',
      'Rarity tiers with weighted drops and loot-table integration',
    ],
    architecture: 'Trigger → Ability → Effect pipeline with a priority-sorted execution queue to resolve multi-relic interactions on the same event. Active relics are cached per player on join and synced on logout, keeping tick-level checks off the database.',
  },
  {
    slug: 'fallenbounty',
    name: 'FallenBounty',
    kind: 'Client economy system',
    tagline: 'Thread-safe bounties on Folia’s region-threaded server.',
    summary: 'A dual-currency, stacking bounty system built for Fallen Halo with full Folia compatibility, configurable limits and atomic on-kill payouts.',
    status: 'Client · private',
    stack: ['Java 21', 'Paper', 'Folia', 'Vault', 'PlayerPoints', 'SQLite'],
    metric: { value: 'Folia', label: 'region-threaded ready' },
    color: '#ffb35c',
    featured: true,
    highlights: [
      'Bounties in Vault economy or PlayerPoints, independently',
      'Multiple players can stack onto the same target',
      'Every scheduler call moved to Region/GlobalRegionScheduler',
      'Atomic on-kill payout with instant history logging',
    ],
    architecture: 'Bounty state lives in SQLite and is loaded into a per-target cache on access. Folia support meant replacing all BukkitScheduler usage and guaranteeing thread safety on every cache mutation.',
  },
  {
    slug: 'daylightcoinflip',
    name: 'DaylightCoinFlip',
    kind: 'Client wagering system',
    tagline: 'A state machine that players can’t cheat.',
    summary: 'Coinflip wagering with live lobby matchmaking, animated flips, an anti-exploit suite and full transaction history, built for DaylightSMP.',
    status: 'Client · private',
    stack: ['Java 21', 'Paper 1.21', 'Vault', 'SQLite'],
    metric: { value: '4-state', label: 'game state machine' },
    color: '#7cc8ff',
    featured: true,
    highlights: [
      'Live lobby GUI to browse and filter open wagers',
      'Anti-exploit: rate limits, concurrent-bet detection, overflow guards',
      'Per-player transaction history with timestamps',
      'Dual currency: Vault and PlayerPoints side by side',
    ],
    architecture: 'Each game is a state machine (PENDING → MATCHED → ANIMATING → RESOLVED) held in a ConcurrentHashMap keyed by UUID. Outcomes persist asynchronously and the in-memory entry is evicted on resolve.',
  },

  // ── More builds (compact cards) ─────────────────────────────
  { slug: 'daylightcuy',     name: 'DaylightCuy',     kind: 'Core plugin',  tagline: 'The all-in-one plugin powering DaylightSMP.', summary: 'Economy, utilities, moderation and SMP lifecycle features in one unified system.', status: 'Client · private', stack: ['Java 21', 'Paper/Purpur', 'Vault', 'SQLite'], metric: { value: '1', label: 'unified core' }, color: '#b5f26b' },
  { slug: 'daylightorders',  name: 'DaylightOrders',  kind: 'Marketplace',  tagline: 'Buy-order marketplace with instant payouts.', summary: 'Players post item requests at a price; others fulfil them for instant payment.', status: 'Client · private', stack: ['Java 17', 'Paper API', 'Vault', 'PlayerPoints'], metric: { value: '3', label: 'currencies' }, color: '#3ee0a1' },
  { slug: 'prospertrade',    name: 'ProsperTrade',    kind: 'Trading',      tagline: 'Escrow-protected player trading.', summary: 'Secure GUI trades with escrow, anti-scam validation and history logging.', status: 'Private', stack: ['Java 17', 'Paper API', 'Vault', 'PAPI'], metric: { value: 'Escrow', label: 'protected trades' }, color: '#ffb35c' },
  { slug: 'fallenstaff',     name: 'FallenStaff',     kind: 'Moderation',   tagline: 'A complete staff toolkit.', summary: 'Punishments, moderation logs, staff oversight and tiered permissions.', status: 'Client · private', stack: ['Java 17', 'Paper/Purpur', 'SQLite'], metric: { value: 'Tiered', label: 'staff permissions' }, color: '#7cc8ff' },
  { slug: 'daylightrewards', name: 'DaylightRewards', kind: 'Rewards',      tagline: 'Seasonal rewards with referrals.', summary: 'Tiered seasonal rewards and a referral system on SQLite or MySQL.', status: 'Client · private', stack: ['Java 17', 'Paper API', 'MySQL', 'PAPI'], metric: { value: '2', label: 'DB backends' }, color: '#a98bff' },
  { slug: 'prosperraffle',   name: 'ProsperRaffle',   kind: 'Lottery',      tagline: 'Raffles, lotteries and jackpots.', summary: 'Animated GUI raffles with configurable tickets and persistent winner history.', status: 'Private', stack: ['Java 17', 'Paper API', 'Vault'], metric: { value: '3', label: 'game modes' }, color: '#b5f26b' },
  { slug: 'aponder-dev',     name: 'aponder.dev',     kind: 'Web',          tagline: 'This site: a WebGL world on Next.js.', summary: 'Designed and built from scratch with Next.js, TypeScript and three.js; self-hosted with SSH CI deploys.', status: 'Private', stack: ['Next.js', 'TypeScript', 'three.js', 'Tailwind'], metric: { value: '3D', label: 'hero' }, color: '#3ee0a1' },
]

export const featured = projects.filter(p => p.featured)
export const others   = projects.filter(p => !p.featured)
export const getProject = (slug: string) => projects.find(p => p.slug === slug)
