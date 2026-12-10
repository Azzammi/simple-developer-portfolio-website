import link from "next/link";

const userData = {
  githubUsername: "azzammi",
  name: "Muhammad Luthfi Azzammi",
  designation: "Forward Deployed Engineer | AI-Assisted Delivery",
  avatarUrl: "/avatar.jpg",
  email: "m.luthfiazzammi@gmail.com",
  phone: "+62 821-1098-5076",
  address: "Jakarta, Indonesia",
  // favourite: true -> shown in the "Favourite Projects" section on the home page.
  // links: first link is the primary one (the cover image links to it).
  projects: [
    {
      title: "Physiomobile App",
      year: "2026",
      tech: "Flutter, Laravel · iOS & Android",
      description:
        "Patient app for booking physiotherapy at clinics or at home, managing packages and PMCredit, and chatting with customer service. Backend development and DevOps — handles 1,000+ appointments and 300 transactions per month at a 95% success rate, and cut Google API costs by 90%.",
      imgUrl: "/physiomobile-app.jpg",
      favourite: true,
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.pmmy.customer",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/my/app/physiomobile-physio-rehab/id6749616813",
        },
        { label: "Website", url: "https://physiomobile.com" },
      ],
    },
    {
      title: "Physiomobile Therapist App",
      year: "2026",
      tech: "Flutter, Laravel · iOS & Android",
      description:
        "Therapist app for accepting bookings, tracking earnings and time slips, and recording patient vitals, body charts and exercise instructions. Backend development and DevOps for the shared Laravel platform.",
      imgUrl: "/physiomobile-therapist.jpg",
      favourite: true,
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.pmmy.therapist",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/my/app/physiomobile-for-therapist/id6749616869",
        },
      ],
    },
    {
      title: "Filantropi MUI",
      year: "2026",
      tech: "Flutter, Laravel · Web & Android",
      description:
        "Product manager and backend developer for the web platform and Android app. Targeting 10,000 downloads and Rp 2 billion in donations in its first year.",
      imgUrl: "/filantropi-mui.jpg",
      favourite: true,
      links: [
        { label: "Website", url: "https://filantropimui.com" },
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.muzzaki.app",
        },
      ],
    },
    {
      title: "Shiratha",
      year: "2026",
      tech: "Flutter, Laravel · Web, iOS & Android",
      description:
        "CTO leading research, planning, architecture and testing for the website and Play Store app. Launched September 2026 with 1,000+ downloads so far.",
      imgUrl: "/shiratha-app.jpg",
      favourite: true,
      links: [
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.cs.app.shiratha",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/id/app/shiratha-marketplace-umrah-haj/id6766942312",
        },
        { label: "Website", url: "https://shiratha.com" },
      ],
    },
    {
      title: "Treetan Marketplace & Mobile App",
      year: "2023",
      tech: "Laravel, Vue.js, AWS",
      description:
        "Umrah and tour package marketplace from multiple travel providers, integrated with Pospay, Bank Mega Syariah, Detik.com and Jasindo Syariah. Nationally covered by Republika, Media Indonesia, Gatra & Sindo.",
      imgUrl: "/treetan.jpg",
      favourite: true,
      links: [
        { label: "Website", url: "https://treetan.com" },
        {
          label: "Google Play",
          url: "https://play.google.com/store/apps/details?id=com.cs.treetan",
        },
        {
          label: "App Store",
          url: "https://apps.apple.com/id/app/treetan-umroh-dan-haji/id6444705660",
        },
      ],
    },
    {
      title: "Physiomobile CRM",
      year: "2025",
      tech: "Laravel, Filament",
      description: "Custom CRM built from scratch for a physiotherapy network.",
      links: [],
    },
    {
      title: "Rescue Removals",
      year: "2024",
      tech: "Laravel",
      description: "Booking system for a London removal service.",
      imgUrl: "/Rescue-Removals.png",
      links: [{ label: "Website", url: "https://rescueremovals.com" }],
    },
    {
      title: "Human Resource Information System",
      year: "2023",
      tech: "Laravel",
      description: "HRIS for an outsourcing company.",
      imgUrl: "/hris.png",
      links: [{ label: "Website", url: "https://hris.tas2019-176.com/" }],
    },
    {
      title: "TAS Accounting",
      year: "2022",
      tech: "Laravel",
      description: "Accounting software for tax consultants.",
      imgUrl: "/TASSystem.png",
      links: [{ label: "Website", url: "http://tas2019-176.com/" }],
    },
    {
      title: "Hotel Management System",
      year: "2022",
      tech: "Laravel",
      description: "Hotel management system delivered for an Upwork client.",
      imgUrl: "/hotel.png",
      links: [{ label: "Website", url: "https://hotel.tas2019-176.com/" }],
    },
    {
      title: "Shabab Aqiqah",
      year: "2022",
      tech: "Website",
      description: "Company website for an aqiqah service provider.",
      imgUrl: "/ShababAqiqah.png",
      links: [{ label: "Website", url: "https://shababaqiqah.com" }],
    },
    {
      title: "Indofishes",
      year: "2022",
      tech: "Landing page",
      description: "Landing page for Indofishes.",
      imgUrl: "/Indofishes.png",
      links: [
        {
          label: "Website",
          url: "https://vigorous-mccarthy-8717d1.netlify.app/",
        },
      ],
    },
  ],
  about: {
    title:
      "I'm a customer-facing software engineer with 9+ years of experience taking requirements from discovery to live production",
    description: [
      `Currently a Full Stack Developer at Physiomobile (Malaysia), a physiotherapy network serving 44,000+ patients across five clinics. I own the backend and DevOps for the Physiomobile patient and therapist apps on iOS and Android — handling 1,000+ appointments and 300 transactions a month at a 95% success rate, and cutting Google API costs by 90% — alongside the web platform, internal admin panel and a custom CRM built from scratch.`,
      `Before that, I spent close to four years at PT. Treetan Nusantara Network, growing from Back End Developer to IT Project Manager to CTO. I architected treetan.com — a nationally media-covered Umroh marketplace — and owned its live integrations with Pospay (PT. Pos Indonesia), Bank Mega Syariah, Ikatan Dokter Indonesia, Detik.com and Jasindo Syariah.`,
      `I build with PHP (Laravel), Vue.js, React, Flutter and AWS. I'm comfortable working embedded with a client or business team: scoping ambiguous requests, writing PRDs, designing and integrating APIs, deploying on AWS with Docker and CI/CD, and staying accountable for the system after launch. I translate between non-technical stakeholders and engineers, and work in English (C1) and Indonesian.`,
      `I use AI tools daily in delivery — Claude for architecture planning, PRD authoring and review, Cursor for refactoring, and OpenAI Codex for code generation and test scaffolding — shortening the path from customer request to working prototype.`,
    ],
    currentProject: "Physiomobile",
    currentProjectUrl: "https://physiomobile.com",
  },
  // Tech stack shown on the About page. Icons live in public/tech/.
  techStack: [
    {
      group: "AI-Assisted Development",
      items: [
        { name: "Claude", icon: "/tech/claude.svg" },
        { name: "Cursor", icon: "/tech/cursor.svg" },
        { name: "OpenAI Codex", icon: "/tech/codex.svg" },
        { name: "Antigravity", icon: "/tech/antigravity.svg" },
      ],
    },
    {
      group: "Backend",
      items: [
        { name: "PHP", icon: "/tech/php.svg" },
        { name: "Laravel", icon: "/tech/laravel.svg" },
        { name: "Filament", icon: "/tech/filament.svg" },
        { name: "MySQL", icon: "/tech/mysql.svg" },
        { name: "PostgreSQL", icon: "/tech/postgresql.svg" },
        { name: "Redis", icon: "/tech/redis.svg" },
      ],
    },
    {
      group: "Frontend & Mobile",
      items: [
        { name: "JavaScript", icon: "/tech/javascript.svg" },
        { name: "Vue.js", icon: "/tech/vuedotjs.svg" },
        { name: "React", icon: "/tech/react.svg" },
        { name: "Next.js", icon: "/tech/nextdotjs.svg" },
        { name: "Flutter", icon: "/tech/flutter.svg" },
        { name: "HTML5", icon: "/tech/html5.svg" },
        { name: "CSS3", icon: "/tech/css.svg" },
      ],
    },
    {
      group: "DevOps & Cloud",
      items: [
        { name: "AWS", icon: "/tech/aws.svg" },
        { name: "Google Cloud", icon: "/tech/googlecloud.svg" },
        { name: "DigitalOcean", icon: "/tech/digitalocean.svg" },
        { name: "Laravel Cloud", icon: "/tech/laravel.svg" },
        { name: "Docker", icon: "/tech/docker.svg" },
        { name: "Linux", icon: "/tech/linux.svg" },
        { name: "Nginx", icon: "/tech/nginx.svg" },
        { name: "Git", icon: "/tech/git.svg" },
        { name: "GitHub", icon: "/tech/github.svg" },
        { name: "GitLab", icon: "/tech/gitlab.svg" },
      ],
    },
    {
      group: "Delivery & Product",
      items: [
        { name: "Jira", icon: "/tech/jira.svg" },
        { name: "ClickUp", icon: "/tech/clickup.svg" },
        { name: "Trello", icon: "/tech/trello.svg" },
        { name: "Notion", icon: "/tech/notion.svg" },
      ],
    },
  ],
  experience: [
    {
      title: "Full Stack Developer",
      company: "Physiomobile",
      companyLink: "https://physiomobile.com/physiotherapy/",
      period: "Feb 2025 – Present",
      location: "Shah Alam, Malaysia",
      current: true,
      context: "Manual physiotherapy network — 44,000+ patients, 5 clinics across Malaysia",
      highlights: [
        "Build and maintain full-stack web apps for appointment booking, service package management and corporate client portals.",
        "Own the complete SDLC — from responsive UI/UX and RESTful APIs through cloud deployment, automated testing and production monitoring.",
        "Work directly with clinical and business stakeholders to turn operational requirements into shipped features.",
        "Use Cursor, Claude and Codex daily to shorten feature delivery cycles.",
      ],
      tech: ["Laravel", "Vue.js", "React", "Flutter", "AWS"],
    },
    {
      title: "Chief Technology Officer",
      company: "PT. Treetan Nusantara Network",
      companyLink: "https://treetan.com",
      period: "Sep 2024 – Present",
      location: "Jakarta, Indonesia",
      current: true,
      context: "Umroh, Hajj & Muslim-friendly travel marketplace — covered by Republika, Media Indonesia, Gatra & Sindo",
      highlights: [
        "Define the end-to-end technology strategy: platform architecture, engineering roadmap, security posture and team standards.",
        "Own live integrations with Pospay (PT. Pos Indonesia), Bank Mega Syariah, Ikatan Dokter Indonesia, Detik.com and Jasindo Syariah.",
        "Use Claude for PRD authoring and product discovery, cutting time-to-spec for new features.",
        "Coach the engineering team on Agile, CI/CD and AI-assisted development workflows.",
      ],
      tech: ["Architecture", "API Integrations", "CI/CD", "Team Leadership"],
    },
    {
      title: "IT Project Manager",
      company: "PT. Treetan Nusantara Network",
      companyLink: "https://treetan.com",
      period: "Feb 2023 – Oct 2024",
      location: "Jakarta, Indonesia",
      highlights: [
        "Authored PRDs and directed end-to-end SDLC across Agile and Waterfall.",
        "Led cross-functional teams through sprint planning, backlog grooming, risk management and stakeholder reporting.",
        "Orchestrated the Treetan integration with the Pospay App (PT. Pos Indonesia), opening payments to a national consumer base.",
      ],
      tech: ["Jira", "ClickUp", "Trello", "Agile / Scrum"],
    },
    {
      title: "Full Stack Developer (Contract)",
      company: "Physiomobile",
      companyLink: "https://physiomobile.com/physiotherapy/",
      period: "Jun 2023 – Oct 2023",
      location: "Shah Alam, Malaysia",
      highlights: [
        "Delivered full-stack features from debugging and testing to production deployment, within fixed contract timelines.",
      ],
      tech: ["Laravel", "Vue.js"],
    },
    {
      title: "Back End Developer",
      company: "PT. Treetan Nusantara Network",
      companyLink: "https://treetan.com",
      period: "Mar 2021 – Feb 2023",
      location: "Jakarta, Indonesia",
      highlights: [
        "Decomposed a monolithic Laravel app into a decoupled frontend/backend architecture, enabling parallel development.",
        "Designed and documented RESTful APIs and database schemas, wrote automated tests and integrated third-party APIs.",
        "Managed cloud deployments and AWS S3 storage.",
      ],
      tech: ["Laravel", "REST APIs", "MySQL", "AWS S3"],
    },
    {
      title: "Staff Programmer",
      company: "PT. Global Trend Asia",
      companyLink: "https://www.globaltrendasia.com/",
      period: "Sep 2020 – Feb 2021",
      location: "Jakarta, Indonesia",
      highlights: [
        "Provided Tier-1 client support for a real-time tracking application and escalated issues with structured incident reports.",
      ],
      tech: [],
    },
    {
      title: "Full Stack Developer",
      company: "Freelance — Upwork & referrals",
      companyLink: "https://www.upwork.com/freelancers/~01dda7dbfe66b98013",
      period: "Mar 2020 – Jul 2025",
      location: "Bekasi, Indonesia",
      highlights: [
        "Ran discovery, pre-sales consultation, delivery and post-launch support for 10+ web projects for international clients.",
        "Handled maintenance, data migration and feature iterations after launch.",
        "Adopted Cursor and Codex across client projects to speed up delivery and reduce technical debt.",
      ],
      tech: ["Laravel", "Vue.js", "REST APIs", "MySQL"],
    },
  ],
  education: [
    {
      title: "B.Sc. Management Information Systems",
      school: "STMIK BANI SALEH",
      link: "https://www.stmik.banisaleh.ac.id/view/",
      period: "2018 – 2022",
    },
    {
      title: "Vocational Diploma, Computer Software Engineering",
      school: "SMK AL-MUHADJIRIN",
      period: "2013 – 2016",
    },
  ],
  resumeUrl: "/Resume_Luthfi_Azzammi.pdf",
  socialLinks: {
    instagram: "https://instagram.com/luthfi_azzammi",
    linkedin: "https://linkedin.com/in/azzammi",
    github: "https://github.com/Azzammi",
    facebook: "https://facebook.com/saya.user",
  },
};

export default userData;
