import { describe, expect, it } from "vitest";
import { ask, suggestedQuestions } from "@/lib/retrieval";

describe("ask-my-portfolio retrieval", () => {
  it("answers every suggested question with cited sources", () => {
    for (const q of suggestedQuestions) {
      const a = ask(q);
      expect(a.sources.length, q).toBeGreaterThan(0);
      expect(a.sentences.length, q).toBeGreaterThan(0);
      a.sentences.forEach((s) => expect(a.sources[s.cite - 1]).toBeDefined());
    }
  });

  it("ranks the current role first for 'what is he working on now'", () => {
    expect(ask("What is Navdeep working on right now?").sources[0].chunk.title).toMatch(/Ekam/);
  });

  it("finds RAG projects", () => {
    const titles = ask("Which RAG projects are there?").sources.map((h) => h.chunk.title);
    expect(titles.some((t) => /NeoRAG|RAG Video/.test(t))).toBe(true);
  });

  it("returns nothing for gibberish", () => {
    expect(ask("zzqx blorp").sources).toHaveLength(0);
  });
});
