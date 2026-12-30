import { Link } from "../typings";

// Personal text and links. Projects live in content/projects.ts.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const person = {
  name: "Adarsh Agarwala",
  headline: "Backend engineer and competitive programmer",
  intro:
    "at IIIT Pune. I build AI-agent gateways and real-time systems in Java, Go and Python, and I like the failure side of the work: failover, rate limits and race conditions.",
  typed: ["I like to code.", "I figure things out.", "And I'm addicted to ☕️"],
  photo: `${BASE}/images/profile.jpg`,
  email: "agarwalaadarsh.work@gmail.com",
  phone: "+91 6296399690",
  address: "Pune, India",
  resume: `${BASE}/adarsh-agarwala-resume.pdf`,
};

export const socials: Link[] = [
  { label: "GitHub", url: "https://github.com/agarwaladarshcoding-maker" },
  { label: "LinkedIn", url: "https://linkedin.com/in/adarsh-agarwala" },
  { label: "Codeforces", url: "https://codeforces.com/profile/AdarshAg" },
];

// The results table under the hero.
export const verdicts = [
  { work: "Slate", what: "Open-source draw-and-ask screen assistant", result: "Mac app and Android pen", href: "/projects/slate" },
  { work: "Lockout", what: "Real-time 1v1 Codeforces matches", result: "Live on the web", href: "/projects/lockout" },
  { work: "ZeroScaler", what: "Zero-trust gateway for AI-agent tool calls", result: "0 / 414 attacks got through", href: "/projects/zeroscaler" },
  { work: "Adaskive", what: "Open-source macOS voice agent (in dev)", result: "305 ms median decision", href: "/projects/adaskive" },
  { work: "Code Auditor", what: "Techfest, IIT Bombay × Kodin", result: "3rd place", href: "/#achievements" },
  { work: "Codeforces", what: "AdarshAg, C++", result: "460+ solved", href: "/#achievements" },
];

export const achievements = [
  { title: "3rd place, Code Auditor grand finale", detail: "Techfest IIT Bombay × Kodin, December 2026" },
  { title: "Top 8, IIT Bombay × Zscaler hackathon", detail: "ZeroScaler" },
  { title: "National finalist, Smart India Hackathon", detail: "Simulation and telemetry for a Coal India mine-subsidence problem" },
  { title: "1st place, first-year programming contest", detail: "IIIT Pune" },
  { title: "Codeforces rating 1113", detail: "AdarshAg, 460+ problems solved" },
  { title: "Team lead, India Innovates Challenge", detail: "Real-time collaboration backend, 48-hour sprint" },
];

export const certificate = {
  src: `${BASE}/images/code-auditor-certificate.jpg`,
  alt: "Certificate awarding Adarsh Agarwala 3rd position in Code Auditor, Techfest IIT Bombay",
};

export const aboutIntro = [
  "I like measuring exactly where things break. A demo that works once tells you very little, so I would rather build the version that knows what to do when the model is slow, the network drops or someone is attacking it, and then publish the number it missed as well as the one it hit.",
  "Competitive programming is where I practise thinking under a clock. Hackathons are where I practise shipping under one.",
];

export const about: [string, string][] = [
  ["Studying", "B.Tech in Computer Science and Design Engineering, IIIT Pune, class of 2029. CGPA 9.38/10."],
  ["Looking for", "Backend and AI infrastructure internships."],
  ["Community", "Coding and Technical Club, IIIT Pune."],
  ["Languages", "Java, Go, Python, C++, TypeScript, SQL"],
  ["Core stack", "PostgreSQL, Redis, Elasticsearch, NGINX, React, Kubernetes, Google Cloud"],
  ["APIs and backend", "API gateways, REST APIs, gRPC, WebSockets, MCP, JWT, FastAPI, Node.js"],
  ["Tools", "Docker, GitHub Actions, Linux"],
];

// The /now page. Change `updated` whenever you edit it.
export const now = {
  updated: "30 December 2026",
  items: [
    {
      title: "Going deep on agentic AI",
      text: "How agents plan, hand work to each other, and get tricked. ZeroScaler taught me how easily an agent can be steered, and Agent Pool showed me what a team of them can do. I'm studying the space between the two.",
      link: { label: "See Agent Pool", href: "/projects/agent-pool" },
    },
    {
      title: "Putting competitive programming first",
      text: "Practising in C++ for Codeforces and ICPC-style contests. 460+ problems solved on Codeforces so far, as AdarshAg.",
      link: { label: "Codeforces profile", href: "https://codeforces.com/profile/AdarshAg" },
    },
    {
      title: "Researching a new project",
      text: "It's at the research stage, so there is nothing to show yet. It gets a page here when it works.",
    },
    {
      title: "Taking part in hackathons",
      text: "December was Techfest at IIT Bombay: 3rd place in Code Auditor, and top 8 in the Zscaler challenge with ZeroScaler. I'm looking for the next one.",
      link: { label: "See achievements", href: "/#achievements" },
    },
    {
      title: "Looking for an internship",
      text: "Backend or AI infrastructure. If your systems have to keep working when something fails, I'd like to talk.",
      link: { label: "Get in touch", href: "/#contact" },
    },
  ],
};
