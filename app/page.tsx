"use client";

import { FiArrowUpRight, FiMail, FiMapPin, FiExternalLink } from "react-icons/fi";
import styles from "./page.module.css";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";

const projects = [
  {
    title: "Atlas Design System",
    description:
      "Scaled a reusable component library powering React and Angular properties with a unified visual language and accessibility baked in.",
    impact: [
      "Cut new feature build time by 42%",
      "Added automated visual regression with Storybook + Chromatic",
    ],
    stack: ["React", "Angular", "Storybook", "TypeScript"],
    href: "https://example.com/design-system",
  },
  {
    title: "Realtime Analytics Dashboard",
    description:
      "Led the front-end for a streaming analytics suite handling 100k events/minute, featuring slot-based layouts and offline state reconciliation.",
    impact: [
      "P95 render time under 180ms",
      "Achieved 99.98% uptime with resilient WebSocket recovery",
    ],
    stack: ["Next.js", "RxJS", "Socket.io", "Tailwind"],
    href: "https://example.com/analytics",
  },
  {
    title: "CX Agent Workspace",
    description:
      "Delivered a task-oriented SPA used by 1k+ support agents, pairing React Query with NgRx micro-frontends for progressive enhancement.",
    impact: [
      "Raised CSAT by 18% through faster response tooling",
      "Reduced navigation time by 35% with contextual shortcuts",
    ],
    stack: ["React", "Angular", "NgRx", "React Query"],
    href: "https://example.com/cx-workspace",
  },
  {
    title: "Field Ops Progressive Web App",
    description:
      "Offline-first Angular PWA for field technicians with granular role security, biometric auth, and cross-platform packaging.",
    impact: [
      "Improved sync success to 99.6% in low-connectivity regions",
      "Cut training time by 25% with guided flows",
    ],
    stack: ["Angular", "Capacitor", "IndexedDB", "Sass"],
    href: "https://example.com/field-ops",
  },
];

const timeline = [
  {
    role: "Front-End Engineer",
    company: "OrbitScale",
    period: "2023 – Present",
    description:
      "Owning React and Angular feature squads, mentoring two developers, and shipping design system foundations across product surfaces.",
  },
  {
    role: "UI Engineer",
    company: "Signal Path",
    period: "2021 – 2023",
    description:
      "Built data-rich dashboards with Next.js and Angular micro-frontends, introducing CI-driven accessibility gates and performance budgets.",
  },
  {
    role: "Associate Front-End Engineer",
    company: "Freelance",
    period: "2020 – 2021",
    description:
      "Delivered bespoke marketing experiences and internal tools with React, Angular, and Firebase, focusing on iterative user collaboration.",
  },
];

const testimonials = [
  {
    quote:
      "Brings a rare blend of polish and pragmatism. Our React codebase feels calmer and faster thanks to the patterns introduced.",
    author: "Lena Ortiz · Director of Product Engineering",
  },
  {
    quote:
      "Translated complex Angular ideas into approachable widgets we ship weekly. Mentors with patience and deep empathy.",
    author: "Harish Patel · Staff Engineer",
  },
];

export default function HomePage() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.getElementById("angular-profile-root");
    if (!root) return;

    const initialize = () => {
      if ((window as any).bootstrapAngularProfile) {
        (window as any).bootstrapAngularProfile();
      }
    };

    if ((window as any).bootstrapAngularProfile) {
      initialize();
      return;
    }

    const handler = () => initialize();
    document.addEventListener("angular-profile-ready", handler, { once: true });

    return () => {
      document.removeEventListener("angular-profile-ready", handler);
    };
  }, []);

  return (
    <main className={styles.page}>
      <header className={`${styles.header}`}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className={styles.subheading}>
            Three years crafting performant, accessible experiences with React, Angular, and the ecosystems around them.
          </p>
          <h1 className={styles.headline}>
            Front-End Engineer crafting <span className={styles.highlightReact}>React</span> &{" "}
            <span className={styles.highlightAngular}>Angular</span> products users love.
          </h1>
          <div className={styles.ctaRow}>
            <Link href="mailto:hello@frontendcraft.dev" className={styles.primaryCta}>
              <FiMail /> Let&apos;s work together
            </Link>
            <Link href="#projects" className={styles.secondaryCta}>
              <FiArrowUpRight /> View selected work
            </Link>
            <span className={styles.secondaryCta}>
              <FiMapPin /> Remote · GMT-5
            </span>
          </div>
          <div className={styles.badgeWall}>
            <span className={styles.badge}>React 18</span>
            <span className={styles.badge}>Angular 17</span>
            <span className={styles.badge}>TypeScript</span>
            <span className={styles.badge}>Design Systems</span>
            <span className={styles.badge}>Micro-Frontends</span>
            <span className={styles.badge}>Component Testing</span>
          </div>
        </motion.div>
        <motion.div
          className={`${styles.glassPanel} ${styles.angularPanel}`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div id="angular-profile-root" className={styles.glassContent}>
            <noscript>
              Angular interactive widget requires JavaScript. Enable it to see a live breakdown of the Angular expertise.
            </noscript>
          </div>
        </motion.div>
      </header>

      <section className={styles.glassPanel}>
        <div className={styles.glassContent}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <div className={styles.timeline}>
            {timeline.map((item) => (
              <article key={item.company} className={styles.timelineItem}>
                <span className={styles.timelineIcon} />
                <div className={styles.timelineMeta}>
                  {item.period} · {item.company}
                </div>
                <div className={styles.timelineTitle}>{item.role}</div>
                <p className={styles.timelineDescription}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.gridTwo}>
        <div className={styles.glassPanel}>
          <div className={styles.glassContent}>
            <h2 className={styles.sectionTitle}>Technical Snapshot</h2>
            <div className={styles.skillMatrix}>
              <div className={styles.skillGroup}>
                <div className={styles.skillGroupHeader}>
                  React Engineering
                  <span className={styles.pill}>Primary</span>
                </div>
                <p className={styles.timelineDescription}>
                  Hooks architecture, React Query data orchestration, Suspense-driven flows, and high-impact performance tuning.
                </p>
                <div className={styles.skillTags}>
                  <span className={styles.skillTag}>Next.js</span>
                  <span className={styles.skillTag}>React Query</span>
                  <span className={styles.skillTag}>Storybook</span>
                  <span className={styles.skillTag}>Jest</span>
                  <span className={styles.skillTag}>Playwright</span>
                </div>
              </div>
              <div className={styles.skillGroup}>
                <div className={styles.skillGroupHeader}>
                  Angular Craft
                  <span className={styles.pill}>Advanced</span>
                </div>
                <p className={styles.timelineDescription}>
                  Signals-based state management, standalone components, and NgRx/Component Store for mission-critical Angular apps.
                </p>
                <div className={styles.skillTags}>
                  <span className={styles.skillTag}>Standalone APIs</span>
                  <span className={styles.skillTag}>RxJS</span>
                  <span className={styles.skillTag}>NgRx</span>
                  <span className={styles.skillTag}>Jasmine/Karma</span>
                  <span className={styles.skillTag}>Angular Material</span>
                </div>
              </div>
              <div className={styles.skillGroup}>
                <div className={styles.skillGroupHeader}>
                  Delivery & Collaboration
                  <span className={styles.pill}>Team Lead</span>
                </div>
                <p className={styles.timelineDescription}>
                  Accessible-first delivery, CI/CD automation, product discovery with designers, and stakeholder-ready storytelling.
                </p>
                <div className={styles.skillTags}>
                  <span className={styles.skillTag}>Design Systems</span>
                  <span className={styles.skillTag}>A11y Audits</span>
                  <span className={styles.skillTag}>Figma</span>
                  <span className={styles.skillTag}>User Testing</span>
                  <span className={styles.skillTag}>Leadership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.glassPanel}>
          <div className={styles.glassContent}>
            <h2 className={styles.sectionTitle}>Testimonials</h2>
            <div className={styles.testimonials}>
              {testimonials.map((testimonial) => (
                <div key={testimonial.author} className={styles.testimonialCard}>
                  <p className={styles.testimonialQuote}>&ldquo;{testimonial.quote}&rdquo;</p>
                  <p className={styles.testimonialAuthor}>{testimonial.author}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.glassPanel}>
        <div className={styles.glassContent}>
          <h2 className={styles.sectionTitle}>Selected Projects</h2>
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <article key={project.title} className={styles.projectCard}>
                <div>
                  <div className={styles.projectTitle}>{project.title}</div>
                  <p className={styles.projectDescription}>{project.description}</p>
                  <ul className={styles.projectDescription}>
                    {project.impact.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.projectStack}>
                  {project.stack.map((tech) => (
                    <span key={tech} className={styles.stackTag}>
                      {tech}
                    </span>
                  ))}
                </div>
                <Link href={project.href} className={styles.secondaryCta}>
                  <FiExternalLink /> See case study
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaPanel}>
        <h2>Let&apos;s build the next launch together</h2>
        <p>
          I translate ideas into production-grade experiences, balancing React and Angular ecosystems with meticulous DX care.
        </p>
        <Link href="mailto:hello@frontendcraft.dev" className={styles.primaryCta}>
          <FiMail /> Schedule a discovery call
        </Link>
      </section>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} Front-End Engineer · React & Angular Specialist
      </footer>
    </main>
  );
}
