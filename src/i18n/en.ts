export const en = {
  // ---------- NAV ----------
  nav: {
    about: "About",
    experience: "Experience",
    languages: "Languages",
    projects: "Projects",
    writing: "Writing",
  },

  // ---------- HERO ----------
  hero: {
    role: "Backend Software Engineer",
    tagline:
      "Backend Software Engineer specialized in C# (.NET) and scalable backend systems. I design and build high-performance APIs and data-intensive platforms that run reliably at scale.",
  },

  // ---------- ABOUT ----------
  about: {
    heading: "About",
    p1: "Backend Software Engineer specialized in C# (.NET) and scalable backend systems. I design and build high-performance APIs and data-intensive platforms with a strong focus on scalability, low latency, security, and fault tolerance. I have hands-on experience with REST & GraphQL APIs, Redis, RabbitMQ, message-based workflows, SFTP and cloud-storage pipelines, and CI/CD.",
    p2: "Currently, I'm a Backend Engineer at Ucall, a contact-center operation with 1,000+ employees handling 1M+ calls per day. There I led the backend of a 2-person team building a call-quality-control platform that processes 500K+ audio and chat interactions. Before that, I co-founded Bytebooster as CTO, where we built Kilunga, an agritech product that drew interest from players in the agriculture sector in Angola and abroad.",
    p2_ucall_label: "Ucall",
    p3: "I'm comfortable working in international, distributed teams, collaborating closely with DevOps and product stakeholders. I value clean code, solid architecture, and continuous improvement, and I aim to deliver solutions that are secure and reliable while driving real business value.",
    p4: "Outside of work, I find inspiration in connecting with the tech community, continuous learning, and exploring new technologies.",
  },

  // ---------- EXPERIENCE ----------
  experience: {
    heading: "Experience",
    resumeBtn: "View full résumé",
    resumeBtnAts: "Download ATS-friendly résumé",
    generatingBtn: "Generating PDF...",
    cvFocusLabel: "Résumé focus",
    cvFocusDotnet: "C# / .NET",
    cvFocusNode: "Node.js / TypeScript",
    // Full experience list (translatable parts only)
    items: {
      spacium: {
        role: "Frontend Developer → Team Lead",
        seniority: "Founding Team",
        company: "SPACIUM",
        description:
          "Unpaid role in the second founding team of SPACIUM, a new department that supports entrepreneurs and startups. I started on frontend and design and was later appointed to lead the whole team. I worked on building scalable, high-performance web applications. I designed responsive, intuitive user interfaces and partnered closely with design and backend teams to keep the product experience consistent end to end. Using Next.js, TypeScript, Tailwind CSS, and React, I raised the site's Lighthouse performance score from 54 to 98 and contributed to a cleaner, more maintainable component architecture.",
      },
      risingsystems: {
        role: "Software Developer",
        seniority: "Freelance",
        company: "RisingSystems (partnership)",
        description:
          "Freelance partnership with another developer under the working name RisingSystems, taking on client projects as they came up. Our delivered project was the corporate website of Somobes (Sociedade Moçambicana de Bens e Serviços), a logistics group in Mozambique, presenting the company and its services. I built the site from the assets and requirements provided by the client's project lead and delivered it in late 2024, handing over the project and ownership of the code repositories to the client.",
      },
      freelance: {
        role: "Full Stack Developer",
        seniority: "Junior",
        company: "Freelance",
        description:
          "As a Freelance Full Stack Developer, I delivered end-to-end web applications for startups, combining frontend and backend technologies (React, Node.js, Express.js, and PostgreSQL) to build solutions that fit each client's needs. I designed scalable architectures, optimized system performance, and built responsive interfaces that strengthened clients' digital presence.",
      },
      ucall: {
        role: "Backend Engineer",
        seniority: "Mid-Level",
        company: "Ucall",
        description:
          "Backend engineer on communication and contact-center systems built with C# and .NET, at a BPO with 1,000+ employees that handles 1M+ calls per day across its operations. I led the backend of a 2-person team building a call-quality-control platform that processes 500K+ audio and chat interactions, with features like automatic rotation of supervisors and team assistants integrated with an attendance-control system. I also built media pipelines that import audio into a local SFTP server and offload recordings to cloud storage (Wasabi), and developed self-service IVR solutions. Day-to-day I work with RabbitMQ for message-based workflows, Redis for low-latency critical paths, and collaborate closely with DevOps to keep systems stable under real-world load.",
      },
      wahitech: {
        role: "Backend Developer",
        seniority: "Freelance",
        company: "Wahitech",
        description:
          "Backend developer on a two-person freelance team (backend + Vue.js frontend) building a subscription-based financial dictionary platform, where companies and individuals look up financial terms and content. I built the ASP.NET Core (.NET 8) API in a Clean Architecture layout with EF Core and SQL Server: Identity with JWT access and refresh tokens, subscription plans with shared search quotas across sub-accounts, in-memory caching with targeted invalidation, payments and discount coupons, support tickets, and a small CMS for the public site. I also built the email integration (SMTP via MailKit, working with Outlook and Google accounts) and SMS notifications, S3-compatible object storage for uploads, and Docker deployments through GitHub Actions.",
      },
      bytebooster: {
        role: "Co-founder & CTO",
        seniority: "C-Level",
        company: "Bytebooster",
        description:
          "Co-founder and CTO of an early-stage startup, started in late 2022 and formally registered in 2023. I led technical strategy and software architecture and built Kilunga, an agritech product that drew interest from players in the agriculture sector in Angola and abroad. The company did not reach its first paid contract and the founders parted ways in 2026.",
      },
    },
    presentLabel: "Present",
  },

  // ---------- PROJECTS ----------
  projects: {
    heading: "Projects",
    viewArchive: "View full archive projects",
    studioLink: "InkDusk, my game studio",
    items: {
      orus: {
        title: "ORUS",
        description:
          "A product I founded and build on my own: a self-hosted infrastructure reliability platform that turns raw server and application signals into one evidence-backed incident, works out which team owns it and alerts only that team, then tracks acknowledgement, escalation and recovery. A .NET 10 agent runs on Linux and Windows servers (about 58 MB of RAM and 1% CPU), authenticates with ECDSA P-256 keys and certificate pinning, and buffers data in a bounded SQLite outbox, so a server outage replays with no gaps or duplicates. The server ingests metrics into daily-partitioned PostgreSQL tables, forecasts disk exhaustion, and keeps an append-only audit log behind mandatory TOTP login. Designed through 8 architecture decision records and a threat model, with signed releases, integration tests on real PostgreSQL, and a bilingual sales site. Piloted on real infrastructure.",
        // Shorter version used in the generated CV.
        cvDescription:
          "Self-hosted infrastructure reliability platform I founded and build: turns server and application signals into one evidence-backed incident, routes it to the owning team and tracks escalation. A .NET 10 agent (about 58 MB RAM, 1% CPU) buffers data in a SQLite outbox so outages replay without gaps. Piloted on real infrastructure.",
        liveMask: "Incident Routing & Observability",
      },
      entitle: {
        title: "Entitle.",
        description:
          "A real-time access-control engine for SaaS products. Built to centralize subscription logic, feature entitlements, rollout rules, and access decisions through a scalable event-driven architecture. Features deterministic subscription state management, feature flags, audit logs, and a developer-focused access control API.",
        cvDescription:
          "Real-time access-control engine for SaaS: subscriptions, feature flags, rollout rules and audit logs behind one event-driven API.",
        liveMask: "Access-Control Engine",
      },
      ulock: {
        title: "Ulock Proxy Service",
        description:
          "High-performance proxy service engineered in C# to ensure secure and reliable request routing. Focused on low-latency communication and resilience in distributed environments.",
        cvDescription:
          "Low-latency C# proxy for secure, reliable request routing in distributed environments.",
        liveMask: "C# Proxy Service",
      },
      imoni: {
        title: "Imoni",
        description:
          "A full-stack personal finance application built as a Progressive Web App (PWA). Features an offline-first architecture with reliable data synchronization, so it works fully even without an internet connection.",
        cvDescription:
          "Offline-first personal finance PWA with reliable data sync; works fully without a connection.",
        liveMask: "Offline-first Finance PWA",
      },
    },
  },

  // ---------- WRITING ----------
  writing: {
    heading: "Writing & Social",
  },

  // ---------- STUDIO PAGE (/inkdusk) ----------
  studio: {
    nav: {
      label: "Studio",
      games: "Games",
      studio: "Studio",
      press: "Press",
      menu: "Menu",
      close: "Close",
      skip: "Skip to content",
      pause: "Pause the slides",
      play: "Play the slides",
    },
    featuredLabel: "Featured games",
    logoAlt: "InkDusk",
    line: "Independent game studio.",
    about:
      "InkDusk is Ivandro Neto's independent game studio.",
    aboutDetail:
      "The studio brings together game development, visual design, writing and original worlds. Its work ranges from the noir action of The Crows of San Corvo to the immediate arcade play of Color Rain.",
    principles: {
      independent: {
        title: "Independent",
        text: "Created and developed outside a traditional publisher.",
      },
      games: {
        title: "2 games",
        text: "One project in development and one released title.",
      },
      languages: {
        title: "Bilingual",
        text: "English and Portuguese are part of the studio experience.",
      },
    },
    gamesTitle: "Games",
    gameLink: "See the game",
    games: {
      sanCorvo: {
        tags: ["Windows", "in development"],
        summary:
          "A 2D run-and-gun noir. One night in 1964, a dead partner and a city that belongs to one family.",
        status: "In development for Windows. Demo coming soon.",
        heroAlt:
          "A crow on a mooring post at a rainy pier, a hat floating in the dark water.",
        pitch1:
          "San Corvo, 1964. At eleven at night, detective Frank Moretti's partner is found floating at Pier 9 with a crow ring in his pocket. Frank doesn't wait for the morning report.",
        pitch2:
          "The Crows of San Corvo is a 2D run-and-gun noir set over that one night, from the docks up to the villa of the family that runs the city.",
        featureAlt:
          "Frank Moretti, in a wet trench coat, holds a police radio in one hand and a revolver in the other.",
        demoSoon: "Demo coming soon",
        demoNote: "It covers the first act, The Docks.",
        demoButton: "Play the demo",
        storeButton: "See the store page",
        trailerTitle: "Trailer",
        trailerButton: "Watch the trailer",
        screenshotsTitle: "Screenshots",
        facts: {
          genre: { label: "Genre", value: "2D action, noir" },
          platform: { label: "Platform", value: "Windows" },
          controls: {
            label: "Controls",
            value: "Gamepad, or keyboard and mouse",
          },
          languages: { label: "Languages", value: "English and Portuguese" },
          status: { label: "Status", value: "In development" },
        },
        askTitle: ["Eddie asked the questions.", "Frank did the shooting."],
        askText:
          "Now there is only Frank. Some of the men he meets tonight know something, and dead men don't talk. Keep one alive long enough and he may tell you where to go next.",
        artNote: "Cutscene art from the game.",
        panels: {
          mercer: {
            caption: "Mercer Street. The Velvet Room is open.",
            alt: "Frank Moretti walks towards the red neon of the Velvet Room in the rain, two crows watching from a street lamp.",
          },
          sal: {
            caption: "Big Sal runs the docks.",
            alt: "Big Sal, a huge man in braces, cracks his knuckles in a boxing ring.",
          },
          velvet: {
            caption: "At the Velvet Room, the band keeps playing.",
            alt: "Frank pulls back a curtain and looks into a smoky nightclub where a singer in red performs.",
          },
          nico: {
            caption: "Nico wants his father's respect.",
            alt: "Nico Castellano in a white dinner jacket leans on a piano and points a revolver.",
          },
          precinct: {
            caption: "Even the police station isn't safe.",
            alt: "Frank stands in the rain in front of the police precinct, gun in hand.",
          },
        },
        cast: {
          title: "Who's who",
          frank: {
            name: "Frank Moretti",
            text:
              "Detective at Precinct 9. He was always the one who shot. Tonight he has to learn to ask.",
          },
          lena: {
            name: "Lena Vale",
            text:
              "She sings at the Velvet Room. Nobody talks to her while she's singing, not even Frank.",
          },
          mickey: {
            name: "Mickey",
            text:
              "Barman at the Velvet Room. He works with cotton in his ears, and he has his reasons.",
          },
          gus: {
            name: "Old Gus",
            text: "Night watchman at the docks. Him, his lantern and the rain.",
          },
        },
        bosses: {
          title: "The ones who won't talk nicely",
          text:
            "Seven acts, seven bosses. None of them goes down the way the last one did.",
          sal: {
            name: "Big Sal",
            place: "The Docks",
            text:
              "A former boxing champion. He keeps coming, and he only opens up when a heavy punch misses.",
          },
          nico: {
            name: "Nico Castellano",
            place: "The Velvet Room",
            text:
              "The Don's son. He sends his men out first and shoots when you're busy with them.",
          },
          brody: {
            name: "Sergeant Brody",
            place: "The Precinct",
            text:
              "He hears an order in the station's loudspeakers. Silence the right one and he comes back to himself for a few seconds.",
          },
          conductor: {
            name: "The Conductor",
            place: "The Night Line",
            text:
              "He fights on the roof of a moving train. Five shells, then he reloads. Count them.",
          },
          nurse: {
            name: "The Head Nurse",
            place: "Mercy Sanatorium",
            text:
              "With the lights out she can't see you. She can hear every step.",
          },
          organist: {
            name: "The Organist",
            place: "St. Corvus",
            text:
              "He attacks in time with the hymn. The silence between verses is all you get.",
          },
          don: {
            name: "Don Vittorio",
            place: "The Hill",
            text: "Head of the family. That cane isn't for walking.",
          },
        },
        play: {
          title: "How it plays",
          guns: {
            title: "Three guns, and never enough shells",
            text:
              "Frank's revolver never runs dry. The shotgun and the tommy gun have to be found, and so does the ammunition.",
            colt: "Colt .38 revolver",
            shotgun: "Shotgun",
            tommy: "Tommy gun",
          },
          casebook: {
            title: "A casebook that fills up",
            text:
              "Photos, letters, newspapers and names written in chalk. Everything Frank finds goes into the casebook, and that's where the answers are.",
            alt:
              "Frank's open casebook, with a list of clues and a photo of guns hidden in a sardine crate.",
            heraldAlt:
              "Front page of the San Corvo Herald: Pier Nine Shooting. Weather: rain.",
          },
          locks: {
            title: "Locks that make you read",
            text:
              "Padlocks, safes, levers and torn letters. The code is always somewhere in the act, in something you have already picked up or walked past.",
            alt:
              "Brass padlock with three number wheels, labelled Pier 9 Gate.",
          },
          close: {
            title: "When it gets too close",
            text:
              "In the worst moments the game turns into an action scene and gives you one button and very little time.",
          },
          level: {
            title: "Three difficulties",
            text:
              "Rookie, Detective and Hard-Boiled. You can change your mind halfway through the night.",
          },
        },
        places: {
          title: "Around the city",
          note: "Scenery art from the game.",
          belfry: "The belfry of St. Corvus",
          cells: "The cells at Precinct 9",
          train: "The Night Line, engine number 4",
          belfryAlt:
            "Inside a stone tower: two bronze bells, organ pipes, candles and crows on the windowsills.",
          cellsAlt:
            "Three rusty cells with chained doors. A prisoner reaches through the bars.",
          trainAlt:
            "Black steam locomotive with a red cab and a crow-masked driver at the window.",
        },
        music: {
          title: "Listen to the city",
          text:
            "Three tracks from the game, put together from recordings of real instruments. Each place sounds different from the last.",
          bandNote: "The Night Owls, house band at the Velvet Room.",
          bandAlt:
            "Saxophone, trumpet, double bass and drums. The bass drum says The Night Owls.",
          play: "Play",
          pause: "Pause",
          docks: {
            name: "The Docks",
            text: "Harmonica, double bass and a foghorn.",
          },
          nightline: {
            name: "The Night Line, shootout",
            text: "Train metal in seven-eight time.",
          },
          sanatorium: {
            name: "Mercy Sanatorium",
            text: "A piano lullaby that keeps losing notes.",
          },
        },
        media: {
          title: "Images from the game",
          inGame: "gameplay",
          open: "Open image",
          previous: "Previous image",
          next: "Next image",
          close: "Close",
        },
        lineupHint: "Pick one to see how they fight.",
        gallery: "See images",
        nightTitle: "One night, seven acts",
        acts: {
          docks: { name: "The Docks", text: "Rain, crates and the men who dumped the body. Cranes overhead, a boxing ring at the end." },
          velvet: { name: "The Velvet Room", text: "The family's nightclub. Lena sings, Nico listens, and the dance floor is full." },
          precinct: { name: "The Precinct", text: "Frank's own station, with the wrong people inside. Past the archive and down to the cells." },
          nightline: { name: "The Night Line", text: "An elevated train that doesn't stop. You fight inside the cars and on top of them." },
          sanatorium: { name: "Mercy Sanatorium", text: "The lights are off and the patients are humming. All you have is the torch strapped to your gun." },
          stcorvus: { name: "St. Corvus", text: "A church with an organ that won't be quiet. Down to the catacombs, then up to the bells." },
          hill: { name: "The Hill", text: "The Don's villa, just before dawn. Gardens, kitchen, ballroom, terrace." },
        },
      },
      colorRain: {
        tags: ["Arcade", "browser, Windows and Linux"],
        summary:
          "Dodge the rain. Every drop is a note of the song you are hearing.",
        status: "Version 2.0 is out. Play it in the browser.",
        playButton: "Play in the browser",
        trailerButton: "Watch the trailer",
        trailerTitle: "Trailer",
        headline: "Every drop is a note",
        text:
          "You are a white square. Each drop touches the ground on the note you hear, and when the song speeds up, the rain speeds up with it.",
        tryIt:
          "Try it here: move the mouse, or slide your finger. Don't get touched.",
        dry: "Dry for",
        best: "Best",
        seconds: "s",
        how: {
          title: "How to play",
          move: {
            title: "Move",
            text: "Arrow keys or WASD. On a phone, drag your finger.",
          },
          listen: {
            title: "Listen",
            text:
              "The rain follows the song, so your ears can tell you when the next drop lands.",
          },
          choose: {
            title: "Choose a song",
            text:
              "Sixteen songs in four colours: blue, red, white and yellow. The game keeps your best score for each one.",
          },
        },
        shots: {
          menu: "The start screen",
          game: "Red Umbrella at 98 BPM",
          songs: "The songs, by colour",
          result: "The score at the end",
        },
        coverAlt:
          "The name Color Rain in thick white letters, with coloured drops falling over it and a white square on the ground.",
        platforms: "The Windows and Linux downloads are on the same page.",
        history: "First made in 2022, rebuilt in 2026.",
        credits:
          "Music direction: Ivandro Neto. The music was made with AI. Electric pianos recorded by Greg Sullivan, edited and mixed for the game,",
      },
    },
    rules: {
      title: "House rules",
      reason: {
        title: "Everything is there for a reason",
        text:
          "A door, a lamp or a crate has to belong to the place. If it's only there to fill space, it goes.",
      },
      motion: {
        title: "What moves in life moves in the game",
        text: "Rain, smoke, fire and cloth are never a still drawing.",
      },
      bosses: {
        title: "Every fight has its own idea",
        text:
          "If two bosses can be beaten the same way, one of them isn't finished.",
      },
      pace: {
        title: "No dead time",
        text:
          "Whoever sat down to play wants to play. Anything that only makes them wait gets cut.",
      },
    },
    kit: {
      title: "Press kit",
      text:
        "Logos, art from both games and a fact sheet in English and Portuguese.",
      button: "Download the press kit",
      size: "ZIP, {size}",
    },
    pressTitle: "Press and contact",
    pressText:
      "For press, videos or anything else about the studio, send an email.",
    joinText: "Want to test the demo or work with us? Write to us.",
    otherGame: "Another game from the studio",
    contact: "Contact",
    byline: "© 2026 Ivandro Neto.",
    portfolioLink: "Software engineering portfolio",
  },

  // ---------- FOOTER ----------
  footer: {
    copy: "© 2026 Ivandro Neto. All rights reserved.",
  },

  // ---------- CV DATA ----------
  cv: {
    role: "Backend Software Engineer",
    summary:
      "Backend Software Engineer with 4+ years of experience building scalable backend systems in C#/.NET and Node.js. I design and maintain high-throughput APIs and data-intensive backend services within a contact-center operation with 1,000+ employees handling 1M+ calls per day, including a call-quality-control platform I led that processes 500K+ audio and chat interactions, SFTP-to-cloud media pipelines, and self-service IVRs. Skilled in REST and GraphQL APIs, RabbitMQ messaging, Redis caching, SFTP and cloud-storage pipelines, and microservices. I collaborate closely with DevOps and product teams to ship reliable, secure, and fault-tolerant features in production.",
    interests:
      "Chess, Photography, Reading, Quality Time with Family & Friends, Mortal Kombat",

    // Node.js / TypeScript focus of the generated CV (same experience,
    // different emphasis). See src/data/cv-focus.ts.
    focus: {
      node: {
        role: "Backend Software Engineer (Node.js / TypeScript)",
        summary:
          "Backend Software Engineer with 4+ years of experience building scalable backend systems in TypeScript/Node.js and C#/.NET. TypeScript is my longest-standing and strongest language: I design new services from scratch and own the full software development lifecycle. I build and maintain high-throughput APIs and data-intensive backend services within a contact-center operation with 1,000+ employees handling 1M+ calls per day, including a call-quality-control platform I led that processes 500K+ audio and chat interactions, SFTP-to-cloud media pipelines, and self-service IVRs. Skilled in Node.js, NestJS, Express, Prisma, PostgreSQL, Redis, RabbitMQ, REST and GraphQL APIs, and event-driven microservices.",
        experienceDescriptions: {
          ucall:
            "Backend engineer at a BPO with 1,000+ employees handling 1M+ calls per day. Led the backend of a 2-person team on a call-quality-control platform that processes 500K+ audio and chat interactions, with automatic supervisor/team-assistant rotation integrated with an attendance-control system. Built media pipelines importing audio into a local SFTP server and offloading recordings to cloud storage (Wasabi), plus self-service IVR solutions. I design the architecture of new projects from scratch and own their full lifecycle, choosing between TypeScript/Node.js and C#/.NET per project. Stack: TypeScript, Node.js, C#/.NET, RabbitMQ, Redis, REST & GraphQL APIs.",
          bytebooster:
            "Co-founder and CTO of an early-stage startup, started in late 2022 and formally registered in 2023. Led technical strategy and architecture and built Kilunga, an agritech product in Node.js and TypeScript that drew interest from agriculture players in Angola and abroad. Company wound down in 2026 before its first paid contract.",
        },
      },
    },

    // Tech skills categories (keys translated)
    techCategories: {
      languages: "Programming Languages",
      frameworks: "Frameworks & Libraries",
      tools: "Tools & Platforms",
    },

    // Education entries
    educations: [
      {
        institution: "ISPTEC",
        degree: "Computer Engineering (in progress, 2021 – present)",
      },
    ],

    // Certifications entries
    certifications: [
      {
        institution: "Grupo Nuveto",
        degree: "Five9 Administrator and Sigma",
      },
      {
        institution: "Rocketseat",
        degree: "Fundamentals of .NET",
      },
      {
        institution: "Udemy",
        degree: "Complete Software Engineering Course",
      },
    ],

    // Resumed (shorter) experience descriptions used in PDF
    experienceResumed: {
      ucall: {
        role: "Backend Engineer",
        seniority: "Mid-Level",
        company: "Ucall",
        description:
          "Backend engineer at a BPO with 1,000+ employees handling 1M+ calls per day. Led the backend of a 2-person team on a call-quality-control platform that processes 500K+ audio and chat interactions, with automatic supervisor/team-assistant rotation integrated with an attendance-control system. Built media pipelines importing audio into a local SFTP server and offloading recordings to cloud storage (Wasabi), plus self-service IVR solutions. Stack: C#/.NET, RabbitMQ, Redis, REST & GraphQL APIs.",
      },
      wahitech: {
        role: "Backend Developer",
        seniority: "Freelance",
        company: "Wahitech",
        description:
          "Backend developer (freelance, Mar–Sep 2025) on a subscription-based financial dictionary platform for companies and individuals. Built the .NET 8 API (Clean Architecture, EF Core, SQL Server): JWT auth with refresh tokens, plans with shared quotas across sub-accounts, in-memory caching with targeted invalidation, payments, SMTP email integration (Outlook/Google) and SMS notifications, S3-compatible storage, Docker deploys via GitHub Actions.",
      },
      bytebooster: {
        role: "Co-founder & CTO",
        seniority: "C-Level",
        company: "Bytebooster",
        description:
          "Co-founder and CTO of an early-stage startup, started in late 2022 and formally registered in 2023. Led technical strategy and architecture and built Kilunga, an agritech product that drew interest from agriculture players in Angola and abroad. Company wound down in 2026 before its first paid contract.",
      },
      risingsystems: {
        role: "Software Developer",
        seniority: "Freelance",
        company: "RisingSystems (partnership)",
        description:
          "Freelance partnership with another developer. Built and delivered the corporate website of Somobes (Sociedade Moçambicana de Bens e Serviços), a logistics group in Mozambique, from the client's assets and requirements, handing over the project and repository ownership to the client (2024).",
      },
      spacium: {
        role: "Frontend Developer / Team Lead",
        seniority: "Founding Team",
        company: "SPACIUM",
        description:
          "Unpaid role in the second founding team of SPACIUM's startup-support department; later led the whole team. Built responsive frontend applications with Next.js, TypeScript, Tailwind CSS, and React. Raised the site's Lighthouse performance score from 54 to 98 and integrated backend APIs in close collaboration with backend and design teams, contributing to a cleaner, more maintainable component architecture.",
      },
      freelance: {
        role: "Full Stack Developer",
        seniority: "Junior",
        company: "Freelance",
        description:
          "Delivered end-to-end web applications for startups using React, Node.js, Express.js, and PostgreSQL. Designed and deployed scalable architectures supporting business growth and operational efficiency. Built responsive UI/UX with attention to performance, delivering custom, maintainable solutions aligned with client needs.",
      },
    },

    languages: [
      {
        language: "Portuguese",
        level: "Fluent",
      },
      {
        language: "English",
        level: "C1",
      },
      {
        language: "German",
        level: "Learning",
      },
    ],

    // sidebar labels
    labels: {
      contact: "Contact",
      email: "Email",
      phone: "Phone",
      linkedin: "LinkedIn",
      github: "Github",
      blog: "Blog",
      web: "Web",
      summary: "Professional Summary",
      education: "Education",
      certifications: "Certifications",
      skills: "Skills",
      languages: "Languages",
      interests: "Interests",
      experience: "Experience",
      selectedProjects: "Selected Projects",
      tech: "Tech",
    },
  },

  // ---------- ARCHIVE ----------
  archive: {
    heading: "All Projects",
    backLabel: "Ivandro Neto",
    columns: {
      year: "Year",
      project: "Project",
      madeAt: "Made at",
      builtWith: "Built with",
      link: "Link",
    },
    madeAt: {
      personalProject: "Personal Project",
      personalStudy: "Personal Study",
      universityProject: "University Project",
    },
    descriptions: {
      orderManagement:
        "Web API built with C# and .NET Core for managing orders and products.",
      templify:
        "Full-stack templating platform. Web version is functional (demo mode), backend in TypeScript/Node.js.",
      designPatterns:
        "Implementation of various software design patterns demonstrating architectural best practices.",
      timeTower: "Puzzle game with an online leaderboard, built in C# with the MonoGame framework (game client, TypeScript leaderboard server and web page) for the Software Engineering course.",
      xpto: "Condominium management system modeling focusing on OOP principles and data persistence.",
    },
  },

  // ---------- UI ----------
  ui: {
    langSwitcherLabel: "Language",
  },
} as const;

// Recursively replace all leaf string literal types with `string`
// so other locales can assign their own strings without type errors.
type DeepString<T> = T extends readonly (infer U)[]
  ? readonly DeepString<U>[]
  : T extends Record<string, unknown>
    ? { readonly [K in keyof T]: DeepString<T[K]> }
    : string;

export type Translations = DeepString<typeof en>;
