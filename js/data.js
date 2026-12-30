/**
 * ==============================================================================
 * PORTFOLIO DATA SOURCE - SHAMIRA SHAHEEN S
 * ==============================================================================
 * Role: Immersive Design Technologist (UI/UX x AR/VR x Data)
 * Single source of truth for all content across the portfolio.
 * 
 * ------------------------------------------------------------------------------
 * HOW TO ADD LINKS (EXAMPLE PROJECT):
 * ------------------------------------------------------------------------------
 * To connect your live GitHub repository, demo video, or Figma prototype:
 * Find the project object in the `projects` array below and paste your URLs
 * between the quotes. If a link is left empty (""), the button will
 * automatically show as disabled with a polite "Coming soon" tooltip.
 * 
 * Example:
 *   {
 *     id: "blend-brew",
 *     title: "Blend & Brew",
 *     github: "https://github.com/Shamira2102/blend-and-brew",
 *     demoVideo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // YouTube, Drive, or local .mp4
 *     figma: "https://www.figma.com/proto/...",                // Figma prototype URL
 *     cover: "assets/images/blend-brew.svg"                    // or assets/images/blend-brew.jpg
 *   }
 * ==============================================================================
 */

const portfolioData = {
  profile: {
    name: "Shamira Shaheen S",
    pronouns: "She/Her",
    title: "Immersive Design Technologist",
    location: "Salem, Tamil Nadu, India",
    // Obfuscated email assembly to protect against web scrapers
    emailUser: "shamirarahim05",
    emailDomain: "gmail.com",
    get email() {
      return `${this.emailUser}@${this.emailDomain}`;
    },
    phone: "+91 9500785279",
    github: "https://github.com/Shamira2102",
    linkedin: "https://www.linkedin.com/in/shamirashaheen",
    statusBadge: "Immersive Design Technologist | UI/UX x AR/VR x Data Analyst",
    headlineFirst: "I design the screen.",
    headlineSecond: "I build the world behind it.",
    typewriterTitles: [
      "Software Developer",
      "UI/UX Designer",
      "AR/VR Developer",
      "Data Analyst",
      "Problem Solver"
    ],
    resumePath: "assets/resume-sde.pdf"
  },

  // Role Lens Switcher (Signature Feature)
  roleLenses: {
    all: {
      id: "all",
      label: "All Disciplines",
      badge: "Immersive Design Technologist",
      summary: "Final-year Computer Science and Design student bridging screen UI/UX design, immersive AR/VR simulation, and data analytics. Translating human-centered Figma prototypes into interactive 3D virtual systems and data platforms using Unity, Unreal Engine, Python, and SQL.",
      projectOrder: ["lifesaver", "blend-brew", "astroinsight", "cultural-chronicles", "chemsafe", "everloom"],
      primarySkillTab: "uiux",
      resumePath: "assets/resume-sde.pdf",
      resumeFile: "Shamira_Shaheen_SDE_Resume.pdf"
    },
    sde: {
      id: "sde",
      label: "SDE",
      badge: "Software Development Engineering",
      summary: "Final-year Computer Science and Design student with hands-on experience in Python, Java, SQL, and interactive application development using Unity and AR/VR technologies. Strong foundation in Data Structures, Algorithms, and problem-solving, complemented by UI/UX expertise in Figma and user-centered design. Seeking opportunities in Software Development or UI/UX to build impactful digital products.",
      projectOrder: ["astroinsight", "lifesaver", "blend-brew", "chemsafe", "cultural-chronicles", "everloom"],
      primarySkillTab: "programming",
      resumePath: "assets/resume-sde.pdf",
      resumeFile: "Shamira_Shaheen_SDE_Resume.pdf"
    },
    uiux: {
      id: "uiux",
      label: "UI/UX",
      badge: "UI/UX & Product Design",
      summary: "Final-year CSD student specializing in UI/UX and immersive AR/VR design, with hands-on experience translating Figma prototypes into functional, interactive interfaces using Unity. Combines strong visual design instincts with the technical ability to bring ideas to life. Seeking opportunities in UI/UX and AR/VR where design thinking and technology come together to create engaging user experiences.",
      projectOrder: ["blend-brew", "everloom", "lifesaver", "cultural-chronicles", "chemsafe", "astroinsight"],
      primarySkillTab: "uiux",
      resumePath: "assets/resume-uiux.pdf",
      resumeFile: "Shamira_Shaheen_UIUX_Resume.pdf"
    },
    arvr: {
      id: "arvr",
      label: "AR/VR",
      badge: "Immersive 3D & XR Development",
      summary: "Final-year CSD student specializing in UI/UX and immersive AR/VR design, with hands-on experience translating Figma prototypes into functional, interactive interfaces using Unity, Unreal Engine, Blender, and the XR Interaction Toolkit. Focused on healthcare simulations, emergency disaster training, and cultural heritage, enriched by industry internship experience at Fusion VR.",
      projectOrder: ["lifesaver", "chemsafe", "cultural-chronicles", "blend-brew", "everloom", "astroinsight"],
      primarySkillTab: "arvr",
      resumePath: "assets/resume-arvr.pdf",
      resumeFile: "Shamira_Shaheen_ARVR_Resume.pdf"
    }
  },

  // 14 Hero Orbit Interactive Skill Chips (arranged across 3 concentric rings)
  // On mobile (<768px), only the 8 chips flagged with `mobile: true` are displayed on a single clean ring.
  heroOrbit: [
    { id: "figma", name: "Figma", category: "UI/UX", ring: 1, mobile: true, icon: "figma" },
    { id: "unity", name: "Unity", category: "XR", ring: 1, mobile: true, icon: "box" },
    { id: "blender", name: "Blender", category: "3D", ring: 1, mobile: true, icon: "cube" },
    { id: "python", name: "Python", category: "Data & AI", ring: 1, mobile: true, icon: "terminal" },
    { id: "unreal", name: "Unreal Engine", category: "XR", ring: 2, mobile: true, icon: "layers" },
    { id: "csharp", name: "C#", category: "XR Scripting", ring: 2, mobile: true, icon: "code" },
    { id: "prototyping", name: "Prototyping", category: "UI/UX", ring: 2, mobile: true, icon: "layout" },
    { id: "data-analyst", name: "Data Analyst", category: "Data", ring: 2, mobile: false, icon: "pie-chart" },
    { id: "sql", name: "SQL", category: "Data", ring: 2, mobile: true, icon: "database" },
    { id: "powerbi", name: "Power BI", category: "Data", ring: 3, mobile: false, icon: "bar-chart-2" },
    { id: "tableau", name: "Tableau", category: "Data", ring: 3, mobile: false, icon: "bar-chart" },
    { id: "java", name: "Java", category: "Programming", ring: 3, mobile: false, icon: "coffee" },
    { id: "flutter", name: "Flutter", category: "Mobile", ring: 3, mobile: false, icon: "smartphone" },
    { id: "xri", name: "XR Interaction Toolkit", category: "XR", ring: 3, mobile: false, icon: "glasses" }
  ],

  // Verified Stat Strip Numbers (strictly honest, no invented metrics)
  stats: [
    { value: "6", suffix: "", label: "Projects Built" },
    { value: "3", suffix: "", label: "Core Domains (SDE · UI/UX · XR)" },
    { value: "8", suffix: "", label: "Industry Certifications" },
    { value: "8.69", suffix: "", label: "Undergraduate CGPA" },
    { value: "2", suffix: "x", label: "SIH Shortlisted (College Level)" }
  ],

  // Infinite Marquee Tools (includes all new skills)
  marqueeTools: [
    { name: "Figma", icon: "figma" },
    { name: "Unity", icon: "box" },
    { name: "Unreal Engine", icon: "layers" },
    { name: "Blender", icon: "cube" },
    { name: "C#", icon: "code" },
    { name: "Python", icon: "terminal" },
    { name: "Java", icon: "coffee" },
    { name: "SQL", icon: "database" },
    { name: "PostgreSQL", icon: "server" },
    { name: "Power BI", icon: "bar-chart-2" },
    { name: "Tableau", icon: "pie-chart" },
    { name: "Flutter", icon: "smartphone" },
    { name: "XR Interaction Toolkit", icon: "glasses" },
    { name: "Prototyping", icon: "layout" }
  ],

  // About Section (Rewritten strictly to specification, without redundant internship/cert mentions)
  about: {
    photo: "assets/images/profile.png",
    photoPlaceholderAlt: "Portrait of Shamira Shaheen S",
    eyebrow: "ABOUT ME",
    headlineFirst: "Designing how it feels.",
    headlineSecond: "Building how it works.",
    paragraphs: [
      "I'm Shamira, a final-year Computer Science and Design student at Sona College of Technology. I work where design and code meet, and I care about how a product feels in the first three seconds and whether it still works on the thousandth tap.",
      "My work spans user-centered interfaces in Figma, immersive VR learning experiences, and data stories that turn raw numbers into decisions. I've built with Flutter, SQL, Unity, and Python, and interned at Fusion VR. One question connects it all: how do we make complex things feel effortless for the person using them?",
      "I'm drawn to technology with purpose: training that keeps people safer, heritage people can step inside, and tools that make data understandable. I build products that are useful first, and beautiful because of it."
    ],
    howIThink: [
      {
        icon: "users",
        title: "Human first",
        desc: "Start from the user, not the tool."
      },
      {
        icon: "sparkles",
        title: "Prototype early",
        desc: "Ideas get better when you can touch them."
      },
      {
        icon: "target",
        title: "Build with purpose",
        desc: "Every feature earns its place."
      }
    ],
    quickFacts: [
      { label: "Location", value: "Salem, Tamil Nadu" },
      { label: "Education", value: "B.E. CSD, 2027 Graduate" },
      { label: "Disciplines", value: "UI/UX x XR x Data x SDE" },
      { label: "Status", value: "Open to opportunities" }
    ]
  },

  // "My Toolkit" Labeled Skill Rows (replaces "Currently Exploring")
  toolkit: [
    {
      group: "Design",
      icon: "layout",
      skills: ["Figma", "Prototyping", "Wireframing", "User Research", "Design Thinking", "HCI", "VR UI Design"]
    },
    {
      group: "XR and Game Dev",
      icon: "box",
      skills: ["Unity", "Unreal Engine", "C#", "XR Interaction Toolkit", "Animation Controllers", "Blender", "Game Development"]
    },
    {
      group: "Data",
      icon: "database",
      skills: ["Python", "SQL", "MySQL", "PostgreSQL", "SQLite", "Excel", "Power BI", "Tableau"]
    },
    {
      group: "Programming and Web",
      icon: "code",
      skills: ["Java", "HTML", "CSS", "JavaScript", "Flutter","React"]
    }
  ],

  // Education Timeline
  education: [
    {
      degree: "B.E. Computer Science and Design",
      institution: "Sona College of Technology, Salem",
      period: "2023 — 2027",
      score: "CGPA: 8.69",
      highlight: "Rank Holder in 2 consecutive semesters",
      description: "Interdisciplinary curriculum merging Computer Science engineering principles, algorithm design, software architecture, Human-Computer Interaction, and multimedia design."
    },
    {
      degree: "Higher Secondary Certificate (HSC) Class XII",
      institution: "Sri Vidya Mandir Senior Secondary School, Salem",
      period: "2023",
      score: "72%",
      highlight: "CBSE Curriculum",
      description: "Rigorous foundation in Mathematics, Physics, Chemistry and Biology."
    },
    {
      degree: "Secondary School Certificate (SSLC) Class X",
      institution: "Sri Vidya Mandir Senior Secondary School, Salem",
      period: "2021",
      score: "91.2%",
      highlight: "Distinction",
      description: "Secondary education with strong academic performance across Science and Mathematics."
    }
  ],

  // Skills Categories with explicit tiers (Core / Working / Familiar)
  skillCategories: [
    {
      id: "uiux",
      title: "UI/UX Design",
      icon: "layout",
      skills: [
        { name: "Figma", level: "Core", note: "Component systems, Auto Layout, Interactive Prototypes" },
        { name: "Prototyping", level: "Core", note: "High-fidelity micro-interactions and user flows" },
        { name: "User Research", level: "Working", note: "Personas, Journey Mapping, User Interviews" },
        { name: "Wireframing", level: "Core", note: "Low-to-mid fidelity structural architecture" },
        { name: "Design Thinking", level: "Working", note: "Empathize, Define, Ideate, Prototype, Test" },
        { name: "HCI (Human-Computer Interaction)", level: "Working", note: "NPTEL Certified cognitive usability principles" },
        { name: "VR UI Design", level: "Working", note: "World-space diegetic & spatial interface design" }
      ]
    },
    {
      id: "arvr",
      title: "AR/VR & Game Dev",
      icon: "box",
      skills: [
        { name: "Unity (VR/AR)", level: "Core", note: "Scene architecture, physics, XR rigs" },
        { name: "C# Scripting", level: "Core", note: "Component lifecycle, event buses, game logic" },
        { name: "Unity XR Tools", level: "Working", note: "XR Plugin Management, OpenXR, Mock HMD" },
        { name: "XR Interaction Toolkit", level: "Working", note: "Direct & Ray interactors, grab points, sockets" },
        { name: "VR Controller Interactions", level: "Working", note: "Input actions, trigger mappings, custom gestures" },
        { name: "Animation Controllers", level: "Working", note: "State machines, blend trees, transition triggers" },
        { name: "Unreal Engine", level: "Working", note: "VR template setups, Blueprint visual scripting" },
        { name: "Blender (3D Modelling)", level: "Working", note: "Low-poly modelling, hand rigs, asset UV prep" },
        { name: "Game Development", level: "Familiar", note: "Physics colliders, audio triggers, UI canvases" }
      ]
    },
    {
      id: "programming",
      title: "Programming",
      icon: "terminal",
      skills: [
        { name: "Python", level: "Core", note: "Data analysis, API ingestion, scripting, automation" },
        { name: "Java", level: "Core", note: "OOP principles, collections, algorithm implementations" },
        { name: "HTML5", level: "Working", note: "Semantic markup, accessibility, responsive layouts" },
        { name: "CSS3", level: "Working", note: "Flexbox, Grid, custom properties, animations" },
        { name: "JavaScript (ES6+)", level: "Working", note: "DOM manipulation, asynchronous fetch, events" },
        { name: "Flutter", level: "Working", note: "Cross-platform mobile widgets & state management" },
        { name: "React", level: "Familiar", note: "Component-based architecture, hooks, state management" }
      ]
    },
    {
      id: "databases",
      title: "Databases",
      icon: "database",
      skills: [
        { name: "SQL", level: "Core", note: "Complex queries, joins, aggregates, schema design" },
        { name: "PostgreSQL", level: "Working", note: "Supabase cloud setups, relational integrity" },
        { name: "MySQL", level: "Familiar", note: "Table relationships, indexing, CRUD operations" },
        { name: "SQLite", level: "Familiar", note: "Local embedded databases for lightweight apps" }
      ]
    },
    {
      id: "analytics",
      title: "Data Analysis & Visualization",
      icon: "bar-chart-2",
      skills: [
        { name: "Power BI", level: "Core", note: "Interactive reports, DAX basics, dashboards" },
        { name: "Tableau", level: "Core", note: "Visual discovery, multi-dimensional charts" },
        { name: "Excel", level: "Core", note: "Pivot tables, VLOOKUP, data sanitization" },
        { name: "Data Storytelling", level: "Working", note: "Translating insights into actionable narratives" },
        { name: "Data Cleaning & Transformation", level: "Core", note: "ETL processes, data normalization, handling missing values" },
        { name: "Data Visualization", level: "Familiar", note: "Creating charts, graphs, and dashboards to communicate insights effectively" }
      ]
    },
    {
      id: "webmobile",
      title: "Web & Mobile",
      icon: "smartphone",
      skills: [
        { name: "HTML5", level: "Working", note: "Semantic structure, accessibility landmarks" },
        { name: "CSS3", level: "Working", note: "Flexbox, Grid, custom properties, animations" },
        { name: "JavaScript (ES6+)", level: "Working", note: "DOM manipulation, asynchronous fetch, events" },
        { name: "Flutter", level: "Working", note: "Cross-platform mobile widgets & state management" }
      ]
    },
    {
      id: "softskills",
      title: "Professional & Soft Skills",
      icon: "users",
      skills: [
        { name: "Teamwork & Collaboration", level: "Core", note: "Cross-functional design and dev collaboration" },
        { name: "Hackathon Problem Solving", level: "Core", note: "Fast ideation under strict time constraints" },
        { name: "Rapid Prototyping", level: "Core", note: "Translating concepts into proof-of-concept demos" },
        { name: "Technical Communication", level: "Working", note: "Documentation, presentation, design handoffs" }
      ]
    }
  ],

  // Constellation Nodes for interactive Canvas graph
  constellationNodes: [
    { id: "figma", name: "Figma", category: "uiux", level: "Core", x: 0.25, y: 0.3 },
    { id: "vr_ui", name: "VR UI Design", category: "uiux", level: "Working", x: 0.38, y: 0.24 },
    { id: "prototyping", name: "Prototyping", category: "uiux", level: "Core", x: 0.18, y: 0.44 },
    { id: "hci", name: "HCI", category: "uiux", level: "Working", x: 0.30, y: 0.46 },
    { id: "unity", name: "Unity (VR/AR)", category: "arvr", level: "Core", x: 0.52, y: 0.32 },
    { id: "xri", name: "XR Interaction", category: "arvr", level: "Working", x: 0.65, y: 0.22 },
    { id: "blender", name: "Blender 3D", category: "arvr", level: "Working", x: 0.48, y: 0.18 },
    { id: "unreal", name: "Unreal Engine", category: "arvr", level: "Working", x: 0.68, y: 0.38 },
    { id: "anim", name: "Anim Controllers", category: "arvr", level: "Working", x: 0.60, y: 0.48 },
    { id: "python", name: "Python", category: "programming", level: "Core", x: 0.44, y: 0.68 },
    { id: "java", name: "Java", category: "programming", level: "Core", x: 0.32, y: 0.72 },
    { id: "sql", name: "SQL", category: "databases", level: "Core", x: 0.56, y: 0.74 },
    { id: "postgres", name: "PostgreSQL", category: "databases", level: "Working", x: 0.68, y: 0.70 },
    { id: "powerbi", name: "Power BI", category: "analytics", level: "Working", x: 0.48, y: 0.85 },
    { id: "tableau", name: "Tableau", category: "analytics", level: "Working", x: 0.62, y: 0.86 },
    { id: "flutter", name: "Flutter", category: "webmobile", level: "Working", x: 0.22, y: 0.65 },
    { id: "js", name: "JavaScript", category: "webmobile", level: "Working", x: 0.34, y: 0.58 }
  ],
  constellationLinks: [
    ["figma", "vr_ui"],
    ["figma", "prototyping"],
    ["figma", "hci"],
    ["vr_ui", "unity"],
    ["unity", "xri"],
    ["unity", "blender"],
    ["unity", "anim"],
    ["unity", "unreal"],
    ["unity", "python"],
    ["python", "sql"],
    ["python", "java"],
    ["sql", "postgres"],
    ["sql", "powerbi"],
    ["powerbi", "tableau"],
    ["prototyping", "flutter"],
    ["flutter", "js"],
    ["js", "python"]
  ],

  // 6 Verified Projects
  // Paste your actual links into `github`, `demoVideo`, or `figma` below.
  projects: [
    {
      id: "lifesaver",
      slug: "lifesaver",
      title: "LifeSaver",
      subtitle: "A VR-Based BLS Training System",
      category: "arvr",
      categoryLabel: "AR/VR Simulation",
      featured: true,
      technologies: ["Unity (VR)", "Blender", "C#", "XR Interaction Toolkit"],
      gist: "Interactive Basic Life Support (BLS) training simulator in virtual reality. Recreates real-time medical emergencies, guiding users through CPR protocols, chest compression rhythms, and rescue steps with immersive 3D models and multi-sensory feedback.",
      resumeBullets: [
        "Developed an interactive BLS (Basic Life Support) training system simulating real-time emergency scenarios using VR.",
        "Implemented CPR guidance, chest compressions and rescue procedures with immersive 3D models and animations.",
        "Integrated audio-visual feedback to enhance hands-on learning and effective emergency response."
      ],
      cover: "assets/images/lifesaver.svg",
      github: "https://github.com/Shamira2102/LifeSaver-A_VR-Based_BLS_Training_System/tree/main",
      demoVideo: "https://drive.google.com/file/d/1XHB2pQlPBfCDGCuYrTGbsFFGin9-HctB/view?usp=sharing",
      visibleActions: ["github", "demo"],
      caseStudy: {
        problem: "Traditional medical first-aid training often suffers from low retention due to static textbook learning and limited access to hands-on physical manikins. Beginners struggle to develop instinctive muscle memory and situational composure during genuine emergencies.",
        role: "VR Developer & 3D Asset Integrator. Led the VR environment development in Unity, 3D anatomical model preparation in Blender, and procedural interaction scripting.",
        tools: ["Unity (VR)", "Blender", "C#", "XR Interaction Toolkit", "Audacity"],
        process: "1. Mapped standard Basic Life Support (BLS) and CPR clinical guidelines into sequential interactive simulation stages.\n2. Modelled and rigged patient avatars and medical apparatus using Blender, optimizing polygonal counts for real-time VR performance.\n3. Implemented two-handed controller interactions via Unity's XR Interaction Toolkit to track compression positioning and cadence.\n4. Engineered reactive audio-visual cues and metronomic feedback to guide users into the correct chest compression depth and frequency.",
        outcome: "Created a reproducible, risk-free training environment that allows learners to practice emergency procedures repeatedly, building procedural confidence and situational awareness."
      }
    },
    {
      id: "cultural-chronicles",
      slug: "cultural-chronicles",
      title: "Cultural Chronicles",
      subtitle: "Adventure through India's Heritage",
      category: "arvr",
      categoryLabel: "Immersive VR Heritage",
      featured: true,
      technologies: ["Unreal Engine (VR)", "3D Artifacts", "Spatial Audio", "VR Interaction"],
      gist: "Immersive VR journey exploring India's historic monuments, architectural traditions, and classical mythology. Features timeline-based exploration, regional language narration, and close inspection of 3D historical artifacts.",
      resumeBullets: [
        "Developed an immersive VR experience showcasing India's heritage, traditions, and mythology.",
        "Integrated timeline-based exploration, regional languages, and 3D artifacts for realism.",
        "Enhanced accessibility through inclusive virtual learning and cultural engagement."
      ],
      cover: "assets/images/cultural-chronicles.svg",
      github: "https://drive.google.com/drive/folders/1Ua_u4x4zVEwcYezAOE5kjdw1m0TqAJWl?usp=sharing",
      demoVideo: "https://drive.google.com/drive/folders/1Ua_u4x4zVEwcYezAOE5kjdw1m0TqAJWl?usp=sharing",
      visibleActions: ["github", "demo"],
      caseStudy: {
        problem: "Traditional heritage preservation in museums and textbooks rarely conveys the immense scale, tactile intricacy, and living context of historic architecture to remote audiences and students.",
        role: "VR Experience Designer & Unreal Engine Developer. Designed the spatial level flow, lighting atmosphere, and interactive artifact inspection mechanics.",
        tools: ["Unreal Engine (VR)", "3D Reconstruction", "Blender", "Spatial Audio SDK"],
        process: "1. Curated archaeological references and architectural floorplans of historic Indian landmarks.\n2. Reconstructed architectural monuments and sacred artifacts in 3D, creating optimized LODs and realistic physically-based materials.\n3. Architected a temporal navigation timeline allowing users to experience sites across distinct historical eras.\n4. Integrated multi-lingual narrative voiceovers and spatial ambient soundscapes for authentic cultural immersion.",
        outcome: "Delivered an evocative educational experience bridging historical preservation and virtual tourism, making tangible heritage accessible anywhere."
      }
    },
    {
      id: "chemsafe",
      slug: "chemsafe",
      title: "ChemSafe",
      subtitle: "Immersive VR Disaster Management Simulator",
      category: "arvr",
      categoryLabel: "VR Safety Simulation",
      featured: true,
      technologies: ["Unity (VR)", "C#", "3D Environment Design", "Crisis Decision Logic"],
      gist: "Virtual reality disaster response simulator replicating chemical spill emergencies. Equips industrial trainees and first responders to practice containment, hazard evacuation, and split-second decision-making in high-risk environments safely.",
      resumeBullets: [
        "Developed a VR-based disaster management simulation to visualize emergency scenarios.",
        "Enabled real-time rescue training and decision-making practice through interactive 3D environments.",
        "Focused on improving crisis preparedness, situational awareness, and user engagement."
      ],
      cover: "assets/images/chemsafe.svg",
      visibleActions: ["caseStudy"],
      caseStudy: {
        problem: "Industrial chemical accidents cannot be physically rehearsed due to severe toxicity, expensive materials, and physical hazards. Standard safety lectures fail to evoke the high-stress sensory conditions of real crises.",
        role: "Simulation Logic Developer & Environment Designer. Engineered crisis scenario branching, particle hazard simulations, and emergency checklist UI.",
        tools: ["Unity (VR)", "C#", "Particle Systems", "XR Interaction Toolkit"],
        process: "1. Researched chemical laboratory safety containment protocols and Hazmat response stages.\n2. Built interactive 3D laboratory environments with dynamic smoke, toxic spill particle effects, and functional safety gear (extinguishers, spill kits, eyewash stations).\n3. Programmed time-critical state machines requiring users to prioritize safety shutoffs, ventilate spaces, and follow emergency evacuation routes.\n4. Provided end-of-drill performance reports highlighting containment response time and protocol adherence.",
        outcome: "Delivered an impactful training tool that cultivates situational crisis preparedness and hazardous material awareness without real-world danger."
      }
    },
    {
      id: "blend-brew",
      slug: "blend-brew",
      title: "Blend & Brew",
      subtitle: "A Cafe Based Application",
      category: "uiux",
      categoryLabel: "Product & UI/UX Design",
      featured: true,
      technologies: ["Figma", "Design Systems", "User Research", "Prototyping"],
      gist: "Modern cafe ordering mobile application crafted with intuitive UI, seamless login, personalized drink customization, delivery/pickup flows, and real-time order tracking. Rooted in cognitive UX design principles.",
      resumeBullets: [
        "Developed a user-centric cafe app with intuitive UI, seamless login, and personalized experience.",
        "Optimized ordering flow with delivery/pickup options and real-time tracking.",
        "Applied UX principles for consistency, readability, and improved usability."
      ],
      cover: "assets/images/blend-brew.svg",
      github: "https://github.com/Shamira2102/Blend_and_Brew",    // paste GitHub repo URL here
      demoVideo: "https://drive.google.com/file/d/1kbBXHOHXBIxxAO0e0mL9xQxxXroOhxGa/view?usp=sharing", // paste YouTube / Google Drive / .mp4 URL here
      figma: "https://www.figma.com/proto/HhEQjWblSUQsvlwiM7qf0o/Blend---Brew-Cafe?node-id=4-7&p=f&t=AgU22Qu5fggpr4K1-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=4%3A7",     // paste Figma prototype URL here
      visibleActions: ["github", "demo", "figma", "caseStudy"],
      caseStudy: {
        problem: "Busy cafe customers face long counter queues and frustrating digital ordering interfaces with cluttered beverage customization options and unclear preparation progress.",
        role: "Lead UI/UX Designer. Handled end-to-end design: user discovery, wireframing, typography and color palettes, interactive Figma components, and usability validation.",
        tools: ["Figma", "FigJam", "Design Token Library", "Prototyping"],
        process: "1. Conducted user interviews and competitive audits to uncover common ordering bottlenecks during morning rush hours.\n2. Designed modular atomic UI components—cards, pills, quantity counters, and modal sheets—with strong visual hierarchy and high contrast.\n3. Streamlined beverage customization (dairy alternatives, roast levels, ice & sweetness sliders) into an effortless one-thumb flow.\n4. Prototyped real-time order status states (Brewing, Quality Check, Ready for Pickup, On Delivery) with interactive animated transitions.",
        outcome: "Produced a polished, human-centered mobile application design ready for front-end engineering handoff, optimizing ordering speed and reducing user cognitive fatigue."
      }
    },
    {
      id: "everloom",
      slug: "everloom",
      title: "Everloom",
      subtitle: "Personal Memory Vault Application using UI/UX Design",
      category: "uiux",
      categoryLabel: "UI/UX & Experience Design",
      featured: true,
      technologies: ["Figma", "UX Research", "Wireframing", "Interaction Design"],
      gist: "Digital legacy platform designed for preserving cherished family memories, audio journals, and personal milestones for future access. Emphasizes end-to-end privacy, vault organization, and recipient-based access.",
      resumeBullets: [
        "Conceptualized a digital legacy platform for preserving personal memories and meaningful moments for future access.",
        "Designed memory curation, vault organization, and recipient-based experiences with a focus on intuitive navigation.",
        "Designed an end-to-end experience focused on privacy and long term digital memory management."
      ],
      cover: "assets/images/everloom.svg",
      github: "https://github.com/Shamira2102/Everloom-UIUX-Design",    // paste GitHub repo URL here
      demoVideo: "https://drive.google.com/file/d/1c8oTnUATbje2XDJIZD_JWG7RIoeTMRKi/view?usp=sharing", // paste YouTube / Google Drive / .mp4 URL here
      figma: "https://www.figma.com/proto/jVeGFb1nhYtHJYQykhk675/Everloom---Personal-Memory-Vault-Application--UI-UX-Design-?node-id=2-2&starting-point-node-id=2%3A2",     // paste Figma prototype URL here
      visibleActions: ["github", "demo", "figma", "caseStudy"],
      caseStudy: {
        problem: "Photos and sentimental memories are scattered across transient messaging apps and cloud drives with no intentional structure or private mechanism to pass them down thoughtfully to loved ones.",
        role: "Product Designer. Authored user journey flows, emotional design language, memory tagging schema, and high-fidelity prototypes in Figma.",
        tools: ["Figma", "User Journey Maps", "Information Architecture", "Prototyping"],
        process: "1. Explored emotional design principles to create a calm, dignified aesthetic utilizing soft warm tones and generous typographic spacing.\n2. Formulated a multi-tier 'Memory Vault' architecture categorizing media by life milestones, voice notes, and private letters.\n3. Designed an intuitive 'Time Capsule' release mechanism, allowing users to designate specific milestone dates or trusted recipients for future delivery.\n4. Validated usability with peer walkthroughs, refining navigation so non-technical elderly and young family members alike can navigate seamlessly.",
        outcome: "Created a deeply thoughtful digital heirloom concept that honors emotional storytelling while prioritizing privacy, security, and long-term digital memory stewardship."
      }
    },
    {
      id: "astroinsight",
      slug: "astroinsight",
      title: "AstroInsight",
      subtitle: "Near-Earth Asteroid Analytics Platform",
      category: "analytics",
      categoryLabel: "Data Engineering & Analytics",
      featured: true,
      technologies: ["Python", "NASA API", "Supabase PostgreSQL", "Data Visualization"],
      gist: "Near-Earth Object (NEO) telemetry analysis platform. Parses live NASA API data to study asteroid size, velocity, miss distance, and hazard classification via an interactive web dashboard with KPIs, dynamic filters, and visualizations.",
      resumeBullets: [
        "Analyzed NASA asteroid data to study size, velocity, miss distance, and hazard classification.",
        "Built an interactive web-based dashboard with KPIs, filters, and visualizations for asteroid analysis."
      ],
      cover: "assets/images/astroinsight.svg",
      github: "https://github.com/Shamira2102/AstroInsight",
      demoVideo: "https://drive.google.com/file/d/1ywUzt_B-RIOWdviqeGSD1RoyyOUwiFkA/view?usp=sharing",
      visibleActions: ["github", "demo", "caseStudy"],
      caseStudy: {
        problem: "Raw Near-Earth Object data provided by space agencies is dense and challenging for non-specialists to inspect, filter, or evaluate for potential orbital hazard threats in real-time.",
        role: "Data Pipeline & Dashboard Developer. Focused on NASA API data ingestion, PostgreSQL relational schema on Supabase, and analytical visual charts.",
        tools: ["Python", "NASA API", "Supabase PostgreSQL", "Pandas", "Matplotlib / Charting"],
        process: "1. Built Python ingestion scripts to query NASA's Near-Earth Object Web Service (NeoWs), extracting orbital telemetry, estimated dimensions, and velocity data.\n2. Designed a normalized PostgreSQL schema hosted on Supabase to store snapshot queries and historical tracking records.\n3. Calculated planetary miss distance distributions and segregated Potentially Hazardous Asteroids (PHAs).\n4. Engineered an interactive web dashboard with key performance indicators (KPIs), dynamic filters (date, size, velocity), and multi-metric visual comparisons.",
        outcome: "Successfully delivered a functional end-to-end data platform transforming complex astrophysics datasets into actionable, digestible visual intelligence."
      }
    }
  ],

  // Featured Work Experience (One-Month Internship at Fusion VR)
  experience: {
    role: "AR/VR Intern",
    company: "Fusion VR",
    companyLocation: "Chennai, Tamil Nadu, India",
    period: "2 June 2026 — 30 June 2026",
    durationBadge: "1 Month Intensive",
    focus: "Healthcare Applications in Digital Learning",
    companyLogo: "assets/images/fusion-vr-logo.svg",
    intro: "Completed a one-month internship at Fusion VR, Chennai, focused on Healthcare Applications in Digital Learning, developing immersive AR/VR learning experiences using Unity.",
    bullets: [
      "Designed user interfaces for VR applications.",
      "Created and integrated 3D hand models using Blender.",
      "Developed Animation Controllers and implemented interactive animations in Unity.",
      "Worked with Unity XR tools, the XR Interaction Toolkit, 3D asset integration and VR controller interactions.",
      "Explored how immersive technology applies to healthcare education, particularly interactive learning and emergency-care training."
    ],
    skillsGained: [
      "Unity",
      "XR Interaction Toolkit",
      "Blender",
      "3D Modelling",
      "VR UI Design",
      "Animation Controllers",
      "Interactive Animation",
      "VR Controller Interactions"
    ],
    highlights: [
      { title: "VR UI Design", description: "Spatial UI components tailored for virtual head-mounted displays" },
      { title: "Blender 3D Hand Models", description: "Rigged and prepared realistic hand meshes for virtual dexterity" },
      { title: "Animation Controllers", description: "Engineered state transitions and interactive feedback loops in Unity" },
      { title: "XR Interactions", description: "Integrated grab, touch, and raycast behaviors with VR controllers" }
    ],
    github: "https://github.com/Shamira2102/LifeSaver-A_VR-Based_BLS_Training_System/tree/main",    // Mirrors LifeSaver GitHub repository link
    demoVideo: "https://drive.google.com/file/d/1XHB2pQlPBfCDGCuYrTGbsFFGin9-HctB/view?usp=sharing" // Mirrors LifeSaver demo video link
  },

  // Verified Certifications (Each has credentialUrl for certificate verification)
  certifications: [
    {
      issuer: "Infosys",
      title: "Python Foundation Certificate",
      category: "Programming",
      code: "INFY-PY-FND",
      credentialUrl: "https://drive.google.com/file/d/1-5IZICKmNgTkoKeARC2xoGxe11vN2hSo/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "Infosys",
      title: "Java Programming",
      category: "Programming",
      code: "INFY-JAVA-PROG",
      credentialUrl: "https://drive.google.com/file/d/1b7mDVADzlWpJlbV0p88pA6VeliUjuFjb/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "NASSCOM",
      title: "Digital 101",
      category: "Foundational Tech",
      code: "NASSCOM-D101",
      credentialUrl: "https://drive.google.com/file/d/15gmGAdQITVXmuTUERXtSE7iejGsalcnd/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "NASSCOM",
      title: "Data Processing and Visualization",
      category: "Data Analytics",
      code: "NASSCOM-DPV",
      credentialUrl: "https://drive.google.com/file/d/1hKmU4z-O2HJk5P3g2XrsTl6RKJGP5T43/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "Unity Technologies",
      title: "AR Mobile Development",
      category: "Immersive Tech",
      code: "UNITY-AR-MOB",
      credentialUrl: "https://drive.google.com/file/d/1sNyZSu8mA01flGrc6wmMpQufdVBvATMG/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "Unity Technologies",
      title: "VR Development",
      category: "Immersive Tech",
      code: "UNITY-VR-DEV",
      credentialUrl: "https://drive.google.com/file/d/1OkwK1NAhK6ljWffK1PKlVYZCrKst5Tm2/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "Unity Technologies",
      title: "Game Developer Associate",
      category: "Immersive Tech",
      code: "UNITY-GDA-2026",
      credentialUrl: "https://drive.google.com/file/d/1gvkmny0vsKC3HWsg-CBoxrOEqNlPU5WR/view?usp=sharing" // paste certificate / verification link here
    },

    {
      issuer: "NPTEL",
      title: "Design Thinking - A Primer",
      category: "UI/UX & Design",
      code: "NPTEL-DT-2024",
      credentialUrl: "https://drive.google.com/file/d/1xyzfF9TNwLbUPufaf-Lwj5O6v1ri0vRQ/view?usp=sharing" // paste certificate / verification link here
    },
    {
      issuer: "NPTEL",
      title: "Design and Implementation of Human-Computer Interfaces (HCI)",
      category: "UI/UX & HCI",
      code: "NPTEL-HCI-2024",
      credentialUrl: "https://drive.google.com/file/d/1uTJ5vCX-t_5KvD8xcooRfEesjaFQ5fpG/view?usp=sharing" // paste certificate / verification link here
    }
  ],

  // Verified Achievements (Exact Attainments from Resumes)
  achievements: [
    {
      id: "sih",
      title: "Smart India Hackathon",
      levelNote: "College Level Shortlist",
      description: "Shortlisted for Smart India Hackathon 2024 & 2025 (College Level) for innovative technical problem-solving.",
      badges: ["2024", "2025", "College Level"],
      icon: "award"
    },
    {
      id: "game-dev",
      title: "Game Development Competition",
      levelNote: "2nd Place",
      description: "Secured 2nd place in Game Development Competition for interactive spatial mechanics and real-time execution.",
      badges: ["2nd Place", "Runner Up"],
      icon: "gamepad-2"
    },
    {
      id: "academic",
      title: "Academic Excellence",
      levelNote: "Rank Holder — Semester V and VI Examinations",
      description: "Secured Rank Holder position for Academic Excellence in Semester V and Semester VI Examinations (CGPA 8.69) in Computer Science and Design.",
      badges: ["Rank Holder", "Semester V", "Semester VI", "8.69 CGPA"],
      icon: "book-open"
    },
    {
      id: "appathon",
      title: "Flutter App Development Hackathon (Appathon)",
      levelNote: "2nd Place",
      description: "Secured 2nd place in Flutter App Development Hackathon for rapid prototyping and cross-platform UI implementation.",
      badges: ["2nd Place", "Appathon"],
      icon: "smartphone"
    }
  ],

  // Workflow / How I Work
  workflow: [
    {
      step: "01",
      title: "Research & Empathize",
      description: "Understand user pain points, define task parameters, audit existing systems, and uncover genuine human needs before opening any tool."
    },
    {
      step: "02",
      title: "Design & Architect",
      description: "Construct wireframes, information hierarchy, and interactive prototypes in Figma, or storyboard 3D spatial scenes and interaction loops."
    },
    {
      step: "03",
      title: "Build & Engineer",
      description: "Implement clean, modular code in Unity (C#) or Python/SQL, ensuring responsive layouts, optimized 3D assets, and reliable architecture."
    },
    {
      step: "04",
      title: "Validate & Iterate",
      description: "Evaluate usability, test interaction feedback, analyze user responses, and refine micro-details to ensure clarity, safety, and joy."
    }
  ],

  // Value Proposition / What I Can Do For You
  services: [
    {
      title: "UI/UX & Product Design",
      subtitle: "Figma to Functional Reality",
      description: "End-to-end digital product design: user research, journey mapping, scalable design systems, and developer-ready high-fidelity Figma prototypes.",
      icon: "layout"
    },
    {
      title: "Immersive AR/VR Simulations",
      subtitle: "Spatial Computing with Unity & Unreal",
      description: "Interactive virtual training, 3D asset rigging in Blender, XR controller interactions, and simulation environments for healthcare and education.",
      icon: "box"
    },
    {
      title: "Data Analytics & Dashboards",
      subtitle: "Python, SQL, Power BI & Tableau",
      description: "Extracting insights from complex databases, designing relational schemas, writing clean SQL queries, and presenting dynamic visual stories.",
      icon: "bar-chart-3"
    },
    {
      title: "Full-Stack & Mobile Development",
      subtitle: "Flutter, Java & Web Technologies",
      description: "Translating screen concepts into cross-platform mobile apps and accessible responsive web interfaces with clean, maintainable logic.",
      icon: "code-2"
    }
  ],

  // Testimonials Carousel:
  // Rendered ONLY if entries exist below. Keep empty until real recommendations are provided.
  testimonials: [],

  // Chatbot Built-in Knowledge Base
  chatbotKnowledge: {
    greetings: [
      "Hello! I am Shamira's portfolio assistant. Shamira is an Immersive Design Technologist bridging UI/UX design, AR/VR simulation, and data analytics. How can I help you explore her work today?",
      "Hi there! Welcome to Shamira Shaheen's portfolio. Ask me anything about her projects, skills across Figma, Unity, Python and SQL, or her internship at Fusion VR!"
    ],
    fallback: "I want to be completely accurate, so I answer only verified facts about Shamira's background and projects. For any questions not covered here, feel free to email her directly at shamirarahim05@gmail.com or leave a message using the form below!",
    intents: [
      {
        keywords: ["project", "work", "portfolio", "projects", "built", "apps", "system"],
        response: "Shamira has built 6 featured projects across three domains:\n• AR/VR: LifeSaver (VR BLS CPR training), ChemSafe (chemical disaster simulator), and Cultural Chronicles (VR Indian heritage exploration).\n• UI/UX: Blend & Brew (cafe ordering app) and Everloom (personal memory vault).\n• Data: AstroInsight (Near-Earth asteroid analytics with NASA API & PostgreSQL).\nWould you like me to scroll down to the Projects section?"
      },
      {
        keywords: ["skill", "skills", "tech", "technologies", "stack", "tools", "language", "languages", "python", "java", "figma", "unity", "toolkit"],
        response: "Shamira's technical toolkit includes:\n• Design: Figma, Prototyping, Wireframing, HCI, Design Thinking, VR UI Design\n• XR & 3D: Unity (C#), Unreal Engine, Blender 3D, XR Interaction Toolkit, Animation Controllers\n• Data & AI: Python, SQL, PostgreSQL, Power BI, Tableau, Excel\n• Mobile & Web: Flutter, HTML5/CSS3, JavaScript.\nAll her skills are categorized into Core, Working, and Familiar tiers without fabricated percentages!"
      },
      {
        keywords: ["internship", "experience", "fusion vr", "fusion", "work experience", "company"],
        response: "Shamira completed an intensive one-month internship at Fusion VR in Chennai (June 2026), focusing on Healthcare Applications in Digital Learning. She designed VR user interfaces, built 3D hand models in Blender, programmed Animation Controllers in Unity, and implemented interactive VR controller mechanics."
      },
      {
        keywords: ["education", "college", "degree", "cgpa", "school", "sona", "marks", "percentage"],
        response: "Shamira is pursuing a B.E. in Computer Science and Design at Sona College of Technology, Salem (2023–2027) with an outstanding CGPA of 8.67 (Rank Holder in Semester V). Previously, she completed Class XII (72%) and Class X (91.2% Distinction) at Sri Vidya Mandir Senior Secondary School, Salem."
      },
      {
        keywords: ["certification", "certifications", "certified", "nasscom", "infosys", "nptel", "unity cert"],
        response: "Shamira holds 8 verified industry certifications:\n• Infosys: Python Foundation & Java Programming\n• NASSCOM: Digital 101 & Data Processing & Visualization\n• Unity: AR Mobile Development & VR Development\n• NPTEL: Design Thinking (A Primer) & Design and Implementation of HCI."
      },
      {
        keywords: ["achievement", "achievements", "hackathon", "sih", "award", "awards", "competition"],
        response: "Key honors include:\n• Shortlisted 2x for Smart India Hackathon (SIH) 2024 & 2025 at the College Level\n• 2nd Place in Game Development Competition\n• 2nd Place in Flutter App Development Hackathon (Appathon)\n• Rank Holder for Academic Excellence in Semester V Examinations."
      },
      {
        keywords: ["contact", "hire", "email", "reach", "phone", "location", "message", "available"],
        response: "Shamira is open to opportunities as an Immersive Design Technologist, UI/UX Designer, AR/VR Developer, or SDE (2027 graduate). She is based in Salem, Tamil Nadu, India.\n• Email: shamirarahim05@gmail.com\n• Phone: +91 9500785279\n• LinkedIn: linkedin.com/in/shamirashaheen\n• GitHub: github.com/Shamira2102\nYou can also leave a message directly using the contact form!"
      },
      {
        keywords: ["resume", "cv", "download resume"],
        response: "The navbar Resume button downloads Shamira's SDE resume. You can also download role-tailored resumes (SDE, UI/UX, or AR/VR) directly from the Resume section or by switching Role Lenses in the hero!"
      }
    ]
  }
};

// Export to window object for vanilla JavaScript access across modules
if (typeof window !== "undefined") {
  window.portfolioData = portfolioData;
}
