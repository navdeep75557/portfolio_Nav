import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience, projects, skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { HandArrow, Reveal, SectionLabel } from "./primitives";

// Keywords used to find where a skill shows up in projects and roles.
const KEYWORDS: Record<string, string[]> = {
  RAG: ["rag", "retrieval"],
  "Prompt Engineering": ["prompt", "openai", "gpt", "gemini"],
  Embeddings: ["embedding"],
  "Hybrid Search (BM25 + Vector)": ["bm25", "hybrid"],
  Reranking: ["rerank"],
  Chunking: ["chunk"],
  "AI Agents": ["agent"],
  "Agentic Workflows": ["agent", "multi-query"],
  "Conversational AI": ["chat", "conversation", "assistant"],
  "RAG Evaluation": ["retrieval inspector"],
  "Hallucination Mitigation": ["cited", "citation", "grounded"],
  "Speech-to-Text (Whisper)": ["whisper"],
  NLP: ["nlp", "spacy"],
  "OpenAI API": ["openai", "gpt"],
  "Google Gemini API": ["gemini"],
  "scikit-learn": ["scikit"],
  PostgreSQL: ["postgres"],
  "Node.js": ["node.js", "express"],
  "CI/CD (GitHub)": ["ci/cd", "playwright"],
  "AWS / GCP / Azure": ["railway", "render", "vercel"],
  "REST APIs": ["rest api", "api"],
  React: ["react"],
  "Next.js": ["next.js"],
};

const keysFor = (skill: string) => KEYWORDS[skill] ?? [skill.toLowerCase().split(/[\s(/]/)[0]];

type Use = { label: string; href: string };

function usesOf(skill: string): Use[] {
  const keys = keysFor(skill);
  const match = (text: string) => keys.some((k) => text.toLowerCase().includes(k));
  const uses: Use[] = [];
  experience.forEach((r) => {
    if (match(`${r.points.join(" ")} ${r.stack.join(" ")}`)) uses.push({ label: r.company, href: "#experience" });
  });
  projects.forEach((p) => {
    if (match(`${p.stack.join(" ")} ${p.description} ${p.highlights.join(" ")}`))
      uses.push({ label: p.title, href: `#project-${p.slug}` });
  });
  return uses;
}

export default function Skills() {
  const [active, setActive] = useState<string>("RAG");
  const uses = useMemo(() => usesOf(active), [active]);

  return (
    <section id="skills" className="section">
      <div className="column">
        <SectionLabel
          aside={
            <span className="hand hidden -rotate-2 items-end gap-1 text-[24px] leading-none text-muted-foreground md:flex">
              tap one to see where I used it
              <HandArrow className="h-8 w-12 rotate-[80deg]" />
            </span>
          }
        >
          Skills
        </SectionLabel>

        <div className="border-b border-border">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.05}>
              <div className="row-link gap-y-3 md:grid-cols-[13rem_1fr]">
                <div>
                  <p className="label">{g.title}</p>
                  <p className="sublabel mt-0.5 text-sm">{g.blurb}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <button
                      key={s}
                      onClick={() => setActive(s)}
                      aria-pressed={active === s}
                      className={cn(
                        "rounded-full px-3 py-1 text-sm transition-colors",
                        active === s
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground/80 hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 min-h-[3rem] md:pl-[calc(13rem+1.5rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[15px]"
            >
              <span className="text-muted-foreground">{active} →</span>
              {uses.length ? (
                uses.map((u, i) => (
                  <span key={u.label}>
                    <a href={u.href} className="prose-link">
                      {u.label}
                    </a>
                    {i < uses.length - 1 && <span className="text-muted-foreground">,</span>}
                  </span>
                ))
              ) : (
                <span className="text-muted-foreground">learned through coursework and certifications.</span>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
