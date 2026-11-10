import { useState } from "react";
import { toast } from "sonner";
import { ArrowUpRight, Check, Copy, FileDown, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";
import { HandArrow, Reveal } from "./primitives";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied", { description: profile.email });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy", { description: profile.email });
    }
  };

  return (
    <section id="contact" className="section pb-32">
      <div className="column">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="hand mb-2 -rotate-3 text-[28px] leading-none text-muted-foreground">say hello!</span>
          <HandArrow className="mb-4 h-10 w-14 rotate-[95deg]" />
          <h2 className="text-[32px] font-semibold leading-tight md:text-[44px]">
            Building something with LLMs?
            <br />
            <span className="text-faint">I'd love to hear about it.</span>
          </h2>

          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            <a href={`mailto:${profile.email}`} className="pill-dark">
              <Mail className="h-4 w-4" /> Email me
            </a>
            <button onClick={copy} className="pill">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy email"}
            </button>
            <a href={profile.phoneHref} className="pill">
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="pill">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="pill">
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="pill">
              <FileDown className="h-4 w-4" /> CV
            </a>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            {profile.email} · {profile.location} · open to relocation
          </p>
          <a
            href={profile.vercel}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            All deployments <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
