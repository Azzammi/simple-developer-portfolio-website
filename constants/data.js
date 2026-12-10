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
      `Currently CTO at PT. Treetan Nusantara Network (treetan.com) — an Umroh, Hajj & Muslim-friendly travel marketplace covered by Republika, Media Indonesia, Gatra & Sindo — where I own live integrations with Pospay (PT. Pos Indonesia), Bank Mega Syariah, Ikatan Dokter Indonesia, Detik.com and Jasindo Syariah. I'm also a Full Stack Developer at Physiomobile (Malaysia), a platform serving 44,000+ patients across five clinics.`,
      `I build with PHP (Laravel), Vue.js, React, Flutter and AWS. I'm comfortable working embedded with a client or business team: scoping ambiguous requests, writing PRDs, designing and integrating APIs, deploying on AWS with Docker and CI/CD, and staying accountable for the system after launch. I translate between non-technical stakeholders and engineers, and work in English (C1) and Indonesian.`,
      `I use AI tools daily in delivery — Claude for architecture planning, PRD authoring and review, Cursor for refactoring, and OpenAI Codex for code generation and test scaffolding — shortening the path from customer request to working prototype.`,
    ],
    currentProject: "Treetan",
    currentProjectUrl: "https://treetan.com",
  },
  experience: [
    {
      title: "Full Stack Developer",
      company: "Physiomobile",
      year: "2025",
      companyLink: "https://physiomobile.com/physiotherapy/",
      desc: "Feb 2025 – Present · Shah Alam, Malaysia. Build and maintain Laravel + Vue.js/React apps for a physiotherapy network of 44,000+ patients across 5 clinics — appointment booking, service packages and corporate client portals. Own the full SDLC from UI/UX and REST APIs to cloud deployment and production monitoring.",
    },
    {
      title: "Chief Technology Officer",
      company: "PT. Treetan Nusantara Network",
      year: "2024",
      companyLink: "https://treetan.com",
      desc: "Sep 2024 – Present · Jakarta. Define the technology strategy for treetan.com — architecture, roadmap, security and team standards. Own live integrations with Pospay, Bank Mega Syariah, Ikatan Dokter Indonesia, Detik.com and Jasindo Syariah. Coach the team on Agile, CI/CD and AI-assisted development.",
    },
    {
      title: "IT Project Manager",
      company: "PT. Treetan Nusantara Network",
      year: "2023",
      companyLink: "https://treetan.com",
      desc: "Feb 2023 – Oct 2024 · Jakarta. Authored PRDs and directed end-to-end SDLC across Agile and Waterfall (Trello, ClickUp, Jira). Led cross-functional teams and orchestrated the Treetan integration with the Pospay App (PT. Pos Indonesia).",
    },
    {
      title: "Full Stack Developer (Contract)",
      company: "Physiomobile",
      year: "2023",
      companyLink: "https://physiomobile.com/physiotherapy/",
      desc: "Jun 2023 – Oct 2023 · Shah Alam, Malaysia. Delivered full-stack features across a Laravel backend and Vue.js frontend, from debugging and testing to production deployment.",
    },
    {
      title: "Back End Developer",
      company: "PT. Treetan Nusantara Network",
      year: "2021",
      companyLink: "https://treetan.com",
      desc: "Mar 2021 – Feb 2023 · Jakarta. Decomposed a monolithic Laravel app into a decoupled frontend/backend architecture. Designed and documented REST APIs and schemas, wrote automated tests, and managed cloud deployments and AWS S3 storage.",
    },
    {
      title: "Staff Programmer",
      company: "PT. Global Trend Asia",
      year: "2020",
      companyLink: "https://www.globaltrendasia.com/",
      desc: "Sep 2020 – Feb 2021 · Jakarta. Tier-1 client support for a real-time tracking application, escalating system issues with structured incident reports.",
    },
    {
      title: "Full Stack Developer",
      company: "Freelance (Upwork & referrals)",
      year: "2020",
      companyLink: "https://www.upwork.com/freelancers/~01dda7dbfe66b98013",
      desc: "Mar 2020 – Jul 2025 · Bekasi. Ran discovery, pre-sales consultation, delivery and post-launch support for 10+ web projects for international clients using Laravel, Vue.js, REST APIs and MySQL.",
    },
    {
      title: "B.Sc. Management Information Systems",
      company: "STMIK BANI SALEH",
      year: "2018",
      companyLink: "https://www.stmik.banisaleh.ac.id/view/",
      desc: "2018 – 2022",
    },
    {
      title: "Vocational Diploma, Computer Software Engineering",
      company: "SMK AL-MUHADJIRIN",
      year: "2013",
      companyLink: "#",
      desc: "2013 – 2016",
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
