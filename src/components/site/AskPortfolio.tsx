import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, CornerDownLeft, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ask, suggestedQuestions, type Answer } from "@/lib/retrieval";
import { cn } from "@/lib/utils";

const STAGES = ["tokenize", "expand", "bm25", "rerank", "answer"] as const;

export default function AskPortfolio() {
  const [query, setQuery] = useState("");
  const [asked, setAsked] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [stage, setStage] = useState(-1);
  const [typed, setTyped] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = (q: string) => {
    const text = q.trim();
    if (!text) return;
    clear();
    setAsked(text);
    setQuery("");
    setAnswer(null);
    setTyped(0);
    setStage(0);
    const res = ask(text);
    // Step through the pipeline visibly so people can see what's happening.
    STAGES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setStage(i), i * 260));
    });
    timers.current.push(
      window.setTimeout(() => {
        setAnswer(res);
        setStage(STAGES.length);
      }, STAGES.length * 260),
    );
  };

  // Typewriter for the answer text.
  const full = answer?.sentences.map((s) => s.text).join(" ") ?? "";
  useEffect(() => {
    if (!answer) return;
    if (typed >= full.length) return;
    const id = window.setTimeout(() => setTyped((n) => Math.min(full.length, n + 4)), 12);
    return () => clearTimeout(id);
  }, [answer, typed, full.length]);

  useEffect(() => clear, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    run(query);
  };

  const done = answer && typed >= full.length;
  const busy = stage >= 0 && stage < STAGES.length;

  // Render typed text while keeping citation badges at sentence ends.
  let remaining = typed;
  const rendered = answer?.sentences.map((s, i) => {
    const show = Math.max(0, Math.min(s.text.length, remaining));
    remaining -= s.text.length + 1;
    if (show <= 0) return null;
    return (
      <span key={i}>
        {s.text.slice(0, show)}
        {show >= s.text.length && (
          <a
            href={answer.sources[s.cite - 1]?.chunk.href}
            className="mx-1 inline-flex h-4 min-w-4 -translate-y-px items-center justify-center rounded bg-foreground px-1 align-middle font-mono text-[10px] font-medium text-background hover:opacity-80"
            aria-label={`Source ${s.cite}`}
          >
            {s.cite}
          </a>
        )}{" "}
      </span>
    );
  });

  return (
    <div className="surface relative overflow-hidden">
      <div className="flex items-center gap-2 px-5 pt-5">
        <Sparkles className="h-4 w-4" />
        <span className="text-sm font-medium">Ask my portfolio</span>
        <span className="ml-auto font-mono text-[10px] text-muted-foreground">BM25 · in-browser</span>
      </div>

      <div className="min-h-[280px] p-5">
        {!asked && (
          <div>
            <p className="text-sm text-muted-foreground">
              A tiny retrieval pipeline over this site: BM25 ranking with query expansion, then a cited, extractive answer.
              No API calls — it all runs in your browser.
            </p>
            <p className="mt-5 mb-2.5 text-xs text-muted-foreground">Try asking</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => run(q)}
                  className="rounded-full bg-background px-3 py-1.5 text-left text-sm shadow-[0_1px_0_hsl(var(--border))] transition-colors hover:bg-muted"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {asked && (
          <div className="space-y-4">
            <div className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">
                {asked}
              </p>
            </div>

            {/* pipeline trace */}
            <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
              {STAGES.map((s, i) => (
                <span key={s} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "rounded px-1.5 py-0.5 transition-colors duration-200",
                      stage > i || stage === STAGES.length
                        ? "bg-background text-foreground"
                        : stage === i
                          ? "bg-muted text-foreground"
                          : "text-faint",
                    )}
                  >
                    {s}
                  </span>
                  {i < STAGES.length - 1 && <span className="text-faint">→</span>}
                </span>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {answer && (
                <motion.div key={asked} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  {answer.sentences.length ? (
                    <p className="text-[15px] leading-relaxed">
                      {rendered}
                      {!done && <span className="animate-blink ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 bg-primary" />}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Nothing in the index matched that. Try asking about projects, RAG, skills, experience or certifications.
                    </p>
                  )}

                  {done && answer.sources.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                      <p className="mb-2 text-xs text-muted-foreground">
                        Sources · {(answer.timings.retrieve + answer.timings.rerank).toFixed(2)} ms
                      </p>
                      <ul className="grid gap-2">
                        {answer.sources.map((h, i) => (
                          <li key={h.chunk.id}>
                            <a
                              href={h.chunk.href}
                              className="group flex items-center gap-3 rounded-xl bg-background px-3 py-2 transition-colors hover:bg-muted"
                            >
                              <span className="font-mono text-[11px] text-muted-foreground">[{i + 1}]</span>
                              <span className="min-w-0 flex-1 truncate text-sm">{h.chunk.title}</span>
                              <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
                                {h.chunk.kind.toLowerCase()} · {h.score.toFixed(2)}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      <form onSubmit={onSubmit} className="m-3 mt-0 flex items-center gap-2 rounded-xl bg-background p-1.5 pl-2">
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about projects, RAG, experience…"
          aria-label="Ask a question about Navdeep's work"
          className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground/70"
        />
        <kbd className="hidden items-center gap-1 font-mono text-[10px] text-muted-foreground sm:flex">
          <CornerDownLeft className="h-3 w-3" />
        </kbd>
        <button
          type="submit"
          disabled={!query.trim() || busy}
          aria-label="Ask"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-20"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
