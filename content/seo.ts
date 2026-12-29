import { Project } from "../typings";
import { person, socials } from "./data";
import { projects } from "./projects";

// Adding a project or page? Also add it to public/sitemap.xml and public/llms.txt,
// and add a 1200x630 share image at public/images/og/<slug>.jpg.
export const SITE = "https://know-about-adarsh.vercel.app";
const PERSON = `${SITE}/#person`;
const WEBSITE = `${SITE}/#website`;

export const homeDescription =
  "Adarsh Agarwala is a backend engineer and competitive programmer at IIIT Pune, building AI-agent security gateways and real-time systems in Python and Go.";

export const faq: [string, string][] = [
  [
    "Who is Adarsh Agarwala?",
    "I'm Adarsh Agarwala, a backend engineer and competitive programmer studying Computer Science and Design Engineering at IIIT Pune, India, class of 2029. I build AI-agent gateways and real-time systems, mostly in Python and Go.",
  ],
  [
    "What has Adarsh Agarwala built?",
    "Adaskive, an open-source macOS voice agent in Rust (in active development) built to be as fast as Skydive. Slate, a Mac app where you draw on your screen, ask out loud and see the answer drawn beside it. ZeroScaler, a zero-trust gate for AI-agent tool calls, built with a team of four. Haqdaar, a phone helpline for government schemes in five Indian languages. Lockout, a real-time 1v1 Codeforces game. Agent Pool, a VS Code extension that runs five coding agents as one team. Also an evidence-checking medical RAG system, and pause and resume for the open-source scheduler Chronoverse, on my fork.",
  ],
  [
    "Is Adarsh Agarwala available for internships?",
    `Yes. I'm looking for backend and AI infrastructure internships. The quickest way to reach me is ${person.email}.`,
  ],
  [
    "What technologies does Adarsh Agarwala use?",
    "Python, Go, TypeScript, C++ and SQL. For backends: FastAPI, gRPC, WebSockets, MCP, PostgreSQL and Redis. For running them: Docker, Kubernetes and GitHub Actions.",
  ],
  [
    "What has Adarsh Agarwala won?",
    "3rd place in the Code Auditor grand finale at Techfest, IIT Bombay, in December 2026. Top 8 in the IIT Bombay × Zscaler hackathon with ZeroScaler. National finalist in the Smart India Hackathon. 1st place in the first-year programming contest at IIIT Pune.",
  ],
];

const personLd = {
  "@type": "Person",
  "@id": PERSON,
  name: person.name,
  alternateName: "AdarshAg",
  url: SITE,
  image: `${SITE}/images/profile.jpg`,
  email: `mailto:${person.email}`,
  jobTitle: "Backend engineer",
  description: homeDescription,
  affiliation: { "@type": "CollegeOrUniversity", name: "Indian Institute of Information Technology, Pune", alternateName: "IIIT Pune" },
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
  knowsAbout: ["Backend engineering", "AI agent security", "Model Context Protocol", "Real-time systems", "Competitive programming", "Python", "Go"],
  award: ["3rd place, Code Auditor grand finale, Techfest IIT Bombay, 2026", "National finalist, Smart India Hackathon"],
  sameAs: socials.map((s) => s.url),
};

const websiteLd = { "@type": "WebSite", "@id": WEBSITE, url: SITE, name: person.name, inLanguage: "en", publisher: { "@id": PERSON } };

export const homeLd = [
  personLd,
  websiteLd,
  { "@type": "ProfilePage", "@id": `${SITE}/#page`, url: SITE, name: person.name, isPartOf: { "@id": WEBSITE }, mainEntity: { "@id": PERSON } },
  {
    "@type": "ItemList",
    name: `Projects by ${person.name}`,
    itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `${SITE}/projects/${p.slug}` })),
  },
  {
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

const crumbs = (name: string, url: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: person.name, item: SITE },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

export const nowLd = [
  personLd,
  websiteLd,
  { "@type": "WebPage", url: `${SITE}/now`, name: "Now", dateModified: "2026-12-23", isPartOf: { "@id": WEBSITE }, about: { "@id": PERSON } },
  crumbs("Now", `${SITE}/now`),
];

export const projectLd = (p: Project) => {
  const url = `${SITE}/projects/${p.slug}`;
  const repo = p.links.find((l) => l.url.startsWith("https://github.com/"));
  const me = { "@id": PERSON };
  return [
    personLd,
    websiteLd,
    {
      "@type": "SoftwareSourceCode",
      "@id": `${url}#project`,
      name: p.title,
      description: p.seo.description,
      url,
      image: `${SITE}/images/og/${p.slug}.jpg`,
      codeRepository: repo?.url,
      keywords: p.stack.split(" · ").join(", "),
      // Chronoverse is someone else's project: I contributed to a fork of it.
      ...(p.slug === "chronoverse" ? { contributor: me } : p.note ? { creator: me } : { author: me }),
      mainEntityOfPage: url,
    },
    crumbs(p.title, url),
  ];
};
