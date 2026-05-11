"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Blocks,
  Settings,
  Smartphone,
  Users,
  Lightbulb,
  ArrowRight
} from "lucide-react";

export default function Home() {

  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
    return () => { obs.disconnect(); };
  }, []);

  return (
    <>
      {/* ══════════════════════ HERO ══════════════════════ */}
      <section className="hero-section">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 80% 20%, rgba(232,201,126,0.08) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 10% 80%, rgba(196,96,58,0.06) 0%, transparent 70%)",
          }}
        />

        {/* available badge */}
        <div style={{ width: "fit-content" }}>
          <div className="hero-badge">
            <span className="pulse-dot" />
            Available for new projects
          </div>
        </div>

        {/* headline */}
        <h1 className="hero-heading">
          I design{" "}
          <em style={{
            fontFamily: "'Instrument Serif', serif",
            fontStyle: "italic",
            color: "var(--accent)",
            fontWeight: 400,
          }}>
            experiences
          </em>
          <br />
          people actually love.
        </h1>

        {/* bottom row */}
        <div className="hero-bottom-row">
          <p className="hero-desc-text">
            <strong style={{ color: "var(--white)", fontWeight: 500 }}>Senior Product Designer</strong>{" "}
            helping startups turn user pain points into products that grow.
            Based in Karachi — working globally.
          </p>
          <div className="hero-actions-row">
            <Link href="#work" className="btn-primary">
              View my work
            </Link>
            <a href="mailto:aliturab4vu@gmail.com" className="btn-ghost">
              Get in touch
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        {/* stats */}
        <div className="hero-stats-row">
          {[
            { num: "6+", label: "Years designing" },
            { num: "3", label: "Enterprise validations" },
            { num: "+25%", label: "Avg. onboarding lift" },
            { num: "3", label: "Companies shaped" },
          ].map(({ num, label }) => (
            <div key={label} className="hero-stat-item">
              <div className="hero-stat-num">{num}</div>
              <div className="hero-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════ MARQUEE ══════════════════════ */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[
            "UX Research","Product Design","Interaction Design","Information Architecture",
            "Design Systems","Prototyping","Wireframing","Usability Testing",
            "B2B SaaS Design","AI Product Design","Conversion Optimization",
            "Design Strategy","User Journey Mapping",
            "UX Research","Product Design","Interaction Design","Information Architecture",
            "Design Systems","Prototyping","Wireframing","Usability Testing",
            "B2B SaaS Design","AI Product Design","Conversion Optimization",
            "Design Strategy","User Journey Mapping",
          ].map((item, i) => (
            <div key={i} className="marquee-item">
              {item}
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)", display: "inline-block", flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════ WORK ══════════════════════ */}
      <section id="work" className="section-pad">

        <div className="work-header reveal">
          <div>
            <div className="section-label">
              <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
              Selected Work
            </div>
            <h2 className="section-heading">
              Projects that<br />
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontWeight: 400 }}>moved the needle</em>
            </h2>
          </div>
          <p className="work-header-desc">
            Every project starts with a real problem and ends with measurable impact.
          </p>
        </div>

        {/* Featured card */}
        <Link href="/greetr" className="case-card reveal">
          <div className="case-info">
            <div className="case-meta">
              {["Featured Case Study", "End-to-End UX/UI", "2022–2023"].map((t, i) => (
                <span key={t} className={`case-tag${i === 0 ? " featured" : ""}`}>{t}</span>
              ))}
            </div>
            <h3>Greetr — Hiring, Reimagined.</h3>
            <p>
              A dual-sided PWA that fixed the broken hiring experience — for candidates who felt invisible and recruiters who were overwhelmed. 3 enterprise validations: Capital One, Zylo, Inno.
            </p>
            <div className="case-metrics">
              {[
                { val: "+15%", desc: "User engagement" },
                { val: "+25%", desc: "Onboarding completion" },
                { val: "3", desc: "Enterprise clients" },
              ].map(({ val, desc }) => (
                <div key={desc} className="case-metric">
                  <div className="val">{val}</div>
                  <div className="desc">{desc}</div>
                </div>
              ))}
            </div>
            <div className="case-link">
              View case study
              <span className="arrow"><ArrowRight size={14} /></span>
            </div>
          </div>

          <div className="case-visual">
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(232,201,126,0.1), transparent 70%)" }} />
            <img
              src="/greetr-mockup.png"
              alt="Greetr Mockup"
              style={{ position: "relative", width: "100%", maxWidth: 480, height: "auto", objectFit: "contain", zIndex: 2, padding: "24px" }}
            />
          </div>
        </Link>
      </section>

      {/* ══════════════════════ ABOUT ══════════════════════ */}
      <section id="about" className="section-pad about-bg">
        <div className="about-grid">

          <div className="reveal">
            <div className="section-label">
              <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
              About me
            </div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px,4vw,52px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, marginBottom: 28 }}>
              Weekdays for the grind —{" "}
              <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "var(--accent)", fontWeight: 400 }}>weekends for the vision.</em>
            </h2>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.9, marginBottom: 16 }}>
              From Monday to Friday you'll find me immersed in the world of design, shaping and refining digital experiences. Every pixel and interaction must be on point.
            </p>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.9, marginBottom: 16 }}>
              I'm a <strong style={{ color: "var(--white)", fontWeight: 500 }}>Senior Product Designer</strong> with 6+ years turning complex problems into products people actually love. Specialised in B2B SaaS, hiring tech, and platforms with two-sided user models.
            </p>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.9 }}>
              Certified in Interaction Design from <strong style={{ color: "var(--white)", fontWeight: 500 }}>The Interaction Design Foundation</strong>. BS in Information Technology from Virtual University of Pakistan.
            </p>
            <div className="about-links">
              {[
                { label: "LinkedIn", href: "https://www.linkedin.com/in/aaliturab/" },
                { label: "Behance", href: "https://www.behance.net/aliturab" },
                { label: "Email me", href: "mailto:aliturab4vu@gmail.com" },
              ].map(({ label, href }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="social-link">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div className="reveal">
            {[
              {
                role: "Senior Product Designer",
                period: "Jul 2023 – Present",
                company: "LathranSoft · Ohio, USA (Remote)",
                desc: "As a Senior Product Designer, I lead product design initiatives across LathranSoft's portfolio, driving innovation, user engagement, and creating seamless user experiences. My focus is on delivering impactful design solutions that align with business and user goals.",
              },
              {
                role: "Product Designer",
                period: "Oct 2022 – Mar 2023",
                company: "Greetr · USA (Remote)",
                desc: "I was responsible for creating intuitive, user-friendly interfaces that enhanced the candidate experience. One of the most challenging yet rewarding projects was integrating a Chrome extension to capture LinkedIn users, ensuring seamless interaction between the browser and platform.",
              },
              {
                role: "User Experience Designer",
                period: "Jul 2019 – Jul 2020",
                company: "Sudoware · Karachi PK",
                desc: "As a User Experience Designer at Sudoware, I contributed to creating intuitive and engaging designs that streamlined workflows for customers. I worked closely with product management, developers, and QA teams to translate requirements into functional, user-friendly designs.",
              },
            ].map(({ role, period, company, desc }) => (
              <div key={role} className="exp-item">
                <div className="exp-header">
                  <span className="exp-role">{role}</span>
                  <span className="exp-period">{period}</span>
                </div>
                <div className="exp-company">{company}</div>
                <div className="exp-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════ SKILLS ══════════════════════ */}
      <section id="skills" className="section-pad">
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div className="section-label">
            <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
            Capabilities
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
            What I bring to the table
          </h2>
        </div>

        <div className="skills-grid">
          {[
            { icon: Search,     title: "UX Research",             desc: "User interviews, UX surveys, journey mapping, persona development. I build empathy before pixels." },
            { icon: Blocks,     title: "Product Design",           desc: "End-to-end ownership from discovery to handoff. Low-fi wireframes, hi-fi UI, interactive prototypes." },
            { icon: Settings,   title: "Design Systems",           desc: "Scalable, cohesive component libraries in Figma that keep teams aligned and shipping fast." },
            { icon: Smartphone, title: "Multi-Surface Design",     desc: "PWAs, web dashboards, browser extensions, mobile-first. I think in systems, not screens." },
            { icon: Users,      title: "Cross-functional Collab",  desc: "Working with engineering, product, and business to align on goals and ship with precision." },
            { icon: Lightbulb,  title: "Innovation & Exploration", desc: "Constant curiosity. I stay ahead of design trends and emerging tools including AI-powered workflows." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="skill-block reveal">
              <div className="skill-icon"><Icon size={22} /></div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        <div className="reveal tools-row">
          {[
            { name: "Figma",        icon: "/tools/figma.svg" },
            { name: "Framer",       icon: "/tools/framer.svg" },
            { name: "Miro",         icon: "/tools/miro.svg" },
            { name: "UX Pilot",     icon: "/tools/ux-pilot.png" },
            { name: "Stitch",       icon: "/tools/google.svg" },
            { name: "FigJam",       icon: "/tools/figma.svg" },
            { name: "Midjourney",   icon: "/tools/midjourney.jpeg" },
            { name: "Claude",       icon: "/tools/claude.png" },
            { name: "Hotjar",       icon: "/tools/hotjar.svg" },
            { name: "G-Analytics",  icon: "/tools/g-analytics.svg" },
            { name: "User testing", icon: "/tools/user-testing.svg" },
            { name: "Loom",         icon: "/tools/loom.svg" },
            { name: "Notion",       icon: "/tools/notion.svg" },
            { name: "Clickup",      icon: "/tools/clickup.svg" },
          ].map(({ name, icon }) => (
            <span key={name} className="tool-chip">
              <img src={icon} alt={name} width={14} height={14} style={{ opacity: 0.7, flexShrink: 0 }} />
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* ══════════════════════ TESTIMONIALS ══════════════════════ */}
      <section className="section-pad about-bg">
        <div className="reveal" style={{ marginBottom: 64 }}>
          <div className="section-label">
            <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
            Social Proof
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px,4vw,56px)", fontWeight: 800, letterSpacing: "-0.03em" }}>
            What people say
          </h2>
        </div>

        <div className="testi-grid">
          {[
            {
              quote: "Ali Turab is an excellent UX designer. I've worked with Ali for several years and numerous projects. He is strong in ideation, workflow, visual design, and collaboration with development teams. He quickly understands requirements, iterates effectively, and often brings unexpected high-quality improvements. I highly recommend Ali!",
              name: "Tracy Adams",
              role: "Software All Rounder",
            },
            {
              quote: "Ali understands product thinking really well. His UI/UX approach is clean, modern, and user-focused. He quickly translates ideas into strong design solutions and works smoothly with product and engineering teams.",
              name: "T. Jafri",
              role: "Founder, StringsPay",
            },
          ].map(({ quote, name, role }) => (
            <div key={name} className="reveal testi-card">
              <p className="testi-quote">"{quote}"</p>
              <div className="testi-person">
                <div className="testi-avatar">{name[0]}</div>
                <div>
                  <div className="testi-name">{name}</div>
                  <div className="testi-role">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════ CTA ══════════════════════ */}
      <section className="cta-section">
        <div className="reveal">
          <div className="section-label" style={{ justifyContent: "center" }}>
            <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
            Get in touch
            <span style={{ width: 32, height: 1, background: "var(--accent)", display: "inline-block" }} />
          </div>
          <h2>
            Let's build something{" "}
            <em style={{ fontFamily: "'Instrument Serif', serif", fontStyle: "italic", color: "var(--accent)", fontWeight: 400 }}>
              worth remembering.
            </em>
          </h2>
          <p>
            Currently available for full-time roles and select freelance projects. If you're building something worth caring about, let's talk.
          </p>
          <div className="cta-actions">
            <a href="mailto:aliturab4vu@gmail.com" className="btn-primary">
              aliturab4vu@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/aaliturab/" target="_blank" rel="noreferrer" className="btn-ghost">
              LinkedIn
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
