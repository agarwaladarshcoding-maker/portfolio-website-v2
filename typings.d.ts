// Images are paths under /public (e.g. "/images/profile.jpg") or full URLs.
export interface Link {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  title: string;
  stack: string;
  note?: string;
  points: string[];
  links: Link[];
  visual: "gate" | "match" | "pool" | "image";
  image?: { src: string; alt: string };
}

export interface SmallProject {
  title: string;
  summary: string;
  stack: string;
  url: string;
  image?: { src: string; alt: string };
}
