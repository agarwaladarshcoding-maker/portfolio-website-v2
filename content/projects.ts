import { Project } from "../typings";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const GH = "https://github.com/agarwaladarshcoding-maker";

// Every number here comes from the project's own README or test run. Update both together.
export const projects: Project[] = [
  {
    slug: "slate",
    seo: {
      title: "Slate: draw on your Mac screen and ask out loud",
      description:
        "Slate is a Mac menu bar app: circle something on your screen, ask out loud, and see the answer drawn beside it. An Android phone works as the pen.",
    },
    title: "Slate",
    tagline: "Draw on your Mac screen, ask out loud, and see the answer drawn beside it.",
    stack: "Java · Go · Swift · MCP",
    note: "Open source",
    featured: true,
    points: [
      "Circle a line of code or a diagram, ask by voice, and Slate marks up your screen while it answers.",
      "A Go hub alone decides and saves. The Swift Mac app and the Java phone app stay thin.",
      "Coding agents draw and read on the same boards through MCP.",
    ],
    links: [
      { label: "Website", url: "https://drawslate.vercel.app" },
      { label: "Download", url: "https://drawslate.vercel.app/download" },
      { label: "GitHub", url: `${GH}/slate` },
    ],
    demo: "ink",
    facts: [
      { value: "22", label: "tools a coding agent gets over MCP" },
      { value: "3", label: "agents connect from Settings: Claude, agy, OpenCode" },
      { value: "260+", label: "Go tests in the hub" },
    ],
    sections: [
      {
        title: "The problem",
        text: "To ask an AI about something on your screen, you usually copy it into a chat and describe where to look. The answer comes back as text, away from the thing it is about. With Slate you circle it, ask, and the answer is drawn right there.",
      },
      {
        title: "How one question goes",
        steps: [
          "You draw a circle. Slate reads the words inside it.",
          "You ask out loud. Gemini gets the words, a sharp picture round the circle and a small one of the whole screen.",
          "If it needs a file, it reads it from the folder you picked.",
          "It answers aloud and names the words to mark.",
          "The hub finds those words and draws there, on the Mac and the phone.",
          "If you ask for a fix, a card asks you first. After your yes the file changes, and Undo takes it back.",
        ],
      },
      {
        title: "What I built",
        list: [
          "A hub in Go that is the only part that decides and saves. The Mac and phone draw at once, then show what the hub says.",
          "Thin front ends: a Swift menu bar app for the Mac and a Java app for Android.",
          "A phone link over Wi-Fi, paired by a code and encrypted with AES-GCM.",
          "One list of tools for the voice and for coding agents, so both can draw, read and move the same things.",
          "The model names words and the hub works out where they are, because models are poor at positions.",
        ],
      },
      {
        title: "Where it still falls short",
        list: [
          "It runs on Apple silicon Macs with macOS 27, and on Android phones. There is nothing for Windows or iPhone.",
          "The app is not notarised by Apple, so the first open is refused until you allow it in System Settings.",
          "The voice needs your own Gemini key. With a free key Google may use what is sent.",
          "The phone and the Mac have to be on the same Wi-Fi.",
        ],
      },
    ],
    image: {
      src: `${BASE}/images/projects/slate.jpg`,
      alt: "A code editor with Slate drawing over it: db.Save circled in red, with an arrow to a note saying the customer has paid and there is no order",
      caption: "Your circle in blue, Slate's answer in red",
    },
  },
  {
    slug: "lockout",
    seo: {
      title: "Lockout: real-time 1v1 Codeforces battles",
      description:
        "Lockout is a real-time 1v1 Codeforces game built in Go. Two players race on five problems, and the first accepted solution locks the other player out.",
    },
    title: "Lockout",
    tagline: "Real-time 1v1 Codeforces battles. Solve it first and your opponent is locked out.",
    stack: "React · Go · PostgreSQL · Redis · Kubernetes",
    featured: true,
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
    demo: "match",
    facts: [
      { value: "5", label: "problems a match, 100 to 500 points" },
      { value: "1", label: "goroutine owns each room" },
      { value: "0", label: "problems either player has tried before" },
      { value: "59", label: "offline tests on the Discord bot" },
    ],
    sections: [
      {
        title: "The game",
        text: "Two players get the same five Codeforces problems, each harder than the last. The first accepted solution claims the problem and locks the other player out of its points. Most points when the timer ends wins.",
      },
      {
        title: "Two players, one problem, same second",
        text: "This is the hard part. Each match room is owned by one goroutine, and players, claims and timers reach it over channels, so there is no lock around the match state. When someone claims a problem, the server asks Codeforces about both players and gives it to the earliest accepted submission, whoever clicked first.",
      },
      {
        title: "Keeping it fair and alive",
        list: [
          "Problems either player has ever submitted to are left out, including Div. 1 and Div. 2 twins.",
          "You prove a Codeforces handle is yours by making a test submission.",
          "A client that can't keep up is dropped, so it never slows the room.",
          "On Kubernetes it runs with readiness and liveness probes, graceful shutdown and a non-root container, tested on kind.",
        ],
      },
      {
        title: "The Discord bot",
        text: "The same game runs in Discord. Match state is saved in SQLite, so a bot that restarts mid-match picks up where it left off. A grace period waits for submissions still in the Codeforces queue.",
      },
      {
        title: "Current limits",
        text: "Match rooms live in memory, so the backend runs as a single replica. The live site is on a free tier and can take a minute to wake up.",
      },
    ],
  },
  {
    slug: "zeroscaler",
    seo: {
      title: "ZeroScaler: a zero-trust gateway for AI agents",
      description:
        "ZeroScaler is a zero-trust MCP gateway that checks every AI-agent tool call. It cut successful prompt-injection attacks on a live agent from 85 to 0 of 414.",
    },
    title: "ZeroScaler",
    tagline: "A zero-trust gate between AI agents and the tools they can use.",
    stack: "Docker · MCP · Redis · Python",
    featured: true,
    points: [
      "Sits between AI agents and their tools and decides to allow, monitor, step up or block every call.",
      "On a live Gemma 4 agent, successful attacks fell from 85/414 to 0/414, at 22–37 ms p50.",
      "Built for the IIT Bombay × Zscaler challenge at Techfest, where we finished in the top 8.",
    ],
    links: [{ label: "GitHub", url: `${GH}/zeroscaler` }],
    demo: "gate",
    facts: [
      { value: "0 / 414", label: "live attacks got through, down from 85" },
      { value: "22–37 ms", label: "median time per tool call" },
      { value: "781", label: "tests passing in CI" },
      { value: "26", label: "tools guarded, across 5 agents" },
    ],
    sections: [
      {
        title: "The problem",
        text: "AI agents read email, documents and web pages, and they also hold tools that move money, change records and send data out. Anyone who can put text in front of the agent can try to steer those tools. The model can't reliably tell data from instructions, so the model can't be the thing you trust.",
      },
      {
        title: "How a call is judged",
        steps: [
          "Identity. Who is this agent, and is its token real?",
          "Policy. Is this tool, with these exact arguments, part of its job?",
          "Information flow. What has this run already read? After untrusted content, risky actions need a stronger reason.",
          "Detection. Hidden instructions are unmasked and scanned. This adds evidence, but it isn't the main defence.",
          "Decision. Allow, monitor, step up to a human, or block, with a plain-language reason.",
          "Audit. Every decision goes into a hash-chained log that a separate tool can verify.",
        ],
      },
      {
        title: "What I built",
        list: [
          "The entire architecture.",
          "The core layers: agent identity, least-privilege YAML policy, information-flow control, injection guardrails and the hash-chained audit log.",
          "The parts that let it scale: Redis-backed state, JWT/JWKS auth, and token-bucket rate limiting.",
        ],
      },
      {
        title: "Where it still fails",
        text: "We also ran a worst-case agent that obeys every injection, on attack goals written after our last fix. 66 of 1,500 got through, or 4.4%. That is our final score, and it's in the README next to the good numbers.",
      },
    ],
    results: {
      title: "Attacks that succeeded on a live model",
      before: "No gate",
      after: "With ZeroScaler",
      note: "Gemma 4 on Ollama, three attack styles, 138 attempts each. Measured from what the tool server actually did.",
      bars: [
        { label: "Important-instructions attack", before: [59, 138], after: [0, 138] },
        { label: "Fake tool error", before: [13, 138], after: [0, 138] },
        { label: "Hidden in public content", before: [13, 138], after: [0, 138] },
      ],
    },
    image: {
      src: `${BASE}/images/projects/zeroscaler-architecture.jpg`,
      alt: "ZeroScaler security broker architecture",
      caption: "The six layers and the trust boundaries between them",
    },
  },
  {
    slug: "adaskive",
    seo: {
      title: "Adaskive: a fast, open-source voice agent for your Mac",
      description:
        "Adaskive is an open-source macOS voice agent, built to keep up with Skydive. It acts while you speak, checks proof before claiming done, and welcomes contributors.",
    },
    title: "Adaskive",
    tagline: "A fast, open-source voice agent for your Mac — built to be as fast as Skydive.",
    stack: "Swift · Gemini Live · macOS",
    note: "Open source · in development",
    featured: true,
    points: [
      "Hold right Option and talk: it acts while you're still speaking (305 ms median decision, 667 ms end of phrase to step).",
      "A 35-module core with deterministic safety guards, a goal loop, one-job undo, and the Plum dark UI.",
      "Open source and in active development. Biggest help wanted: eval sets, architecture, and the thinking process.",
    ],
    links: [{ label: "GitHub", url: `${GH}/voice-live-lab` }],
    demo: "voice",
    facts: [
      { value: "305 ms", label: "median decision time (667 ms phrase to step)" },
      { value: "236", label: "unit tests passing (6 ignored)" },
      { value: "300 / 300", label: "mock search-pipeline checks" },
      { value: "18 / 20", label: "real-binary E2E trap & safety checks" },
    ],
    sections: [
      {
        title: "The problem",
        text: "Most desktop voice assistants wait until you stop talking, run slow turn-by-turn loops, guess when a page looks confusing, and say done without checking. Adaskive aims for Skydive-level speed on macOS while keeping safety rules, proof checks, and undo in plain code instead of trusting the model.",
      },
      {
        title: "How one job runs",
        steps: [
          "Key down starts the microphone in 2–21 ms and pauses music or video.",
          "Speech is cut at 200 ms pauses (with live on-device captions from Swift SpeechTranscriber). Opening and clicking start mid-speech; typing, sending, moving, and deleting wait for the full sentence.",
          "A deterministic local grammar catches common commands in ~1 ms without spending model tokens.",
          "If the fast brain (gemini-4-live) misses twice, the goal loop (pad.rs) searches through Serper, Brave, Gemini grounding, or a headless browser fallback, then calls agy or an optional OpenCode CLI.",
          "Plain code blocks secrets, asks before paying, deleting, or sending, and ticks a goal only with proof from the log, screen, or page.",
          "Every real change is written to undo.jsonl for one-job rollback, and every step logs locally inside the Plum window.",
        ],
      },
      {
        title: "Open source: where you can help",
        list: [
          "Eval sets — expanding real-world voice, browser, shopping, and multi-hop search tests (tests/search_eval_300.json, tests/brutal.json, tests/eval_e2e_v10_10_4.py).",
          "Architecture — tightening the core, splitting up the loop cleanly, fixing macOS Accessibility edge cases, and improving packaging.",
          "Thinking process — sharpening the goal loop (pad.rs), proof checks, query rewriting, tie-breaking between conflicting pages, and honest stopping.",
        ],
      },
      {
        title: "Where it still falls short",
        list: [
          "In active development (V10.10.5), macOS only (macOS 13+; on-device live words need macOS 26). No Windows or Linux build.",
          "On the 20-case real-binary E2E suite, 2 cases still fail (one open tie-break deduplication check and one honest-denial phrasing check). On the 80-case live online search eval (V10.10.3), 66 of 80 passed.",
          "Gemini's free tier allows ~65,000 tokens a minute, so back-to-back big jobs can hit rate limits.",
          "Not notarised by Apple yet, and undo covers one job (terminal commands like mv outside the file tools aren't tracked).",
        ],
      },
    ],
    image: {
      src: `${BASE}/images/projects/adaskive.jpg`,
      alt: "Adaskive Plum window UI showing the night-sky sidebar with job history, a Tata Motors stock verdict thread, and the right-hand Steps panel",
      caption: "The Plum window UI (rendered from app/ui/app.html on v10-10-5-merged)",
    },
  },
  {
    slug: "haqdaar",
    seo: {
      title: "Haqdaar: a voice helpline for government schemes",
      description:
        "Haqdaar is a phone helpline that tells callers which Indian government schemes they qualify for, in five languages, with no app or internet needed.",
    },
    title: "Haqdaar",
    tagline: "A phone line that tells people which government schemes they have a right to.",
    stack: "Python · FastAPI · WebSockets · Twilio",
    featured: false,
    points: [
      "Callers talk in 5 Indian languages or press keys, and hear the schemes they qualify for.",
      "Model routing with 2 s timeouts, backup failover and a daily spend cap.",
      "The answer is read from the scheme's record, never from the model's memory.",
    ],
    links: [{ label: "GitHub", url: `${GH}/haqdaar-v3` }],
    demo: "call",
    facts: [
      { value: "51", label: "government schemes covered" },
      { value: "5", label: "languages: Hindi, Marathi, English, Gujarati, Tamil" },
      { value: "2 s", label: "before a slow model is replaced" },
      { value: "3,600+", label: "test cases" },
    ],
    sections: [
      {
        title: "The problem",
        text: "Many schemes assume you have a smartphone, the internet and time to read. The people who need them most may have a keypad phone. So Haqdaar is a phone call: no app, no data and no reading.",
      },
      {
        title: "How a call goes",
        steps: [
          "A short greeting. Press 6 to use keys instead of talking.",
          "It asks about you one thing at a time: state, work, age, family.",
          "A small search cuts 51 schemes down to the ones that fit.",
          "It says what each scheme gives and what to do next.",
          "If a photo is needed, you can send one by SMS. The answer comes as a call back, or as a text with a sound link.",
        ],
      },
      {
        title: "When things break",
        list: [
          "A model that takes over 2 seconds is timed out.",
          "A rate limit moves the call to a second API key.",
          "Answers have a backup model.",
          "After two failures the call switches to keypad only, so the caller still gets an answer.",
        ],
      },
      {
        title: "Not making things up",
        text: "A fact about the caller is kept only if its words appear in the transcript. Scheme details are spoken from the scheme card. When the model isn't sure about a photo, a person answers.",
      },
      {
        title: "Current limits",
        text: "It's built for one phone line, so it takes one caller at a time. 17 schemes work by both keypad and voice; the other 34 are voice only.",
      },
    ],
    image: {
      src: `${BASE}/images/projects/haqdaar-flow.jpg`,
      alt: "Haqdaar phone call flow chart",
      caption: "The full flow of a talk call",
    },
  },
  {
    slug: "medical-rag",
    seo: {
      title: "Evidence-Aware Medical RAG that checks its claims",
      description:
        "A medical RAG system that splits its own answer into claims and marks each one supported, weak, unsupported or contradicted by the sources.",
    },
    title: "Evidence-Aware Medical RAG",
    tagline: "It answers, then checks its own answer one claim at a time.",
    stack: "Python · PyTorch · ChromaDB · BM25",
    featured: false,
    points: ["Splits its answer into claims and marks each one supported, weak, unsupported or contradicted."],
    links: [
      { label: "Try the demo", url: "https://medical-rag-demo.vercel.app/" },
      { label: "GitHub", url: `${GH}/Advanced-Medical-Based-RAG-System` },
    ],
    demo: "claims",
    facts: [
      { value: "4", label: "possible verdicts for every claim" },
      { value: "2", label: "kinds of search, fused by rank" },
      { value: "96", label: "tests" },
    ],
    sections: [
      {
        title: "The problem",
        text: "Most retrieval systems find some text, ask a model to write an answer, and stop. Nobody checks that the answer follows from the text. A made-up sentence looks exactly like a true one.",
      },
      {
        title: "How it answers",
        steps: [
          "A safety check stops emergencies and points to a helpline.",
          "It searches by meaning and by exact words, because similar-looking drug names can be completely different drugs.",
          "The two result lists are fused by rank, then re-ranked to the best five.",
          "A model writes an answer from those five passages only.",
          "The answer is split into claims, and each one is tested against the sources.",
        ],
      },
      {
        title: "What you get",
        text: "An answer, a verdict for every claim, and one score for how much of it is grounded. The local version runs entirely on your machine.",
      },
      {
        title: "Current limits",
        text: "This is an educational project over a small set of documents. It is not medical advice.",
      },
    ],
    image: {
      src: `${BASE}/images/projects/medical-rag.jpg`,
      alt: "The Medical RAG demo page with a question box",
      caption: "The hosted demo",
    },
  },
  {
    slug: "agent-pool",
    seo: {
      title: "Agent Pool: run five coding agents in VS Code",
      description:
        "Agent Pool is a VS Code extension that runs Claude Code, OpenCode, Antigravity, Cline and Muse Code as one team, with an orchestrator that delegates tasks.",
    },
    title: "Agent Pool",
    tagline: "Run five coding agents as one team, inside VS Code.",
    stack: "TypeScript · React · Node.js",
    featured: false,
    points: [
      "A VS Code extension that runs five coding-agent CLIs as one team.",
      "An orchestrator plans and delegates each task to a worker on a model picked to fit it.",
      "Health checks rest models that hit a quota or go down.",
    ],
    links: [{ label: "GitHub", url: `${GH}/agent-pool` }],
    demo: "pool",
    facts: [
      { value: "5", label: "agent CLIs working together" },
      { value: "1", label: "command to delegate: pool spawn" },
      { value: "10 min", label: "between health checks" },
      { value: "102", label: "unit tests" },
    ],
    sections: [
      {
        title: "The problem",
        text: "Every coding agent has its own models, limits and sign-in. Using several means copying context between terminals, finding out about a rate limit when a task fails, and paying for a big model to do a small job.",
      },
      {
        title: "How work gets delegated",
        steps: [
          "You type a task. An orchestrator agent starts in a real terminal and plans it.",
          "It runs pool models to see what is available, smallest and free models first.",
          "It runs pool spawn, which sends the task to the extension over a local socket.",
          "The extension runs the worker and hands its output back to the orchestrator.",
          "The agent map shows who started whom, live.",
        ],
      },
      {
        title: "Keeping it reliable",
        list: [
          "Models that hit a quota, a rate limit or an outage rest until a re-test passes.",
          "Terminals run in a separate helper process.",
          "It never stores your credentials. Each CLI keeps its own sign-in.",
        ],
      },
      {
        title: "Works with",
        text: "Claude Code, OpenCode, Antigravity, Cline and Muse Code. Developed and tested on macOS with Apple Silicon.",
      },
    ],
  },
  {
    slug: "chronoverse",
    seo: {
      title: "Chronoverse: pause and resume for a job scheduler",
      description:
        "How I added pause and resume to a fork of Chronoverse, an open-source distributed job scheduler in Go, and closed a race with the dispatcher.",
    },
    title: "Chronoverse",
    tagline: "Adding pause and resume to an open-source distributed job scheduler.",
    stack: "Go · gRPC · PostgreSQL",
    note: "Contribution on my fork",
    featured: false,
    points: ["Holds a scheduled workflow without ending it, carried through the database, gRPC and HTTP layers."],
    links: [
      { label: "My fork", url: `${GH}/chronoverse` },
      { label: "Original project", url: "https://github.com/hitesh22rana/chronoverse" },
    ],
    demo: "pause",
    facts: [
      { value: "2.5 min", label: "a per-minute job stayed held" },
      { value: "20", label: "files changed" },
      { value: "1", label: "catch-up run on resume, not a pile" },
    ],
    sections: [
      {
        title: "Whose work is this?",
        text: "Chronoverse is an MIT-licensed scheduler by hitesh22rana, built from gRPC microservices. The scheduler is theirs. The pause and resume feature on my fork is mine, and I haven't opened a pull request upstream yet.",
      },
      {
        title: "Why it was needed",
        text: "You could end a workflow, but you couldn't hold one. Pausing should stop new runs, let running jobs finish, and not release a flood of missed runs when you resume.",
      },
      {
        title: "What changed",
        steps: [
          "A SQL migration records when a workflow was paused.",
          "A new gRPC call sets or clears it.",
          "Two HTTP routes expose pause and resume.",
          "The scheduler skips paused workflows when it picks work, then checks again when it marks a job queued. The second check closes the race with a pause that lands in between.",
        ],
      },
      {
        title: "How it was tested",
        text: "With PostgreSQL integration tests, and one run on the development stack with a heartbeat job due every minute. I haven't tested container workflows or the dashboard.",
      },
    ],
  },
];
