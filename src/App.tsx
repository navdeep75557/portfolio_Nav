import { motion } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react'
import { FormEvent, useEffect, useState } from 'react'

type Project = {
  title: string
  description: string
  impact: string
  stack: string[]
  github?: string
  live?: string
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const skills = {
  Languages: ['C++', 'Python', 'JavaScript'],
  Frontend: ['React.js', 'TypeScript', 'Tailwind CSS', 'Bootstrap'],
  'UI/UX Design': ['Wireframing', 'User Flows', 'Responsive Design', 'Figma', 'Prototyping'],
  Backend: ['Node.js', 'Express', 'Supabase'],
  Databases: ['MongoDB', 'MySQL', 'NoSQL'],
  Tools: ['GitHub', 'Vercel', 'Google Cloud'],
  'Core CS': ['Data Structures & Algorithms (DSA)', 'Computer Networking', 'DevOps'],
}

const projects: Project[] = [
  {
    title: 'Interview Ace',
    description:
      'AI-powered interview prep platform with a focused practice workflow and recruiter-style question simulations.',
    impact:
      'Improved preparation consistency with real-time coding, secure auth, and clear progress insights for learners.',
    stack: ['React', 'Node.js', 'Supabase'],
    github: 'https://github.com/navdeep75557',
    live: 'https://interview-ace-omega.vercel.app/',
  },
  {
    title: 'Collaborative Code Studio',
    description:
      'Real-time collaborative editor where multiple users can code together using low-latency shared sessions.',
    impact:
      'Enabled pair-programming style practice with synchronized editing and a Monaco-based coding experience.',
    stack: ['React', 'TypeScript', 'Supabase', 'Monaco Editor'],
    github: 'https://github.com/navdeep75557',
    live: 'https://collab-code-studio.vercel.app/',
  },
  {
    title: 'Job Connect Pro',
    description:
      'Full-stack job tracking app that centralizes applications, interview timelines, and opportunity insights.',
    impact:
      'Reduced tracking friction through one dashboard for status updates, follow-ups, and actionable analytics.',
    stack: ['React', 'TypeScript', 'Node.js'],
    github: 'https://github.com/navdeep75557',
    live: 'https://job-connect-pro-weld.vercel.app/',
  },
  {
    title: 'Team Task Manager',
    description:
      'Productivity dashboard for organizing team tasks, tracking progress, and keeping work visible across members.',
    impact:
      'Combined clean UI/UX, role-aware workflows, and deployment-ready full-stack architecture for real team use.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/navdeep75557/team-task-manager',
    live: 'https://team-task-manager-theta-liard.vercel.app/',
  },
  {
    title: 'AI-Powered Predictive Traffic Congestion Dashboard',
    description:
      'AI-focused dashboard for predicting and visualizing traffic congestion patterns through clear data views.',
    impact:
      'Turns complex prediction data into a usable UI with visual hierarchy, responsive layouts, and actionable insights.',
    stack: ['React', 'AI/ML', 'Dashboard UI', 'Data Visualization'],
    github: 'https://github.com/navdeep75557/AI-Powered-Predictive-Traffic-Congestion-Dashboard',
    live: 'https://ai-powered-predictive-traffic-conge-eta.vercel.app/',
  },
  {
    title: 'Intelligence Fusion Dashboard',
    description:
      'Interactive intelligence dashboard that brings multiple data signals into one organized monitoring interface.',
    impact:
      'Improves decision-making through clean UI/UX, dashboard structure, and fast access to important visual insights.',
    stack: ['React', 'Dashboard UI', 'Data Visualization', 'UI/UX'],
    github: 'https://github.com/navdeep75557/Intelligence_Fusion_Dashboard',
    live: 'https://intelligence-fusion-dashboard.vercel.app/',
  },
]

const certifications = [
  'Frontend Development Certification',
  'Node.js & Backend Development Certification',
  'Cloud Fundamentals - Google Cloud',
]

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('light', theme === 'light')
  }, [theme])

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio Contact from ${name || 'Hiring Team'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=navdeepsinghtadwal@gmail.com&su=${subject}&body=${body}`
    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="bg-aurora min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl light:bg-slate-100/80">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#home" className="font-display text-lg font-semibold">
            Navdeep Singh
          </a>
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-cyan-300 light:text-slate-700"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              className="glass rounded-full p-2 transition hover:scale-105"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 md:px-8">
        <motion.section
          id="home"
          className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-xs font-medium text-cyan-200 light:text-cyan-700">
              <Code2 size={14} /> Final-Year B.Tech CSE Student
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">
              Navdeep Singh
            </h1>
            <p className="mt-3 text-xl text-cyan-200 light:text-cyan-700">
              Full Stack Developer | Front-End Developer | Back-End Developer | UI/UX Designer
            </p>
            <p className="mt-5 max-w-xl text-slate-300 light:text-slate-700">
              Building scalable, user-focused web applications with clean, intuitive UI/UX.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:shadow-glow"
              >
                View Projects <ArrowRight size={18} />
              </a>
              <a
                href="#contact"
                className="glass rounded-xl px-5 py-3 font-semibold transition hover:-translate-y-0.5"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="glass animate-float rounded-3xl p-7 md:p-10">
            <div className="mb-5 flex items-center gap-3">
              <GraduationCap className="text-cyan-300" />
              <h2 className="font-display text-xl font-semibold">Academic Snapshot</h2>
            </div>
            <p className="text-slate-300 light:text-slate-700">
              Final-year B.Tech CSE student at Lovely Professional University.
            </p>
            <p className="mt-3 text-slate-300 light:text-slate-700">CGPA: 7.5</p>
            <p className="mt-3 text-slate-300 light:text-slate-700">
              Focused on high-quality React and Node.js products with clean UX and practical engineering.
            </p>
          </div>
        </motion.section>

        <motion.section
          id="about"
          className="py-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-copy">
            I’m Navdeep Singh, a final-year B.Tech Computer Science student at Lovely Professional University with
            hands-on experience in building full-stack web applications. I specialize in React, TypeScript, and
            Node.js, and I also work on UI/UX design, creating responsive interfaces, user flows, and polished product
            experiences that solve real-world problems.
          </p>
          <p className="section-copy">
            I focus on writing clean, maintainable code and building responsive, high-performance interfaces with
            thoughtful visual hierarchy and smooth user interactions.
            Currently, I’m looking for opportunities where I can contribute as a Full Stack or Frontend Developer and
            grow by working on impactful, production-level systems.
          </p>
          <p className="section-copy">I am also good at Data Structures and Algorithms (DSA).</p>
        </motion.section>

        <motion.section
          id="skills"
          className="py-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <h2 className="section-title">Skills</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="glass rounded-2xl p-5">
                <h3 className="font-display text-lg font-semibold">{group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm text-cyan-100 light:text-cyan-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="projects"
          className="py-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={sectionVariants}
        >
          <h2 className="section-title">Projects</h2>
          <p className="section-copy">
            Selected products showcasing frontend depth, full-stack delivery, and practical problem solving.
          </p>
          <p className="mt-2 text-sm text-slate-300 light:text-slate-700">
            For more projects, view on GitHub: github.com/navdeep75557
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <motion.article
                key={project.title}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="font-display text-xl font-semibold">{project.title}</h3>
                <p className="mt-3 text-sm text-slate-300 light:text-slate-700">{project.description}</p>
                <p className="mt-3 text-sm text-cyan-100 light:text-cyan-800">{project.impact}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/20 px-2 py-1 text-xs text-slate-200 light:text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm transition hover:border-cyan-300"
                    >
                      <Github size={16} /> GitHub
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950"
                    >
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="experience"
          className="py-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <h2 className="section-title">Experience</h2>
          <div className="glass mt-8 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <BriefcaseBusiness className="text-cyan-300" />
              <h3 className="font-display text-lg font-semibold">Development Intern - PG Robotics</h3>
            </div>
            <p className="mt-4 text-slate-300 light:text-slate-700">
              Worked on Micro:bit and robotics-based projects, focusing on practical implementation and hands-on
              problem-solving. Designed and demonstrated interactive projects, debugged hardware-software integration
              issues, and helped students understand core programming and electronics concepts through live sessions.
            </p>
          </div>
        </motion.section>

        <motion.section
          id="certifications"
          className="py-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <h2 className="section-title">Certifications</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {certifications.map((cert) => (
              <div key={cert} className="glass rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold">{cert}</h3>
                <p className="mt-2 text-sm text-slate-300 light:text-slate-700">
                  Verified completion certificate showcasing practical development knowledge.
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="py-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
        >
          <h2 className="section-title">Contact</h2>
          <p className="section-copy">Open to internships and full-time software engineering opportunities.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="glass rounded-2xl p-6">
              <div className="space-y-3 text-sm">
                <a href="mailto:navdeepsinghtadwal@gmail.com" className="flex items-center gap-3 hover:text-cyan-300">
                  <Mail size={16} /> navdeepsinghtadwal@gmail.com
                </a>
                <a href="https://linkedin.com/in/navdeep-singh-061825256/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-300">
                  <Linkedin size={16} /> linkedin.com/in/navdeep-singh
                </a>
                <a href="https://github.com/navdeep75557" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cyan-300">
                  <Github size={16} /> github.com/navdeep75557
                </a>
              </div>
            </div>

            <form onSubmit={handleContact} className="glass rounded-2xl p-6">
              <div className="space-y-4">
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full rounded-lg border border-white/15 bg-slate-900/50 px-4 py-2 outline-none transition focus:border-cyan-300 light:bg-white"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Your email"
                  required
                  className="w-full rounded-lg border border-white/15 bg-slate-900/50 px-4 py-2 outline-none transition focus:border-cyan-300 light:bg-white"
                />
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me about your opportunity"
                  rows={4}
                  required
                  className="w-full rounded-lg border border-white/15 bg-slate-900/50 px-4 py-2 outline-none transition focus:border-cyan-300 light:bg-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950"
                >
                  Send Message <ArrowRight size={16} />
                </button>
              </div>
            </form>
          </div>
        </motion.section>
      </main>
    </div>
  )
}
