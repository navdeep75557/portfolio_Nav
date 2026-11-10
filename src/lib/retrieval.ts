/**
 * A tiny, fully client-side retrieval pipeline over this site's own content.
 * Okapi BM25 over chunks with light stemming and query expansion, then an
 * extractive answer stitched from the best-matching sentences, each cited.
 * No network, no API keys — honest about what it is.
 */
import {
  certifications,
  certificationCount,
  education,
  experience,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";

export interface Chunk {
  id: string;
  title: string;
  kind: "Project" | "Experience" | "Skills" | "Certifications" | "Education" | "Profile";
  href: string;
  text: string;
}

export interface Hit {
  chunk: Chunk;
  score: number;
}

export interface Answer {
  sentences: { text: string; cite: number }[];
  sources: Hit[];
  timings: { tokenize: number; retrieve: number; rerank: number };
  tokens: string[];
}

const STOP = new Set(
  "a an and are as at be by can did do does for from has have he her his how i in is it its me my of on or our she so that the their them they this to was what when where which who why will with you your about tell any been into than then there these those also just over navdeep singh he his him".split(
    " ",
  ),
);

// Query expansion — maps casual phrasing onto the vocabulary used in the content.
const EXPAND: Record<string, string[]> = {
  rag: ["retrieval", "citation", "chunk"],
  retrieval: ["rag", "search"],
  llm: ["gpt", "gemini", "openai", "language"],
  agent: ["agentic", "tool"],
  job: ["engineer", "role", "experience"],
  work: ["experience", "engineer", "company"],
  current: ["present", "ekam"],
  now: ["present", "ekam", "current"],
  right: ["present"],
  company: ["ekam", "moonpreneur"],
  study: ["degree", "university", "tech"],
  college: ["university", "lpu", "degree"],
  education: ["degree", "university"],
  certif: ["certification", "course", "ibm", "deeplearning"],
  course: ["certification"],
  contact: ["email", "linkedin", "reach"],
  hire: ["email", "relocation", "contact"],
  location: ["gurugram", "haryana", "relocation"],
  live: ["vercel", "deploy", "demo"],
  deploy: ["docker", "vercel", "render", "railway"],
  dashboard: ["chart", "map", "data"],
  vector: ["embedding", "chromadb", "semantic"],
  cost: ["$0.16", "conversation", "cheap"],
  python: ["fastapi"],
  frontend: ["react", "next.js", "typescript"],
  test: ["playwright", "vitest"],
};

function stem(t: string): string {
  if (t.length > 5 && t.endsWith("ations")) return t.slice(0, -6);
  if (t.length > 4 && t.endsWith("ation")) return t.slice(0, -5);
  if (t.length > 4 && t.endsWith("ing")) return t.slice(0, -3);
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 3 && t.endsWith("es")) return t.slice(0, -2);
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
  if (t.length > 4 && t.endsWith("ed")) return t.slice(0, -2);
  return t;
}

export function tokenize(s: string): string[] {
  return (s.toLowerCase().match(/[a-z0-9$][a-z0-9.+#$-]*/g) ?? [])
    .map((t) => t.replace(/[.-]+$/, ""))
    .filter((t) => t && !STOP.has(t))
    .map(stem);
}

function expand(tokens: string[]): string[] {
  const out = new Set(tokens);
  for (const t of tokens) {
    for (const [k, v] of Object.entries(EXPAND)) {
      if (t.startsWith(k)) v.forEach((x) => out.add(stem(x)));
    }
  }
  return [...out];
}

export function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [
    {
      id: "profile",
      title: `${profile.name} — ${profile.role}`,
      kind: "Profile",
      href: "#top",
      text: `${profile.name} is an ${profile.role} at ${profile.company} focused on ${profile.focus.join(", ")}. ${profile.summary} Based in ${profile.location} and open to relocation. Contact: email ${profile.email}, phone ${profile.phone}, LinkedIn ${profile.linkedinHandle}, GitHub ${profile.githubHandle}.`,
    },
  ];

  experience.forEach((r, i) =>
    chunks.push({
      id: `exp-${i}`,
      title: `${r.title} · ${r.company}`,
      kind: "Experience",
      href: "#experience",
      text: `${r.title} at ${r.company}${r.location ? ` (${r.location})` : ""}, ${r.period}. ${r.points.join(" ")} Stack: ${r.stack.join(", ")}.`,
    }),
  );

  projects.forEach((p) =>
    chunks.push({
      id: `proj-${p.slug}`,
      title: p.title,
      kind: "Project",
      href: `#project-${p.slug}`,
      text: `${p.title}: ${p.tagline}. ${p.description} ${p.highlights.join(". ")}. Built with ${p.stack.join(", ")}.${p.live ? " It is live on the web." : ""}`,
    }),
  );

  skillGroups.forEach((g, i) =>
    chunks.push({
      id: `skills-${i}`,
      title: g.title,
      kind: "Skills",
      href: "#skills",
      text: `${g.title}: ${g.blurb} Skills include ${g.skills.join(", ")}.`,
    }),
  );

  chunks.push({
    id: "certs",
    title: "Certifications",
    kind: "Certifications",
    href: "#certifications",
    text: `${certificationCount} certifications and courses, including ${certifications
      .filter((c) => c.topic === "AI & LLMs")
      .slice(0, 5)
      .map((c) => `${c.title} (${c.issuer})`)
      .join(", ")}. The full list covers ${[...new Set(certifications.map((c) => c.issuer))].length} issuers, from IBM and Google Cloud to Vanderbilt and Johns Hopkins.`,
  });

  chunks.push({
    id: "edu",
    title: "Education",
    kind: "Education",
    href: "#experience",
    text: `${education.degree} at ${education.school}, ${education.location}, ${education.period}, ${education.grade}.`,
  });

  return chunks;
}

class BM25 {
  private docs: string[][];
  private df = new Map<string, number>();
  private avgdl: number;
  constructor(docs: string[][], private k1 = 1.4, private b = 0.7) {
    this.docs = docs;
    this.avgdl = docs.reduce((a, d) => a + d.length, 0) / Math.max(1, docs.length);
    for (const d of docs) new Set(d).forEach((t) => this.df.set(t, (this.df.get(t) ?? 0) + 1));
  }
  score(q: string[], i: number): number {
    const d = this.docs[i];
    const N = this.docs.length;
    let s = 0;
    for (const t of q) {
      const f = d.filter((x) => x === t || (t.length >= 4 && x.startsWith(t))).length;
      if (!f) continue;
      const n = this.df.get(t) ?? 1;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      s += idf * ((f * (this.k1 + 1)) / (f + this.k1 * (1 - this.b + (this.b * d.length) / this.avgdl)));
    }
    return s;
  }
}

const CHUNKS = buildChunks();
const INDEX = new BM25(CHUNKS.map((c) => tokenize(`${c.title} ${c.title} ${c.text}`)));

const splitSentences = (t: string) =>
  t
    .split(/(?<=[.!?])\s+(?=[A-Z0-9$])/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

export function ask(query: string, k = 3): Answer {
  const t0 = performance.now();
  const base = tokenize(query);
  const q = expand(base);
  const t1 = performance.now();

  const ranked = CHUNKS.map((chunk, i) => ({ chunk, score: INDEX.score(q, i) }))
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score);
  const t2 = performance.now();

  // "Rerank": boost chunks whose title matches the original (unexpanded) query.
  const reranked = ranked
    .slice(0, 8)
    .map((h) => {
      const titleToks = tokenize(h.chunk.title);
      const overlap = base.filter((t) => titleToks.some((x) => x.startsWith(t) || t.startsWith(x))).length;
      return { ...h, score: h.score * (1 + overlap * 0.6) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
  const t3 = performance.now();

  // Extractive answer: best sentence from each source, in rank order.
  const sentences: Answer["sentences"] = [];
  reranked.forEach((h, idx) => {
    const best = splitSentences(h.chunk.text)
      .map((s) => {
        const toks = tokenize(s);
        return { s, sc: q.filter((t) => toks.some((x) => x === t || x.startsWith(t))).length };
      })
      .sort((a, b) => b.sc - a.sc)[0];
    if (best && (best.sc > 0 || idx === 0)) sentences.push({ text: best.s, cite: idx + 1 });
  });

  return {
    sentences,
    sources: reranked,
    tokens: q,
    timings: { tokenize: t1 - t0, retrieve: t2 - t1, rerank: t3 - t2 },
  };
}

export const suggestedQuestions = [
  "What is Navdeep working on right now?",
  "Which RAG projects are there?",
  "Which vector databases?",
  "Show me the live dashboards",
  "What certifications?",
];
