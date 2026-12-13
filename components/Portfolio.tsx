"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { inView, motion, MotionConfig, useAnimate, useScroll, useTransform } from "motion/react";
import {
  ArrowDown,
  CalendarDays,
  ArrowUpRight,
  Download,
  Menu,
  X,
  Mail,
  Layers,
  Database,
  Brain,
  Palette,
  Cloud,
  Terminal,
  Code,
  Wrench,
  ExternalLink,
} from "lucide-react";
import portfolio from "@/content/portfolio.json";
import Stack from "./Stack";
import { useWheelScroll } from "./useWheelScroll";
import Script from "next/script";

const skillIcons: Record<string, typeof Code> = {
  Layers,
  Database,
  Brain,
  Palette,
  Cloud,
  Terminal,
  Code,
  Wrench,
};
function Github() {
  return (
    <svg viewBox="0 0 24 24" height="21" width="21" fill="currentColor" aria-hidden="true">
      <path d="M12 .8A11.4 11.4 0 0 0 8.4 23c.57.1.78-.25.78-.55v-2.1c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.7.08-.69.08-.69 1.14.08 1.75 1.18 1.75 1.18 1.02 1.74 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.53-.28-5.2-1.27-5.2-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.03 0 0 .96-.3 3.14 1.17a11 11 0 0 1 5.72 0c2.18-1.47 3.14-1.17 3.14-1.17.62 1.58.23 2.74.11 3.03a4.4 4.4 0 0 1 1.18 3.07c0 4.39-2.67 5.36-5.21 5.64.41.36.78 1.06.78 2.14v3.08c0 .3.21.66.79.55A11.4 11.4 0 0 0 12 .8Z" />
    </svg>
  );
}
function Social() {
  const c = contact;
  return (
    <div className="social">
      {c.github && (
        <a aria-label="GitHub" href={c.github}>
          <Github />
        </a>
      )}
      {c.linkedin && (
        <a aria-label="LinkedIn" href={c.linkedin}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.6A1.8 1.8 0 1 1 6.5 4a1.8 1.8 0 0 1 0 3.6ZM19 19h-3v-5c0-1.2 0-2.6-1.6-2.6S12.5 12.6 12.5 14v5h-3V9h2.9v1.4c.5-1 1.6-1.7 3-1.7 3.1 0 3.6 2.1 3.6 4.7Z" />
          </svg>
        </a>
      )}
      {c.email && (
        <a aria-label="Email" href={"mailto:" + c.email}>
          <Mail size={22} strokeWidth={1.7} />
        </a>
      )}
    </div>
  );
}

type Project = {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  details?: string[];
};

const { profile, skills, about, experience, contact, accent } = portfolio;
const projects: Project[] = portfolio.projects;
const nav = ["home", "projects", "about", "skills", "experience"];
const tools = [...new Set(skills.flatMap((s) => s.tools))];
const metrics = [
  { label: "Projects", number: projects.length },
  { label: "Case studies", number: projects.filter((project) => project.details?.length).length },
  { label: "Technologies", number: tools.length },
].filter((metric) => metric.number > 0);

function Projects() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article key={project.title} className="project-card">
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="tags">
            {project.technologies.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          {!!project.details?.length && (
            <details>
              <summary>Case study</summary>
              {project.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </details>
          )}
          {(project.github || project.live) && (
            <div className="project-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github />
                  GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  Live demo <ExternalLink size={16} />
                </a>
              )}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
const brandIcons: Record<string, string> = {
  React: "react",
  "Next.js": "nextjs",
  TypeScript: "typescript",
  "Tailwind CSS": "tailwindcss",
  "Node.js": "nodejs",
  PostgreSQL: "postgres",
  FastAPI: "fastapi",
  Redis: "redis",
  Python: "python",
  PyTorch: "pytorch",
  Figma: "figma",
  Git: "git",
  Docker: "docker",
  Vercel: "vercel",
};
function Tools() {
  if (tools.length < 2) return null;
  return (
    <div className="tool-strip" data-moment="marquee-row" data-moment-opts='{"speed":30,"gap":44}'>
      <ul className="mo-mq__track">
        {tools.map((t) => (
          <li key={t}>
            {brandIcons[t] && (
              <img
                loading="lazy"
                width="28"
                height="28"
                src={"/assets/icons/" + brandIcons[t] + ".svg"}
                alt=""
                className={["Next.js", "Vercel"].includes(t) ? "reverse-logo" : ""}
              />
            )}
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
function Mark() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
      <path
        fill="currentColor"
        d="M2 36V20a18 18 0 0 1 36 0v16h-8V20a10 10 0 1 0-20 0v16zM15 36V20a5 5 0 0 1 10 0v16z"
      />
    </svg>
  );
}

function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const footer = document.querySelector("footer");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const first = sections.find((section) => visible.has(section));
        if (footer && visible.has(footer)) setActive("contact");
        else if (first) setActive(first.id);
      },
      { rootMargin: "-120px 0px 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return active;
}

function useScrollReveals() {
  const [scope, animate] = useAnimate<HTMLElement>();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 901px)");
    const items = scope.current.querySelectorAll<HTMLElement>(
      ".block-section h2, .project-card, .about-text, .glass, .skill, .timeline > div, .contact-mail",
    );
    return inView(items, (element, entry) => {
      if (reduced.matches || entry.boundingClientRect.top < window.innerHeight * 0.25) return;
      const secondColumn =
        wide.matches &&
        element.matches(".project-card:nth-child(even), .skill:nth-child(even), .glass");
      animate(
        element,
        { opacity: [0.3, 1], transform: ["translateY(22px)", "translateY(0px)"] },
        { duration: 0.46, delay: secondColumn ? 0.065 : 0, ease: [0.22, 1, 0.36, 1] },
      );
    });
  }, [scope, animate]);

  return scope;
}

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioPage />
    </MotionConfig>
  );
}

function PortfolioPage() {
  const [menu, setMenu] = useState(false);
  useWheelScroll(menu);
  const active = useActiveSection();
  const main = useScrollReveals();
  const { scrollY, scrollYProgress } = useScroll({ trackContentSize: true });
  const stackOffset = useTransform(scrollY, [0, 850], [0, 68]);

  useEffect(() => {
    if (!menu) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        document.querySelector<HTMLButtonElement>(".menu")?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menu]);

  const rgb = [1, 3, 5]
    .map((i) => parseInt(accent.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  const dark = rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722 < 0.21;
  return (
    <div
      className="site"
      style={
        {
          "--accent": accent,
          "--highlight": dark ? "color-mix(in srgb, var(--accent), white 69%)" : accent,
          "--action": accent,
          "--action-ink": dark ? "#fff" : "#10110d",
        } as CSSProperties
      }
    >
      <Script
        src="/assets/portfolio.js"
        type="module"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <header className={"top nav nav-mega" + (menu ? " is-open" : "")}>
        <motion.div
          className="scroll-progress"
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
        />
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="brand" href="#top" onClick={() => setMenu(false)}>
            <Mark />
            <span>{profile.name}</span>
          </a>
          <nav className={"nav__links" + (menu ? " open" : "")} id="navigation" aria-label="Main">
            {nav.map((n) => (
              <a
                key={n}
                href={"#" + n}
                aria-current={active === n ? "location" : undefined}
                onClick={() => setMenu(false)}
                className={"nav__link " + (active === n ? "current" : "")}
              >
                {n[0].toUpperCase() + n.slice(1)}
              </a>
            ))}
          </nav>
          <div className="nav__actions">
            <a
              className="top-contact btn btn--secondary"
              href="#contact"
              aria-current={active === "contact" ? "location" : undefined}
              onClick={() => setMenu(false)}
            >
              Let’s talk <ArrowUpRight size={17} />
            </a>

            <button
              className="menu"
              aria-label="Toggle navigation"
              aria-controls="navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main ref={main} id="top">
        <section
          id="home"
          className="hero hero--triptych"
          data-nav
          data-enter=""
          aria-labelledby="hero-h"
        >
          <div className="wrap">
            <div className="hero-text hero__grid grid">
              <div className="identity span-3">
                {profile.status && (
                  <div className="status">
                    <span />
                    {profile.status}
                  </div>
                )}
                <h1 id="hero-h" className={profile.name.length > 15 ? "long-name" : ""}>
                  {profile.name}
                  <span className="accent">.</span>
                </h1>
              </div>
              <Stack offset={stackOffset} />
              <div className="intro hero__cta">
                {profile.role && <p className="role">{profile.role}</p>}
                {profile.bio && <p className="hero__lead">{profile.bio}</p>}
                <div className="btn-row actions">
                  <a className="btn btn--primary button" href="#projects">
                    View projects <ArrowDown size={17} />
                  </a>
                  {profile.resume && (
                    <a
                      className="btn btn--secondary button secondary"
                      href={profile.resume}
                      download
                    >
                      <Download size={17} /> Résumé
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="hero-foot">
              <Social />
              <a className="explore" href="#projects">
                <ArrowDown size={15} />
                Scroll to explore
              </a>
              {contact.email && (
                <a className="location email-address" href={"mailto:" + contact.email}>
                  {contact.email}
                </a>
              )}
            </div>
          </div>
        </section>
        <section className="section block-section projects" id="projects" data-nav>
          <div className="wrap">
            <h2>Projects</h2>
            <Projects />
          </div>
        </section>
        <section className="section block-section about" id="about" data-nav>
          <div className="wrap">
            <h2>About me</h2>
            <div className="about-grid">
              <div className="about-text">
                <p>{about}</p>
                {!!metrics.length && (
                  <div className="metrics" data-moment="counter-rolls">
                    {metrics.map(({ number, label }) => (
                      <div key={label}>
                        <span className="t-stat">{String(number).padStart(2, "0")}</span>
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="glass"
                data-visual=""
                data-fx="fluted-glass"
                data-fx-params='{"speed":0,"background":1,"ribWidth":17,"calm":0.05}'
                aria-hidden="true"
              >
                <Mark />
              </div>
            </div>
          </div>
        </section>
        <section className="section block-section skills" id="skills" data-nav>
          <div className="wrap">
            <h2>Technical skills</h2>
            <div className="skill-grid">
              {skills.map((s, i) => {
                const Icon = skillIcons[s.icon] || Code;
                return (
                  <div key={i} className="skill">
                    <Icon size={28} strokeWidth={1.55} className="accent" />
                    <h3>{s.category}</h3>
                    <p>{s.tools.join("  /  ")}</p>
                  </div>
                );
              })}
            </div>
            <Tools />
          </div>
        </section>
        <section className="section block-section experience" id="experience" data-nav>
          <div className="wrap">
            <h2>Experience &amp; education</h2>
            <div className="timeline">
              {experience.map((e, i) => (
                <div key={i}>
                  <span>
                    <CalendarDays size={18} />
                    {e.period}
                  </span>
                  <div>
                    <h3>{e.role}</h3>
                    <strong>{e.company}</strong>
                    {e.url && (
                      <a className="text-link" href={e.url}>
                        View credential <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                  <p>{e.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section block-section contact" id="contact" data-nav>
          <div className="wrap">
            <div className="closing__cta close--type">
              <h2>{contact.heading}</h2>
              {contact.email && (
                <a
                  className="btn btn--primary btn--xl contact-mail"
                  href={"mailto:" + contact.email}
                >
                  {contact.email}
                  <ArrowUpRight size={32} />
                </a>
              )}
              <Social />
            </div>
          </div>
        </section>
      </main>
      <footer className="footer--dark">
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a className="link" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
