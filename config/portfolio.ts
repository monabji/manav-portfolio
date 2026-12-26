import { publicPath } from '@/lib/public-path';

export const portrait = publicPath('/aero/manav.jpg');
export const windows7Icons = {
  home: publicPath('/win7/theme/filesystems/gnome-fs-home-tight.png'),
  profile: publicPath('/win7/theme/apps/user-icon.png'),
  projects: publicPath('/win7/theme/filesystems/folder-software.png'),
  browser: publicPath('/win7/theme/apps/web-browser.png'),
  code: publicPath('/win7/theme/categories/applications-development.png'),
  blender: publicPath('/win7/theme/apps/blender.png'),
  notepad: publicPath('/win7/theme/apps/wine-notepad.png'),
  gamepad: publicPath('/win7/theme/categories/applications-games.png'),
  snake: publicPath('/win7/theme/categories/applications-games.png'),
  gallery: publicPath('/win7/theme/apps/eog.png'),
  email: publicPath('/win7/theme/apps/internet-mail.png'),
  music: publicPath('/win7/theme/apps/banshee.png'),
  sound: publicPath('/win7/theme/apps/multimedia-volume-control.png'),
} as const;

export const desktopApps = [
  {
    href: '/',
    label: 'Home',
    icon: windows7Icons.home,
    description: 'Welcome screen',
  },
  {
    href: '/about',
    label: 'About me',
    icon: windows7Icons.profile,
    description: 'Education, skills and experience',
  },
  {
    href: '/projects',
    label: 'My projects',
    icon: windows7Icons.projects,
    description: 'Code, games and 3D work',
  },
] as const;

export const workspaceApps = desktopApps;

export const desktopUtilities = [
  {
    id: 'notepad',
    label: 'Notepad',
    icon: windows7Icons.notepad,
    description: 'Write and save notes',
  },
  {
    id: 'snake',
    label: 'Snake',
    icon: windows7Icons.snake,
    description: 'Play a quick game',
  },
  {
    id: 'gallery',
    label: 'Gallery',
    icon: windows7Icons.gallery,
    description: 'Open the picture library',
  },
  {
    id: 'music',
    label: 'Music',
    icon: windows7Icons.music,
    description: 'Listen to my Spotify playlist',
  },
  {
    id: 'doom',
    label: 'DOOM',
    icon: windows7Icons.gamepad,
    description: 'Play DOOM online inside Manav OS',
  },
  {
    id: 'sticky-notes',
    label: 'Sticky Notes',
    icon: windows7Icons.notepad,
    description: 'Create and keep desktop notes',
  },
] as const;
export type DesktopUtilityId = (typeof desktopUtilities)[number]['id'];

export const spotifyMusic = {
  embedUrl:
    'https://open.spotify.com/embed/playlist/0jhgk8M8ITveMfCZJYpXbZ?utm_source=generator&si=aa44161879384bae',
  playlistUrl: 'https://open.spotify.com/playlist/0jhgk8M8ITveMfCZJYpXbZ',
  profileUrl: 'https://open.spotify.com/user/bbmdqdt5b0oncnzpy8tmpgxax',
} as const;

// Hosted players, not locally recreated games. Keep embed URLs and providers here.
export const onlineGames = {
  doom: {
    title: 'DOOM',
    provider: 'TheDoggyBrad / JS-DOS',
    sourceUrl: 'https://thedoggybrad.github.io/doom_on_js-dos/',
    embedUrl: 'https://thedoggybrad.github.io/doom_on_js-dos/',
  },
} as const;

export const desktopLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/monabji',
    description: 'See my code',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://in.linkedin.com/in/manav-soni-310784375',
    description: 'Connect with me',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:manav.bhavinsoni2025@vitstudent.ac.in',
    description: 'Write me an email',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://x.com/Monabji',
    description: 'Follow @Monabji on X',
  },
] as const;

export const aboutTabs = [
  'Overview',
  'Education',
  'Skills',
  'Experience',
  'Connect',
] as const;
export type AboutTab = (typeof aboutTabs)[number];

export const education = [
  {
    years: '2025 - 2029 (Expected)',
    qualification: 'B.Tech, Computer Science & Engineering (Core)',
    institution: 'Vellore Institute of Technology (VIT), Vellore',
    detail:
      'Relevant coursework: Database Management Systems, Object-Oriented Programming, Computer Networks, Computer Architecture, Probability and Statistics, Embedded Systems.',
  },
  {
    years: '12th grade',
    qualification: 'Senior Secondary Education',
    institution: 'Allen Career Institute, Bangalore',
  },
  {
    years: '10th grade',
    qualification: 'Secondary Education',
    institution: 'Freedom International School, Bangalore',
  },
] as const;

export const skills = [
  {
    label: 'Programming',
    detail:
      'Python, C, C++, Java, C#, SQL, MySQL, PyTorch, JavaScript, TypeScript, Lua, GDScript, HTML, CSS',
  },
  {
    label: 'Tools and frameworks',
    detail:
      'Unity, Blender, Git, GitHub, Next.js, Tailwind CSS, shadcn/ui, VS Code, Linux, Windows',
  },
  { label: 'Practice', detail: 'HackerRank, Codeforces, CTFs' },
] as const;

export const achievements = [
  {
    title: 'ACEi Midterm Hackathon winner',
    detail:
      'TonoClear, an ophthalmology training simulator demonstrated in Chennai',
  },
  {
    title: 'Code Cortex Hackathon winner',
    detail: 'MANU, a protein mutation stability prediction system',
  },
  {
    title: 'Code2Create Hackathon finalist',
    detail: 'Selected for final-stage evaluation',
  },
  {
    title: 'NutriHack Food Hackathon finalist',
    detail: 'sork, a nutrient degradation tracker',
  },
  {
    title: '#46/700 Teams, Gaslight CTF University Leaderboard',
    detail: 'Placed 46th on the university leaderboard',
  },
  {
    title: '#2 CodexCryptum Internal CTF',
    detail: 'Placed 2nd in the internal CTF',
  },
  {
    title: 'IITH Megathon × Sigularity Hackathon finalist',
    detail: 'Selected as a finalist',
  },
] as const;

export const experience = [
  {
    role: 'Technical Core Member',
    organization: 'ACM-VIT, Association for Computing Machinery',
    logo: publicPath('/experience/acm.png'),
    alt: 'Association for Computing Machinery logo',
  },
  {
    role: 'Vice President - PR',
    organization: 'Nuvens Toastmasters International',
    logo: publicPath('/experience/toastmasters.png'),
    alt: 'Toastmasters International logo',
  },
] as const;

export const socialLinks = [
  {
    label: 'X',
    detail: '@Monabji',
    href: 'https://x.com/Monabji',
    icon: publicPath('/brands/x.svg'),
  },
  {
    label: 'GitHub',
    detail: '@monabji',
    href: 'https://github.com/monabji',
    icon: publicPath('/brands/github.svg'),
  },
  {
    label: 'LinkedIn',
    detail: 'Manav Soni',
    href: 'https://in.linkedin.com/in/manav-soni-310784375',
    icon: publicPath('/brands/linkedin.svg'),
  },
  {
    label: 'Email',
    detail: 'manav.bhavinsoni2025@vitstudent.ac.in',
    href: 'mailto:manav.bhavinsoni2025@vitstudent.ac.in',
    icon: windows7Icons.email,
  },
] as const;

export type Project = {
  title: string;
  status: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
  icon: string;
  image?: string;
  gallery?: { src: string; label: string }[];
  featuredNote?: string;
  repositoryCreated?: string;
  alt?: string;
  category?: string;
};

export const softwareProjects: Project[] = [
  {
    title: 'Loom',
    featuredNote: 'LaTeX workspace',
    image: publicPath('/work/loom.webp'),
    alt: 'Loom screenshot',
    repositoryCreated: '2026-11-02',
    status: 'Early development',
    description:
      'A desktop LaTeX workspace for writing research papers, managing references, and previewing compiled PDFs, with optional OpenCode and Codex agents to help with research workflows and build errors.',
    tags: ['Electron', 'LaTeX', 'TypeScript', 'AI agents'],
    icon: publicPath('/brands/loom.svg'),
    gallery: [
      { src: publicPath('/work/loom.webp'), label: 'Workspace' },
      { src: publicPath('/work/loom-landing.webp'), label: 'Website' },
      { src: publicPath('/work/loom-editor.webp'), label: 'LaTeX source' },
    ],
    links: [
      {
        label: 'Visit loom-latex.pages.dev',
        href: 'https://loom-latex.pages.dev',
      },
      { label: 'Open source code', href: 'https://github.com/monabji/Loom' },
    ],
  },
  {
    title: 'AI Wrapped',
    featuredNote: 'tokenflex.codes',
    status: 'Live website',
    image: publicPath('/work/ai-wrapped.png'),
    alt: 'AI Wrapped on tokenflex.codes',
    description:
      'AI Wrapped turns a year of coding assistant usage into a shareable animated card. It reads usage totals from local logs without sending chats and shows token counts, model choices, daily activity and streaks.',
    tags: ['JavaScript', 'Node.js', 'Vite', 'Data visualization'],
    icon: windows7Icons.browser,
    gallery: [
      { src: publicPath('/work/ai-wrapped-box.gif'), label: 'Neon tunnel' },
      { src: publicPath('/work/ai-wrapped-arcade.gif'), label: 'Arcade' },
      {
        src: publicPath('/work/ai-wrapped-clouds.gif'),
        label: 'Sunset clouds',
      },
    ],
    links: [
      { label: 'Visit tokenflex.codes', href: 'https://tokenflex.codes' },
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/ai-wrapped',
      },
    ],
  },
  {
    title: 'Query-Aware Visual Privacy Engine',
    status: 'Samsung Research Project',
    description:
      'A Samsung research project exploring how much of an image a vision-language model needs to answer a specific question. The browser masks unrelated sensitive details locally and lets the user review the image and question before sending them.',
    tags: ['TypeScript', 'Visual privacy', 'Vision-language models'],
    icon: windows7Icons.code,
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/query-aware-visual-privacy-engine',
      },
    ],
  },
  {
    title: 'XWrapped',
    status: 'Prototype',
    description:
      'Enter an X handle to generate a shareable stats card without signing in. The card uses public profile totals and a sample of the account’s most-liked posts, and explains what the sample covers.',
    tags: ['Web', 'Social media', 'Data visualization'],
    icon: publicPath('/brands/x.svg'),
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/xwrapped',
      },
    ],
  },
  {
    title: 'The Frontier',
    status: 'Daily tech newspaper',
    description:
      'A daily technology newspaper with a new edition at 6 a.m. IST. A scheduled pipeline collects stories, groups coverage and publishes dated editions that readers can revisit in the archive.',
    tags: ['Elixir', 'Phoenix', 'SQLite', 'Oban'],
    icon: windows7Icons.browser,
    image: publicPath('/work/frontier-broadsheet.png'),
    alt: 'The Frontier broadsheet front page',
    gallery: [
      { src: publicPath('/work/frontier-broadsheet.png'), label: 'Broadsheet' },
      {
        src: publicPath('/work/frontier-digest.png'),
        label: 'Hacker News digest',
      },
    ],
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/The-Frontier',
      },
    ],
  },
  {
    title: 'MANU',
    featuredNote: 'Hackathon winner',
    repositoryCreated: '2026-09-18',
    status: 'Code Cortex Hackathon winner',
    description:
      'A supervised regression system that predicts protein stability changes caused by single amino acid mutations. Built an end-to-end workflow covering dataset preprocessing, mutation-level feature preparation, model training, validation and metric-based evaluation. Presented the research use case, methodology and limitations to judges, winning the Code Cortex Hackathon.',
    tags: ['Python', 'Machine learning', 'Regression', 'Biotechnology'],
    icon: windows7Icons.code,
    links: [
      { label: 'Open source code', href: 'https://github.com/monabji/Manu' },
    ],
  },
  {
    title: 'CarWars',
    status: 'Shipped',
    description:
      'A PS1-style player-versus-player vehicle combat game built in Unity with C#. Developed responsive car controls, collision handling, damage and game-state logic, and an arcade combat loop. Created low-poly assets and retro materials in Blender, then refined physics, asset scaling, UI and handling through playtesting. Showcased at the Gravitas Expo.',
    tags: ['Unity', 'C#', 'Blender', 'Game development'],
    icon: windows7Icons.gamepad,
    links: [
      { label: 'Open source code', href: 'https://github.com/ACM-VIT/carwars' },
    ],
  },
  {
    title: 'Research Paper Knowledge Graph',
    status: 'In progress',
    description:
      'A MySQL database project in progress connecting research papers, authors, institutions, datasets, methods, citations and keywords. The design models many-to-many authorship relationships and recursive citation networks, translates ER/EER designs into relational schemas, and normalizes tables through 3NF for reliable queries and reduced redundancy.',
    tags: ['MySQL', 'Database design', 'ER/EER modeling', 'Normalization'],
    icon: windows7Icons.projects,
    links: [],
  },
  {
    title: 'sork (NutriHack)',
    repositoryCreated: '2026-09-04',
    status: 'NutriHack finalist',
    description:
      'A nutrient degradation tracker built for the NutriHack Food Hackathon. The project explores food-supply-chain scenarios using product facts, transport assumptions and clearly labeled nutrient-decay and emissions estimates. Built with React, TypeScript and Vite.',
    tags: ['React', 'TypeScript', 'Vite', 'NutriHack'],
    icon: windows7Icons.projects,
    links: [
      { label: 'Open source code', href: 'https://github.com/monabji/Sork' },
    ],
  },
  {
    title: 'AI Retinopathy Grading',
    repositoryCreated: '2026-08-21',
    status: 'In progress',
    description:
      'An AI project in progress for detecting and grading diabetic retinopathy from retinal imagery using the IDRiD dataset.',
    tags: ['Python', 'AI / ML', 'Healthtech'],
    icon: windows7Icons.code,
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/idrid-dr-grading',
      },
    ],
  },
  {
    title: 'Hackathon Winners Library',
    image: publicPath('/work/winners.webp'),
    alt: 'Hackathon Winners Library screenshot',
    status: 'Live website',
    description:
      'A focused website for tracking hackathon winners and collecting standout builds in one browsable library.',
    tags: ['Web', 'Database', 'Hackathons'],
    icon: windows7Icons.browser,
    links: [
      {
        label: 'Visit website',
        href: 'https://hackathon-winners-library.vercel.app/',
      },
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/hackathon-winners-library',
      },
    ],
  },
  {
    title: 'UDID Saathi',
    image: publicPath('/work/udid.webp'),
    alt: 'UDID Saathi screenshot',
    repositoryCreated: '2026-08-26',
    status: 'Prototype',
    description:
      'An accessible citizen-service redesign for India’s UDID journey: applications, corrections, appointments, renewals, and progress tracking for the Build For India hackathon.',
    tags: ['React', 'TypeScript', 'Accessibility'],
    icon: windows7Icons.browser,
    links: [
      {
        label: 'Visit website',
        href: 'https://build-for-india-main.vercel.app/',
      },
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/build-for-india',
      },
    ],
  },
  {
    title: 'TonoClear',
    featuredNote: 'Hackathon winner',
    repositoryCreated: '2026-10-23',
    status: 'ACEi Hackathon winner · 3rd place',
    description:
      'A functional ophthalmology training prototype for applanation tonometry and ocular foreign-body removal, built in response to an Aravind Eye Hospital challenge. Integrated a physical model eye, sensing hardware and software feedback to support instrument positioning, force control and repeatable practice. Demonstrated at the ACEi Hackathon in Chennai.',
    tags: ['Healthcare simulation', 'Hardware', 'IoT', 'Software integration'],
    icon: windows7Icons.code,
    links: [
      {
        label: 'View presentation',
        href: 'https://docs.google.com/presentation/d/1qWeE5ZlsOR0pKk2-CBKRMkFW9mXUaIu1w1aE0Wzf25I/edit?usp=sharing',
      },
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/Applanation-tonometry-webapp',
      },
    ],
  },
  {
    title: 'cookie-curtain',
    repositoryCreated: '2026-08-29',
    status: 'Public repository',
    description:
      'A privacy-first Chromium extension that automatically rejects cookie consent pop-ups.',
    tags: ['JavaScript', 'Chromium', 'Browser extension', 'Privacy'],
    icon: windows7Icons.browser,
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/cookie-curtain',
      },
    ],
  },
  {
    title: 'spica',
    repositoryCreated: '2026-10-05',
    status: 'Contributor',
    description:
      'A game-like user interface for the pi harness, written in Zig. This repository is a fork of ACM-VIT/spica.',
    tags: ['Zig', 'UI', 'Game development'],
    icon: windows7Icons.gamepad,
    links: [
      { label: 'Open source code', href: 'https://github.com/monabji/spica' },
    ],
  },
  {
    title: 'manav-portfolio',
    repositoryCreated: '2026-08-30',
    status: 'In progress',
    description:
      'A personal portfolio website that is still being developed and has not yet been hosted.',
    tags: ['TypeScript', 'Portfolio', 'Web'],
    icon: windows7Icons.home,
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/manav-portfolio',
      },
    ],
  },
  {
    title: 'Pocket-town',
    repositoryCreated: '2026-10-10',
    status: 'Hackathon project',
    description:
      'A financial learning game for kids, made for the IIIT Hyderabad Megathon x Singularity Hackathon.',
    tags: ['Game development', 'Financial literacy', 'Hackathon'],
    icon: windows7Icons.profile,
    links: [
      {
        label: 'Open source code',
        href: 'https://github.com/monabji/Pocket-town',
      },
    ],
  },
];

export const designProjects: Project[] = [
  {
    title: 'Skull Landscape',
    status: 'Blender',
    category: 'Landscapes / Blender',
    image: publicPath('/work/skull-landscape.png'),
    alt: 'A Blender render of a skull in a rocky landscape with shallow depth of field',
    description:
      'Natural textures, depth of field, and a cinematic environmental composition.',
    tags: ['3D', 'Environment'],
    icon: windows7Icons.blender,
    links: [],
  },
  {
    title: 'Liminal Pool',
    status: 'Blender',
    category: 'Landscapes / Blender',
    image: publicPath('/work/liminal-pool.png'),
    alt: 'A liminal indoor swimming pool rendered in Blender',
    description:
      'An atmospheric interior study built around reflections and spatial lighting.',
    tags: ['3D', 'Lighting'],
    icon: windows7Icons.blender,
    links: [],
  },
  {
    title: 'Flooded Tunnel',
    status: 'Blender',
    category: 'Landscapes / Blender',
    image: publicPath('/work/flooded-tunnel.png'),
    alt: 'A moody flooded tunnel environment rendered in Blender',
    description:
      'Repetition, water, and subdued lighting create an immersive architectural scene.',
    tags: ['3D', 'Environment'],
    icon: windows7Icons.blender,
    links: [],
  },
  {
    title: 'Fog City',
    status: 'Game map',
    category: 'Game map design',
    image: publicPath('/work/game-map.png'),
    alt: 'A foggy, abandoned-looking city block designed as a game map',
    description:
      'A quiet urban block with worn buildings, dim streetlights, and an uneasy mood.',
    tags: ['Game map', 'Worldbuilding'],
    icon: windows7Icons.blender,
    links: [],
  },
  {
    title: 'Procedural Planet',
    status: 'Blender',
    category: 'Nodes / Blender',
    image: publicPath('/work/procedural-planet.png'),
    alt: 'A blue procedural planet with cloud detail against a black background',
    description:
      'Layered noise and shader nodes create scalable terrain, clouds, and atmosphere.',
    tags: ['Shaders', 'Nodes'],
    icon: windows7Icons.blender,
    links: [],
  },
  {
    title: 'Board Game Assets',
    status: 'Blender',
    category: 'Assets / Blender',
    image: publicPath('/work/dice-assets.png'),
    alt: 'A colorful Blender render of a die surrounded by board game pawns',
    description:
      'A playful modeling and materials study using simple, readable forms.',
    tags: ['Assets', 'Materials'],
    icon: windows7Icons.blender,
    links: [],
  },
];
