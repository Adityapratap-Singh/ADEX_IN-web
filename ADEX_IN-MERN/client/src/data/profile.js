export const profile = {
  name: "Adityapratap Singh",
  title: "Software engineer building multi‑agent AI systems and full‑stack products.",
  intro:
    "I'm an IT engineering student at Savitribai Phule Pune University (graduating 2028) with 2+ years of hands-on development across full-stack apps, local LLM systems, embedded hardware and automation. I'm looking for a technical internship where I can ship real work.",
  email: "adityaprataps406@gmail.com",
  github: "https://github.com/Adityapratap-Singh",
  linkedin: "https://www.linkedin.com/in/aadi-p-s/",
  x: "https://x.com/adityapratps406",
  resume: "/Adityapratap-Singh-Resume.pdf",
  quote: "Everyone told me to pick a lane. I didn't.",
  about: [
    "I started freelancing in 2022 and have since built web apps, dashboards and automation for clients, run a café whose daily operations double as a test bed for my own POS software, and led a 70-member student entrepreneurship cell.",
    "What keeps pulling me back is systems that have to keep working when parts fail: agent pipelines that repair their own output, point-of-sale software that works offline, devices that never need the cloud.",
    "I work across hardware and software on purpose. ESP32 and Arduino builds I have delivered to clients sit next to local-LLM agent systems and research papers on how multi-agent systems should be orchestrated and measured.",
  ],
  focus: ["Multi-agent AI", "Local LLMs", "Full-stack", "Embedded"],
};

// Stages of the AI Dev Pipeline, used by the hero run board.
export const agents = ["Architect", "UI/UX", "Database", "Frontend", "Backend", "Security", "DevOps", "Documentation"];
export const qaChecks = ["Install dependencies", "Run tests", "Build", "Start server", "HTTP health check"];

export const flagship = {
  title: "AI Dev Pipeline",
  status: "Main project",
  summary:
    "A multi-agent system that turns a software requirement into a working application. Specialised agents handle architecture, UI/UX, database, frontend, backend, security, DevOps and documentation, then an automated QA loop checks and repairs what they produced.",
  points: [
    "Runs local LLMs through Ollama, with model fallback and resource checks so the model fits the hardware. Only locally installed models are used: no cloud AI providers.",
    "QA and repair loop: installs dependencies, runs tests and the build, starts the server, hits it with HTTP health checks, and feeds failures back for correction.",
    "Production plumbing: job queue, crash recovery, duplicate detection, structured logging, API authentication and pipeline monitoring.",
  ],
  tags: ["Multi-agent LLMs", "Ollama", "Local models", "Automated QA", "Job queue"],
};

// kind: "dev" = in progress, "built" = delivered, "live" = running in the real world
export const projects = [
  {
    title: "ADEX_ISL",
    status: "Prototype in progress",
    kind: "dev",
    summary:
      "An offline Indian Sign Language communication device: camera, sign recognition, a local LLM and text-to-speech, with nothing sent to the cloud. I'm currently auditing and preparing the CISLR video dataset for model training.",
    more: [
      "Why offline: privacy for the person signing, and no network latency in a live conversation.",
      "Approach under evaluation: hand and pose landmarks (MediaPipe) so inference stays light enough for a small, Raspberry Pi class device.",
      "Limits today: isolated signs come first; continuous sentences are a later, harder problem.",
    ],
    tags: ["Computer vision", "CISLR dataset", "MediaPipe", "Ollama", "Text-to-speech", "Accessibility"],
  },
  {
    title: "AI communication platform",
    status: "Built",
    kind: "built",
    summary:
      "A platform that brings WhatsApp Business API, SMS, IVR and AI chatbots together behind one authenticated dashboard.",
    tags: ["React", "Node.js", "MongoDB", "WhatsApp Business API", "IVR"],
  },
  {
    title: "Hell Out Café POS",
    status: "Running in a live café",
    kind: "live",
    summary:
      "Point-of-sale software I develop against the real workflows of the café I run: QR ordering, a kitchen display system, inventory, offline synchronisation and operational analytics.",
    more: [
      "Rebuilt through several versions; the current one is MongoDB-backed.",
      "Three-role access control, server-side price validation, stock tracking, audit logging and rate limiting.",
    ],
    tags: ["QR ordering", "Kitchen display", "Offline sync", "Analytics", "MongoDB"],
  },
  {
    title: "Automatic parking gate",
    status: "Built and sold",
    kind: "built",
    summary:
      "An automatic car parking gate for a client, built on an Arduino Uno with an ultrasonic distance sensor and a servo-driven barrier.",
    more: [
      "Firmware is a state machine, so the gate never acts on a single noisy reading.",
      "A median filter smooths the distance sensor; settings live in EEPROM and can be changed over serial commands.",
      "Designed in a Wokwi simulation first, then verified on a physical scale model.",
    ],
    tags: ["Arduino", "HC-SR04", "Servo", "State machine", "EEPROM", "Wokwi"],
  },
  {
    title: "ESP32 home security and automation",
    status: "Built and sold",
    kind: "built",
    summary:
      "An ESP32-based home system with gas detection, automatic light control and temperature control, which can be monitored and controlled over the internet.",
    tags: ["ESP32", "IoT", "Gas sensing", "Automation", "C++"],
  },
  {
    title: "Bharat Crop Intelligence",
    status: "Rebuild in progress",
    kind: "dev",
    summary:
      "India-focused crop prediction. The first version compared Decision Tree, Random Forest, KNN, SVM and HistGradientBoosting on a dataset of 99,849 rows. It is now being rebuilt as a reproducible notebook.",
    more: [
      "The rebuild brings together 17 dataset categories, including crop area and production, soil, rainfall, temperature, satellite NDVI and mandi prices.",
      "Aim: every figure traceable to a registered source, with audits and model reports alongside the notebook.",
    ],
    tags: ["Python", "scikit-learn", "Jupyter", "Plotly", "Geospatial data"],
  },
];

export const research = [
  {
    title: "ARMO",
    status: "Paper in development",
    kind: "dev",
    text: "Adaptive Runtime Meta-Orchestration: a research framework for resilient multi-agent orchestration. Tasks are dependency graphs (NetworkX) with Pydantic schemas and local LLMs, with per-phase model routing across installed Ollama models. A failed QA step injects corrective tasks instead of aborting the run. Presented at college, co-authored with Pallavi Garje, and the basis of my B.E. seminar report.",
    tags: ["Python", "NetworkX", "Pydantic", "Ollama"],
  },
  {
    title: "MIRE",
    status: "Paper and code in progress",
    kind: "dev",
    text: "Multi-agent Intervention Regret Evaluation: a measurement method for when to intervene while a multi-agent system reconfigures itself. Deliberately an evaluation layer, not a new controller. The Python implementation has pluggable backends, isolated branches, bootstrap confidence intervals and a decision-tree taxonomy.",
    tags: ["Evaluation", "Python", "Statistics", "Multi-agent systems"],
  },
];

export const alsoBuilt = [
  {
    title: "HOMIE",
    text: "Local-first ESP32 smart-home controller. MQTT telemetry, a Python policy engine, a gas-hazard latch and a 10-second telemetry watchdog that cuts all circuits. Tested in Wokwi and on a breadboard.",
    tags: "ESP32, MQTT, Python, C++",
  },
  {
    title: "3D scrollytelling portfolio",
    text: "An experimental portfolio site with an anime-style 3D character, procedural animation and scroll-driven scenes, with a lightweight fallback mode for weaker devices.",
    tags: "Next.js, TypeScript, React Three Fiber, GSAP",
  },
  {
    title: "Personal video library",
    text: "Next.js app that scans about 58 GB of local lecture videos into a searchable curriculum and streams them with HTTP 206 range requests.",
    tags: "Next.js, TypeScript, Node.js",
  },
];

export const experience = [
  {
    when: "2026 to now",
    role: "Founder and project lead",
    org: "ADEX_IN",
    text: "Lead a multidisciplinary student team building accessibility products, starting with ADEX_ISL. I coordinate architecture, product planning, documentation and delivery.",
  },
  {
    when: "Now",
    role: "Chief technology officer",
    org: "ASG Data Analytics",
    text: "Own the technical direction. Wrote formal technical execution plans for two iDEX DISC 14 defence innovation challenges: a submarine virtual trainer and maritime security analytics.",
  },
  {
    when: "Dec 2025 to Jan 2026",
    role: "Software development intern",
    org: "Codec Technologies",
    text: "Built application features with React, Node.js, Express and MongoDB in an Agile team, including REST APIs and authentication.",
  },
  {
    when: "2023 to now",
    role: "Founder",
    org: "Hell Out Café",
    text: "Run the café and use its workflows to develop and test my POS software.",
  },
  {
    when: "Nov 2022 to now",
    role: "Freelance full-stack developer",
    org: "",
    text: "Delivered web applications, dashboards and automation for clients, integrating authentication, payment gateways, REST APIs, databases and third-party services.",
  },
  {
    when: "Leadership",
    role: "Founder, Entrepreneurship Cell",
    org: "Siddhant College of Engineering",
    text: "Led a 70-member student team and organised innovation and entrepreneurship initiatives.",
  },
];

export const education =
  "B.E. Information Technology, Siddhant College of Engineering, Pune (Savitribai Phule Pune University). Expected 2028.";

export const skills = [
  ["AI and ML", "LLMs, multi-agent systems, agent orchestration, prompt engineering, OpenAI API, Ollama, local LLM deployment, automated evaluation, scikit-learn"],
  ["Languages", "Python, JavaScript, SQL, C++"],
  ["Backend", "Node.js, Express.js, REST APIs, MongoDB, MySQL, authentication"],
  ["Frontend", "React.js, Next.js, Tailwind CSS"],
  ["Embedded", "ESP32, Arduino, sensors and actuators, MQTT, Wokwi"],
  ["Tools", "Docker, Linux, Git"],
];
