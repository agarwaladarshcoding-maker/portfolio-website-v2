export interface Link {
  label: string;
  url: string;
}

export type Demo = "voice" | "gate" | "call" | "match" | "pool" | "pause" | "claims" | "ink";

export interface Section {
  title: string;
  text?: string;
  list?: string[];
  steps?: string[];
}

export interface Bar {
  label: string;
  before: [number, number];
  after: [number, number];
}

export interface Project {
  slug: string;
  seo: { title: string; description: string };
  title: string;
  tagline: string;
  stack: string;
  note?: string;
  featured: boolean;
  points: string[]; // home page
  links: Link[];
  demo: Demo;
  facts: { value: string; label: string }[]; // number strip on the project page
  sections: Section[];
  results?: { title: string; before: string; after: string; note: string; bars: Bar[] };
  image?: { src: string; alt: string; caption: string };
}
