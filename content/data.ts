import {
  Experience,
  PageInfo,
  Project,
  SkillGroup,
  Social,
  Technology,
} from "../typings";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const resumeUrl = "https://know-about-adarsh.vercel.app/adarsh-agarwala-resume.pdf";

// Tech icons come from the devicon CDN; unknown names get an initials badge.
const DEVICON: Record<string, string> = {
  python: "python/python-original",
  pytorch: "pytorch/pytorch-original",
  "c++": "cplusplus/cplusplus-original",
  typescript: "typescript/typescript-original",
  react: "react/react-original",
  "node-js": "nodejs/nodejs-original",
  mongodb: "mongodb/mongodb-original",
  express: "express/express-original",
  electron: "electron/electron-original",
  fastapi: "fastapi/fastapi-original",
  sqlite: "sqlite/sqlite-original",
  redis: "redis/redis-original",
  pandas: "pandas/pandas-original",
  "scikit-learn": "scikitlearn/scikitlearn-original",
  go: "go/go-original-wordmark",
  javascript: "javascript/javascript-original",
  "next-js": "nextjs/nextjs-original",
  redux: "redux/redux-original",
  html5: "html5/html5-original",
  css3: "css3/css3-original",
  "tailwind-css": "tailwindcss/tailwindcss-original",
  postgresql: "postgresql/postgresql-original",
  supabase: "supabase/supabase-original",
  mysql: "mysql/mysql-original",
  numpy: "numpy/numpy-original",
  matplotlib: "matplotlib/matplotlib-original",
  git: "git/git-original",
  github: "github/github-original",
  docker: "docker/docker-original",
  linux: "linux/linux-original",
  pytest: "pytest/pytest-original",
  postman: "postman/postman-original",
};
const icon = (title: string) => {
  const key = title.toLowerCase().replace(/[^a-z0-9+]+/g, "-");
  const path = DEVICON[key];
  return path
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}.svg`
    : badge(title);
};

// Fallback for technologies with no devicon logo: an initials badge.
const badge = (title: string) => {
  const letters = title.replace(/[^A-Za-z0-9+]/g, "").slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#2C6975"/><text x="40" y="50" font-family="Helvetica,Arial,sans-serif" font-size="30" font-weight="700" fill="#F8F8F8" text-anchor="middle">${letters}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const pageInfo: PageInfo = {
  name: "Adarsh Agarwala",
  role: "Full Stack AI/ML Engineer",
  heroImage: `${BASE}/images/hero.jpg`,
  profilePic: `${BASE}/images/profile.jpg`,
  backgroundInformation: [
    "I'm a Computer Science and Design Engineering student at IIIT Pune (CGPA 9.38/10, class of 2029). I build AI agent systems and backends, and I like measuring exactly where they fail.",
    "Lately that has meant a zero-trust broker that cut successful attacks on a live AI agent from 85/414 to 0/414, an engine that lets one coding agent hand work to others, and a phone helpline that tells people which government schemes they can claim. I work mostly in Python, C++, Go and TypeScript.",
    "Off the clock I solve Codeforces problems, write a daily series on C++ internals, HFT and quantitative finance, and run on coffee.",
  ],
  highlights: [
    "Smart India Hackathon national finalist",
    "Code Auditor Round 3 finalist, IIT Bombay Techfest",
    "1st place, first-year CP contest, IIIT Pune",
  ],
  phoneNumber: "+91 6296399690",
  email: "agarwalaadarsh.work@gmail.com",
  address: "Pune, India",
};

// Hero typewriter lines (the name line is generated from pageInfo.name).
export const heroWords: string[] = [
  `Hi, the name's ${pageInfo.name}`,
  "I figure things out",
  "I_like_to_code.py",
  "And I'm addicted to ☕️",
];

export const socials: Social[] = [
  { _id: "github", title: "GitHub", url: "https://github.com/agarwaladarshcoding-maker" },
  { _id: "linkedin", title: "LinkedIn", url: "https://linkedin.com/in/adarsh-agarwala" },
];

const tech = (title: string): Technology => ({
  _id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  title,
  image: icon(title),
});

export const skillGroups: SkillGroup[] = [
  { title: "AI Agents & Evaluation", skills: ["MCP", "Tool use", "Multi-agent orchestration", "Prompt-injection testing", "LLM output validation", "Held-out evaluation", "Human-in-the-loop", "Ollama", "Groq", "Sarvam AI"].map(tech) },
  { title: "Languages", skills: ["Python", "C++", "Go", "TypeScript", "JavaScript", "SQL"].map(tech) },
  { title: "Backend", skills: ["FastAPI", "Node.js", "Express", "REST APIs", "WebSockets", "Server-Sent Events", "Twilio"].map(tech) },
  { title: "Frontend", skills: ["React", "Next.js", "Redux", "HTML5", "CSS3", "Tailwind CSS", "Accessibility"].map(tech) },
  { title: "Data & ML", skills: ["PostgreSQL", "Redis", "Supabase", "MySQL", "MongoDB", "SQLite", "PyTorch", "scikit-learn", "Pandas", "NumPy", "Matplotlib"].map(tech) },
  { title: "Tools", skills: ["Git", "GitHub", "Docker", "Linux", "Pytest", "Postman"].map(tech) },
];

export const experiences: Experience[] = [
  {
    _id: "coding-club",
    jobTitle: "Member & Writer",
    company: "Coding & Technical Club, IIIT Pune",
    dateStarted: "2025-08-01",
    isCurrentlyWorkingHere: true,
    technologies: [tech("C++"), tech("Codeforces")],
    points: [
      "Compete in programming contests; active on Codeforces as AdarshAg (graphs, DP, data structures in C++).",
      "Write the daily 'Day X of Infinity' series on C++ internals, HFT and quantitative finance.",
    ],
  },
  {
    _id: "india-innovates",
    jobTitle: "Team Lead (Team SHA256)",
    company: "India Innovates Challenge",
    dateStarted: "2025-01-01",
    dateEnded: "2025-01-03",
    isCurrentlyWorkingHere: false,
    technologies: [tech("Node.js"), tech("WebSockets")],
    points: [
      "Led backend architecture for a real-time collaborative workspace platform in a 48-hour sprint.",
    ],
  },
  {
    _id: "sih",
    jobTitle: "Developer & Mentor",
    company: "Smart India Hackathon",
    dateStarted: "2025-01-01",
    dateEnded: "2025-01-31",
    isCurrentlyWorkingHere: false,
    technologies: [tech("MongoDB"), tech("Express"), tech("React"), tech("Node.js")],
    points: [
      "Built a civic infrastructure reporting platform (MERN) with role-based access and geolocation-based routing under national-level constraints.",
    ],
  },
];

export const projects: Project[] = [
  {
    _id: "zeroscaler",
    title: "ZeroTrust MCP Security Broker",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/zeroscaler",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/zeroscaler",
    image: `${BASE}/images/projects/zeroscaler.jpg`,
    summary:
      "An inline proxy that checks every AI agent tool call and returns allow, monitor, step-up or block, with a hash-chained audit log. In live Gemma 4 tests, successful attacks fell from 85/414 to 0/414; a worst-case replay agent still got 66 of 1,500 unseen attacks (4.4%) through. Three-person team, IIT Bombay x Zscaler challenge.",
    points: ["Six layers: identity, policy, information flow, detection, decision and audit", "I led architecture and planning; sandbox of 5 agents and 26 tools", "22-37 ms median overhead per call, 781 tests in CI"],
    technologies: [tech("Python")],
  },
  {
    _id: "agent-pool",
    title: "Agent Pool",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/agent-pool",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/agent-pool",
    image: `${BASE}/images/projects/agent-pool.svg`,
    summary:
      "A VS Code extension where an orchestrator agent delegates tasks to worker coding CLIs, picks a model for each, health-checks them and shows a live map of which agent started which.",
    points: ["Drives Claude Code, OpenCode, Antigravity, Cline and Muse as one hierarchy", "Benches models that hit a quota or outage until a re-test passes", "Live agent map, a terminal per agent and 102 passing tests"],
    technologies: [tech("TypeScript"), tech("React")],
  },
  {
    _id: "lockout-web",
    title: "Lockout (Web)",
    linkToBuild: "https://lockout-website-agarwaladarshcoding-8739s-projects.vercel.app/",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Lockout-website",
    image: `${BASE}/images/projects/lockout-web.jpg`,
    summary:
      "Real-time 1v1 Codeforces matches in the browser. The earliest accepted submission claims a problem, and level scores go to a tie-breaker.",
    points: ["One goroutine-owned room per match runs the timer, scores and reconnects", "Skips anything either player attempted, including Div. 1/Div. 2 twins", "bcrypt passwords and Redis-backed sessions"],
    technologies: [tech("Go"), tech("Next.js"), tech("PostgreSQL"), tech("Redis")],
  },
  {
    _id: "haqdaar",
    title: "Haqdaar",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/haqdaar-v3",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/haqdaar-v3",
    image: `${BASE}/images/projects/haqdaar.jpg`,
    summary:
      "A phone helpline that tells people which Indian government schemes they may be entitled to, in their own language or by keypad. No app or internet needed, and scheme content is read from a database so the model never invents a benefit.",
    points: ["51 schemes by voice in five languages, 17 also by keypad", "Five deterministic gates block wrong numbers and false promises", "3,600+ tests"],
    technologies: [tech("Python"), tech("FastAPI"), tech("Twilio"), tech("Supabase")],
  },
  {
    _id: "lockout",
    title: "Lockout Bot",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/lockout-bot",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/lockout-bot",
    image: `${BASE}/images/projects/lockout.svg`,
    summary:
      "A Discord bot that runs 1v1 Codeforces Lockout matches for a college knockout tournament, with competition and practice rooms and admin commands.",
    points: ["Five problems per match, first accepted solution locks each one", "Handle ownership proved by submitting a compile error", "SQLite state survives restarts"],
    technologies: [tech("Python"), tech("Discord.py"), tech("SQLite")],
  },
  {
    _id: "medical-rag",
    title: "Evidence-Aware Medical RAG",
    linkToBuild: "https://medical-rag-demo.vercel.app/",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Advanced-Medical-Based-RAG-System",
    image: `${BASE}/images/projects/medical-rag.jpg`,
    summary:
      "Medical question answering that splits its own answer into claims and checks each one against the retrieved passages.",
    points: ["BM25 + dense retrieval, rank fusion and reranking", "An NLI model grades every claim and gives a trust score", "Educational project, not medical advice; 96 tests"],
    technologies: [tech("Python"), tech("PyTorch"), tech("ChromaDB"), tech("BM25")],
  },
  {
    _id: "agentwatch",
    title: "AgentWatcher",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/AgentWatcher",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/AgentWatcher",
    image: `${BASE}/images/projects/agentwatch.svg`,
    summary:
      "A desktop app that mirrors a CLI coding agent's terminal byte-for-byte, then adds state annotations and permission controls on top without changing how the agent runs.",
    points: ["Supervises several coding agents from one window", "Every Allow/Deny is stored with its session in SQLite", "State annotations and a file-aware event feed"],
    technologies: [tech("Electron"), tech("TypeScript")],
  },
  {
    _id: "amber-copilot",
    title: "Amber Student Copilot",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/Amber-Student-Chatbot",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Amber-Student-Chatbot",
    image: `${BASE}/images/projects/amber-copilot.svg`,
    summary:
      "A student-housing assistant, in progress, designed to answer only from confirmed API endpoints and a small policy knowledge base.",
    points: ["Done: API client with SQLite cache, normalisation, policy KB, Groq gateway", "Next: agent tools, memory, streaming chat and widget UI", "Demo project, not affiliated with amber"],
    technologies: [tech("Python"), tech("FastAPI"), tech("Redis")],
  },
  {
    _id: "agentic-knowledge",
    title: "Agentic Knowledge Chatbot",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/Agentic-Knowledge-Chatbot",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Agentic-Knowledge-Chatbot",
    image: `${BASE}/images/projects/agentic-knowledge.svg`,
    summary:
      "A local-first assistant meant to answer questions over your own files, Gmail and databases. Early stage.",
    points: ["Today: FastAPI chat endpoint on a local Ollama model, minimal React UI", "Planned: hybrid retrieval, reranking and voice", "Designed so data stays on your machine"],
    technologies: [tech("Python"), tech("ChromaDB")],
  },
  {
    _id: "ml-from-scratch",
    title: "ML From Scratch",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/ml-from-scratch",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/ml-from-scratch",
    image: `${BASE}/images/projects/ml-from-scratch.svg`,
    summary:
      "A learning repo implementing machine learning from first principles in NumPy, starting with linear regression.",
    points: ["Batch gradient descent on mean squared error", "Gradient checked numerically", "Result matches scikit-learn's closed-form OLS"],
    technologies: [tech("Python")],
  },
  {
    _id: "order-book",
    title: "HFT Order Matching Engine",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/High-Frequency-Order-Book",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/High-Frequency-Order-Book",
    image: `${BASE}/images/projects/order-book.svg`,
    summary:
      "A limit order book and matching engine in C++17 executing on price-time priority with partial and full fills. std::map price levels keep the book ordered and per-level vectors preserve arrival order.",
    points: ["Price-time priority with partial and full fills", "Separate book per symbol", "std::map gives O(log n) top of book, a stated trade-off"],
    technologies: [tech("C++")],
  },
  {
    _id: "pairs-trading",
    title: "Mean-Reverting Pairs Trading",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/Project-Section/tree/main/Quant-Finance-Project/Mean%20Reverting%20Pairs",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Project-Section/tree/main/Quant-Finance-Project/Mean%20Reverting%20Pairs",
    image: `${BASE}/images/projects/pairs-trading.svg`,
    summary:
      "Statistical arbitrage on real market data: rolling OLS for the hedge ratio and an Augmented Dickey-Fuller test deciding whether the spread is stationary enough to trade. The test is allowed to say no.",
    points: ["Rolling OLS estimates the hedge ratio", "ADF test checks the spread is stationary", "No trade when the test fails"],
    technologies: [tech("Python"), tech("Pandas"), tech("statsmodels")],
  },
  {
    _id: "monte-carlo",
    title: "Monte Carlo Barrier Pricer",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/Monte-Carlo-Project-Simulator",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Monte-Carlo-Project-Simulator",
    image: `${BASE}/images/projects/monte-carlo.svg`,
    summary:
      "A C++ Monte Carlo engine pricing down-and-out barrier call options under Geometric Brownian Motion.",
    points: ["252 steps per path so the barrier is monitored", "Early exit once a path breaches", "100,000 paths in about 1.74 s"],
    technologies: [tech("C++")],
  },
  {
    _id: "portfolio-optimiser",
    title: "Algorithmic Portfolio Manager",
    linkToBuild: "https://github.com/agarwaladarshcoding-maker/Algorithmic_Portfolio_Manager",
    sourceLink: "https://github.com/agarwaladarshcoding-maker/Algorithmic_Portfolio_Manager",
    image: `${BASE}/images/projects/portfolio-optimiser.jpg`,
    summary:
      "Modern Portfolio Theory optimiser over 20+ tickers: 5,000 Monte Carlo portfolios, the efficient frontier, max-Sharpe and min-volatility allocations and 95% Value at Risk.",
    points: ["Market data from yfinance for 20+ tickers", "5,000 simulated portfolios trace the efficient frontier", "Reports Sharpe ratio, min volatility and 95% VaR"],
    technologies: [tech("Python"), tech("Pandas")],
  },
];
