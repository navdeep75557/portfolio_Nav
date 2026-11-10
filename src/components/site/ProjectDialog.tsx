import { useState } from "react";
import { ArrowUpRight, Check, Github, Globe, Loader2, MonitorPlay } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { categoryLabels, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import ProjectArt from "./ProjectArt";
import { LiveDot } from "./primitives";

export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[92vh] w-[calc(100vw-2rem)] max-w-3xl gap-0 overflow-y-auto rounded-[28px] border-0 p-0 sm:rounded-[28px]">
        {project && <Body key={project.slug} project={project} />}
      </DialogContent>
    </Dialog>
  );
}

function Body({ project: p }: { project: Project }) {
  const [tab, setTab] = useState<"overview" | "preview">("overview");
  const [loaded, setLoaded] = useState(false);

  return (
    <div>
      <div className="m-3 mb-0 overflow-hidden rounded-[20px] bg-card p-3 sm:p-4"><div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-background shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_32px_-12px_rgba(0,0,0,0.18)]">
        {tab === "preview" && p.live ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading {new URL(p.live).host}…
              </div>
            )}
            <iframe
              src={p.live}
              title={`${p.title} live preview`}
              onLoad={() => setLoaded(true)}
              className="absolute inset-0 h-full w-full bg-white"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              loading="lazy"
            />
          </>
        ) : p.image ? (
          <img src={p.image} alt={`${p.title} screenshot`} className="h-full w-full object-cover object-top" />
        ) : (
          <ProjectArt project={p} />
        )}
      </div></div>

      <div className="p-6 md:p-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="tag">{categoryLabels[p.category]}</span>
          <span className="tag">{p.date}</span>
          {p.live && (
            <span className="tag text-live">
              <LiveDot className="h-1.5 w-1.5" /> live
            </span>
          )}
        </div>

        <DialogTitle className="text-2xl font-semibold">{p.title}</DialogTitle>
        <DialogDescription className="mt-1 text-base text-muted-foreground">{p.tagline}</DialogDescription>

        {p.live && (
          <div className="mt-6 inline-flex rounded-full bg-card p-1 text-sm" role="tablist">
            {(["overview", "preview"] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 capitalize transition-colors",
                  tab === t ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t === "preview" && <MonitorPlay className="h-3.5 w-3.5" />}
                {t === "preview" ? "Live preview" : "Overview"}
              </button>
            ))}
          </div>
        )}

        <p className="mt-6 leading-relaxed">{p.description}</p>

        <h4 className="mt-8 mb-3 text-sm font-medium text-muted-foreground">Highlights</h4>
        <ul className="grid gap-2.5">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px]">
              <Check className="mt-1 h-4 w-4 shrink-0" />
              <span className="text-muted-foreground">{h}</span>
            </li>
          ))}
        </ul>

        <h4 className="mt-8 mb-3 text-sm font-medium text-muted-foreground">Stack</h4>
        <div className="flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-dark text-sm"
            >
              <Globe className="h-4 w-4" /> Open live site <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="pill text-sm"
            >
              <Github className="h-4 w-4" /> Source code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
