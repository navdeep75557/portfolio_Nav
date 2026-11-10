import type { Project } from "@/data/portfolio";

/** Deterministic, theme-aware illustration for projects without a screenshot. */
export default function ProjectArt({ project }: { project: Project }) {
  const seed = [...project.slug].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rnd = (i: number) => ((Math.sin(seed * 9301 + i * 49297) + 1) / 2) % 1;

  return (
    <div className="relative h-full w-full overflow-hidden bg-muted">
      <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full" aria-hidden>
        {project.category === "ai" && (
          <g>
            {/* chat: question, retrieved chunks, cited answer */}
            <rect x="210" y="28" width="150" height="26" rx="13" fill="hsl(var(--primary))" opacity="0.9" />
            <rect x="40" y="72" width="230" height="64" rx="12" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
            {[0, 1, 2].map((i) => (
              <rect key={i} x="56" y={86 + i * 14} width={150 + rnd(i) * 50} height="6" rx="3" fill="hsl(var(--muted-foreground))" opacity="0.35" />
            ))}
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={40 + i * 82} y="152" width="74" height="54" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeOpacity={0.5 - i * 0.12} />
                <text x={50 + i * 82} y="172" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="hsl(var(--primary))">
                  [{i + 1}]
                </text>
                <rect x={50 + i * 82} y="182" width={40 + rnd(i + 5) * 14} height="5" rx="2.5" fill="hsl(var(--muted-foreground))" opacity="0.3" />
                <rect x={50 + i * 82} y="192" width={30 + rnd(i + 9) * 20} height="5" rx="2.5" fill="hsl(var(--muted-foreground))" opacity="0.2" />
              </g>
            ))}
            <circle cx="320" cy="170" r="34" fill="none" stroke="hsl(var(--primary))" strokeOpacity="0.4" strokeDasharray="4 6" />
            <circle cx="320" cy="170" r="6" fill="hsl(var(--primary))" />
          </g>
        )}
        {project.category === "data" && (
          <g>
            {[0, 1, 2].map((i) => (
              <rect key={i} x={32 + i * 116} y="26" width="104" height="40" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
            ))}
            <rect x="32" y="80" width="336" height="140" rx="12" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
            <polyline
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2.5"
              points={Array.from({ length: 12 }, (_, i) => `${48 + i * 28},${190 - rnd(i) * 80}`).join(" ")}
            />
            <polyline
              fill="none"
              stroke="hsl(var(--ink-blue))"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.8"
              points={Array.from({ length: 12 }, (_, i) => `${48 + i * 28},${195 - rnd(i + 3) * 70}`).join(" ")}
            />
          </g>
        )}
        {(project.category === "fullstack" || project.category === "frontend") && (
          <g>
            {[0, 1, 2].map((c) => (
              <g key={c}>
                <rect x={32 + c * 116} y="26" width="104" height="198" rx="12" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
                <rect x={44 + c * 116} y="40" width="40" height="6" rx="3" fill="hsl(var(--muted-foreground))" opacity="0.4" />
                {Array.from({ length: 2 + Math.floor(rnd(c) * 2) }, (_, i) => (
                  <rect
                    key={i}
                    x={44 + c * 116}
                    y={58 + i * 46}
                    width="80"
                    height="36"
                    rx="8"
                    fill={c === 1 && i === 0 ? "hsl(var(--primary))" : "hsl(var(--muted))"}
                    opacity={c === 1 && i === 0 ? 0.85 : 1}
                  />
                ))}
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
