import { Link, Project, SmallProject } from "../typings";

// All text, links and image paths for the site live here.
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const GH = "https://github.com/agarwaladarshcoding-maker";

export const person = {
  name: "Adarsh Agarwala",
  headline: "Backend engineer and competitive programmer",
  intro:
    "at IIIT Pune. I build AI-agent gateways and real-time systems in Python and Go, and I like the failure side of the work: failover, rate limits and race conditions.",
  typed: ["I like to code.", "I figure things out.", "And I'm addicted to ☕️"],
  photo: `${BASE}/images/profile.jpg`,
  email: "agarwalaadarsh.work@gmail.com",
  phone: "+91 6296399690",
  address: "Pune, India",
  resume: `${BASE}/adarsh-agarwala-resume.pdf`,
};

export const socials: Link[] = [
  { label: "GitHub", url: GH },
  { label: "LinkedIn", url: "https://linkedin.com/in/adarsh-agarwala" },
  { label: "Codeforces", url: "https://codeforces.com/profile/AdarshAg" },
];

// The results table under the hero. `href` points at a section on this page.
export const verdicts = [
  { work: "ZeroScaler", what: "Zero-trust gateway for AI-agent tool calls", result: "0 / 414 attacks got through", href: "#zeroscaler" },
  { work: "Haqdaar", what: "Phone helpline for government schemes", result: "5 languages, 51 schemes", href: "#haqdaar" },
  { work: "Lockout", what: "Real-time 1v1 Codeforces matches", result: "Live on the web", href: "#lockout" },
  { work: "Code Auditor", what: "Techfest, IIT Bombay × Kodin", result: "3rd place", href: "#achievements" },
  { work: "Codeforces", what: "AdarshAg, C++", result: "460+ solved", href: "#achievements" },
];

export const projects: Project[] = [
  {
    id: "zeroscaler",
    title: "ZeroScaler",
    stack: "Python · MCP · Redis · Docker",
    note: "Team of 4",
    points: [
      "Sits between AI agents and their tools and decides to allow, monitor, step up or block every call.",
      "On a live Gemma 4 agent, successful attacks fell from 85/414 to 0/414, at 22–37 ms p50.",
      "I built the core layers: agent identity, least-privilege policy, information-flow control, injection guardrails and a hash-chained audit log.",
    ],
    links: [{ label: "GitHub", url: `${GH}/zeroscaler` }],
    visual: "gate",
    image: { src: `${BASE}/images/projects/zeroscaler-architecture.jpg`, alt: "ZeroScaler security broker architecture" },
  },
  {
    id: "haqdaar",
    title: "Haqdaar",
    stack: "Python · FastAPI · WebSockets · Twilio",
    points: [
      "Callers talk in 5 Indian languages or press keys, and hear the schemes they qualify for.",
      "Model routing with 2 s timeouts, backup failover and a daily spend cap.",
      "3,600+ test cases.",
    ],
    links: [{ label: "GitHub", url: `${GH}/haqdaar-v3` }],
    visual: "image",
    image: { src: `${BASE}/images/projects/haqdaar-flow.jpg`, alt: "Haqdaar phone call flow chart" },
  },
  {
    id: "lockout",
    title: "Lockout",
    stack: "Go · PostgreSQL · Redis · Kubernetes",
    points: [
      "One goroutine owns each match room, so claims are handled in order.",
      "Every solve is checked against the Codeforces API on the server.",
      "A companion Discord bot resumes live matches after restarts.",
    ],
    links: [
      { label: "Live site", url: "https://lockout-website-agarwaladarshcoding-8739s-projects.vercel.app" },
      { label: "GitHub", url: `${GH}/Lockout-website` },
      { label: "Discord bot", url: `${GH}/lockout-bot` },
    ],
    visual: "match",
  },
  {
    id: "agent-pool",
    title: "Agent Pool",
    stack: "TypeScript · React · Node.js",
    points: [
      "A VS Code extension that runs five coding-agent CLIs as one team.",
      "An orchestrator plans and delegates each task to a worker on a model picked to fit it.",
      "Health checks rest models that hit a quota or go down. 102 unit tests.",
    ],
    links: [{ label: "GitHub", url: `${GH}/agent-pool` }],
    visual: "pool",
  },
];

export const smallProjects: SmallProject[] = [
  { title: "Chronoverse", summary: "Added pause and resume to an open-source job scheduler, on my fork.", stack: "Go · gRPC · PostgreSQL", url: `${GH}/chronoverse` },
  { title: "AgentWatcher", summary: "Permission control and an audit log for CLI coding agents.", stack: "TypeScript · Electron", url: `${GH}/AgentWatcher` },
  { title: "Evidence-Aware Medical RAG", summary: "Checks each claim in an answer against retrieved sources.", stack: "Python · BM25 · ChromaDB", url: "https://medical-rag-demo.vercel.app/" },
  { title: "HFT Order Matching Engine", summary: "Limit order book with price-time priority.", stack: "C++17", url: `${GH}/High-Frequency-Order-Book` },
  { title: "Monte Carlo Barrier Pricer", summary: "Down-and-out barrier options under geometric Brownian motion.", stack: "Python · NumPy", url: `${GH}/Monte-Carlo-Project-Simulator` },
  { title: "ML From Scratch", summary: "Classical machine learning in NumPy, without scikit-learn.", stack: "Python", url: `${GH}/ml-from-scratch` },
  { title: "Amber Student Copilot", summary: "Housing assistant that answers only from confirmed API data.", stack: "FastAPI · React · Redis", url: `${GH}/Amber-Student-Chatbot` },
  { title: "Agentic Knowledge Chatbot", summary: "Local-first assistant over your own files.", stack: "Python · ChromaDB", url: `${GH}/Agentic-Knowledge-Chatbot` },
  { title: "Mean-Reverting Pairs Trading", summary: "Rolling hedge ratio with a stationarity test.", stack: "Python · statsmodels", url: `${GH}/Project-Section` },
  {
    title: "Algorithmic Portfolio Manager",
    summary: "Efficient frontier over 5,000 simulated portfolios.",
    stack: "Python · Pandas",
    url: `${GH}/Algorithmic_Portfolio_Manager`,
    image: { src: `${BASE}/images/projects/efficient-frontier.jpg`, alt: "Efficient frontier scatter plot" },
  },
];

export const achievements = [
  { title: "3rd place, Code Auditor grand finale", detail: "Techfest IIT Bombay × Kodin, December 2026" },
  { title: "Top 8, IIT Bombay × Zscaler hackathon", detail: "ZeroScaler" },
  { title: "National finalist, Smart India Hackathon", detail: "Simulation and telemetry for a Coal India mine-subsidence problem" },
  { title: "1st place, first-year programming contest", detail: "IIIT Pune" },
  { title: "Team lead, India Innovates Challenge", detail: "Real-time collaboration backend, 48-hour sprint" },
];

export const certificate = {
  src: `${BASE}/images/code-auditor-certificate.jpg`,
  alt: "Certificate awarding Adarsh Agarwala 3rd position in Code Auditor, Techfest IIT Bombay",
};

export const about: [string, string][] = [
  ["Studying", "B.Tech in Computer Science and Design Engineering, IIIT Pune, class of 2029. CGPA 9.38/10."],
  ["Looking for", "Backend and AI infrastructure internships."],
  ["Also", "Member of the Coding and Technical Club, IIIT Pune. Learning machine learning."],
  ["Languages", "Python, Go, TypeScript, C++, SQL"],
  ["Backend", "FastAPI, REST, gRPC, WebSockets, Node.js, MCP, JWT, rate limiting, circuit breakers"],
  ["Data", "PostgreSQL, Redis, SQLite"],
  ["Infrastructure", "Docker, Kubernetes, GitHub Actions, Linux, Vercel, Render"],
];
