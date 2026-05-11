"use client";

import { useEffect } from "react";
import {
  UserX, BriefcaseBusiness, Smartphone, Monitor, Blocks,
  Brain, Ruler, Clapperboard, RefreshCcw, Settings2,
} from "lucide-react";

export default function GreetrPage() {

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
      {/* ══ HERO ══ */}
      <div className="cs-hero">
        <div className="cs-hero-bg" />
        <div className="cs-hero-grid" />

        <div className="cs-eyebrow">
          <span className="cs-company">Greetr</span>
          <span className="cs-slash">/</span>
          <span>Senior Product Designer · LathranSoft · 2022–2023</span>
        </div>

        <h1>
          Hiring,<br />
          <em>Reimagined.</em>
        </h1>

        <p className="cs-tagline">
          A dual-sided PWA that fixed the broken hiring experience —
          for <strong>candidates who felt invisible</strong> and{" "}
          <strong>recruiters who were overwhelmed</strong>.
          Three enterprise validations. One sole designer.
        </p>

        <div className="cs-meta-bar">
          {[
            { label: "Role", val: "Sole UX/UI Designer" },
            { label: "Duration", val: "6 months" },
            { label: "Surfaces", val: "PWA · Portal · Extension" },
            { label: "Tools", val: "Figma · Miro" },
            { label: "Engagement lift", val: "+15%", accent: true },
            { label: "Onboarding lift", val: "+25%", accent: true },
          ].map(({ label, val, accent }) => (
            <div className="cs-meta-item" key={label}>
              <div className="cs-meta-label">{label}</div>
              <div className={`cs-meta-val${accent ? " accent" : ""}`}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ BODY ══ */}
      <div className="cs-body">

        {/* 01 PROBLEM */}
        <div className="cs-section reveal">
          <div className="cs-section-num">01 — The Problem</div>
          <h2>Hiring was broken<br />on <em>both sides.</em></h2>

          <div className="problem-grid">
            <div className="problem-card">
              <div className="problem-card-icon"><UserX size={28} /></div>
              <h3>Candidates were frustrated</h3>
              <ul>
                <li>Impersonal, one-sided process with zero transparency</li>
                <li>"Black box" hiring — no visibility into where they stood</li>
                <li>Applications felt like shouting into the void</li>
                <li>No sense of team, culture, or real role expectations</li>
                <li>ATS systems felt cold and transactional</li>
              </ul>
            </div>
            <div className="problem-card">
              <div className="problem-card-icon"><BriefcaseBusiness size={28} /></div>
              <h3>Recruiters were overwhelmed</h3>
              <ul>
                <li>Managing hundreds of candidates with limited tools</li>
                <li>Unable to create meaningful interactions at scale</li>
                <li>Difficult to differentiate their company from competitors</li>
                <li>No way to "sell" the role and culture beyond a job description</li>
                <li>Existing ATS integrations were clunky and workflow-breaking</li>
              </ul>
            </div>
          </div>

          <div className="stats-row">
            {[
              { big: "90%", desc: "of Fortune 500 applicants drop out due to a frustrating application process", source: "SF State University Research" },
              { big: "80%", desc: "Typical candidate drop-off rate across most hiring pipelines", source: "Glassdoor" },
              { big: "48%", desc: "of candidates drop out specifically due to a complicated ATS experience", source: "Potentialpark" },
            ].map(({ big, desc, source }) => (
              <div className="stat-card" key={big}>
                <div className="big">{big}</div>
                <div className="desc">{desc}</div>
                <div className="source">{source}</div>
              </div>
            ))}
          </div>

          <div className="cs-blockquote">
            <p>"It's competitive out there. It's a basic economic equation of supply and demand, where demand is high for really good candidates — we almost always have to overpay."</p>
            <cite>— VP, Head of Talent · Health Insurance Startup</cite>
          </div>
        </div>

        {/* 02 PROCESS */}
        <div className="cs-section reveal">
          <div className="cs-section-num">02 — The Process</div>
          <h2>From chaos to clarity<br />in <em>six months.</em></h2>

          <div className="process-timeline">
            {[
              {
                num: "01", title: "Discovery & Problem Framing",
                body: "Reviewed pitch research, user interviews, and competitive landscape. Defined two distinct user archetypes: Jessie (software engineer candidate) and Gary (recruiter). Mapped their complete emotional journeys to identify where the experience broke down most painfully.",
                tags: ["User Interviews", "Persona Mapping", "Journey Mapping", "Miro"],
              },
              {
                num: "02", title: "Information Architecture & User Flows",
                body: "Designed complete IA for three surfaces simultaneously — the candidate PWA, the recruiter portal, and the Chrome extension. The trickiest challenge: ensuring all three felt like one coherent system despite serving completely different user mental models.",
                tags: ["Information Architecture", "User Flow Diagrams", "Sitemap", "Miro"],
              },
              {
                num: "03", title: "Wireframing & Concept Exploration",
                body: "Created low-fidelity wireframes to rapidly test layout hypotheses. For the candidate PWA, explored how to present real-time hiring stage updates in a way that felt human rather than mechanical. Multiple rounds of internal feedback before moving to high-fidelity.",
                tags: ["Lo-fi Wireframes", "Rapid Prototyping", "Design Critique", "Figma"],
              },
              {
                num: "04", title: "High-Fidelity UI Design",
                body: "Built the full visual design system in Figma — typography, color system, component library, and motion principles. The candidate PWA used a warm, personal visual language while the recruiter portal used a clean, data-forward dashboard aesthetic. Both shared the same Greetr brand DNA.",
                tags: ["Design System", "Component Library", "Visual Design", "Figma"],
              },
              {
                num: "05", title: "Chrome Extension — The Hardest Design Problem",
                body: "The extension captured LinkedIn candidate profiles directly into Greetr's recruiter workflow. The challenge: fitting a meaningful, actionable UI into a 280px popup without overwhelming the recruiter or disrupting their LinkedIn browsing context. Designed a one-tap capture flow that auto-filled candidate data and sent a Greetr invite — all without leaving LinkedIn.",
                tags: ["Chrome Extension UI", "Micro-interactions", "Constrained Design", "Figma"],
              },
              {
                num: "06", title: "Prototyping, Testing & Iteration",
                body: "Built interactive prototypes in Figma for usability testing. Key insight: candidates wanted more emotional reassurance at each stage — not just status updates — while recruiters wanted faster ways to send personalized messages. Iterated on both based on direct feedback before engineering handoff.",
                tags: ["Interactive Prototyping", "Usability Testing", "Design Iteration", "Figma"],
              },
            ].map(({ num, title, body, tags }) => (
              <div className="process-step" key={num}>
                <div className="step-num">{num}</div>
                <div className="step-content">
                  <h4>{title}</h4>
                  <p>{body}</p>
                  <div className="step-tags">
                    {tags.map((t) => <span className="step-tag" key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 03 DESIGN */}
        <div className="cs-section reveal">
          <div className="cs-section-num">03 — The Design</div>
          <h2>Three surfaces.<br /><em>One experience.</em></h2>

          <div className="surfaces-grid">
            <div className="surface-card">
              <div className="surface-badge">Candidate PWA</div>
              <div className="surface-icon"><Smartphone size={24} /></div>
              <h3>Progressive Web App</h3>
              <ul>
                <li>Real-time hiring stage tracker with milestone celebrations</li>
                <li>Personalized video messages from the hiring team</li>
                <li>Company culture content — team photos, tech stack, values</li>
                <li>Direct messaging with the recruiter</li>
                <li>Mobile-first, installable on home screen</li>
              </ul>
            </div>
            <div className="surface-card">
              <div className="surface-badge">Recruiter Portal</div>
              <div className="surface-icon"><Monitor size={24} /></div>
              <h3>Web Dashboard</h3>
              <ul>
                <li>Full candidate pipeline with stage management</li>
                <li>Curated content module builder for company branding</li>
                <li>In-app video recording and messaging tools</li>
                <li>ATS integration for seamless workflow sync</li>
                <li>Candidate engagement analytics and drop-off tracking</li>
              </ul>
            </div>
            <div className="surface-card">
              <div className="surface-badge">Chrome Extension</div>
              <div className="surface-icon"><Blocks size={24} /></div>
              <h3>LinkedIn Integration</h3>
              <ul>
                <li>One-click LinkedIn profile capture into Greetr</li>
                <li>Auto-populated candidate data (name, role, company)</li>
                <li>Instant Greetr invite sent without leaving LinkedIn</li>
                <li>280px constrained popup — maximum action, minimum friction</li>
                <li>Status indicator: already in pipeline check</li>
              </ul>
            </div>
          </div>

          {/* Surface 1: Candidate PWA */}
          <div className="design-feature">
            <div className="design-feature-label">Surface 1 of 3</div>
            <h3>Candidate PWA</h3>
            <p>Making candidates feel like people, not numbers. Real-time hiring progress, personalized recruiter video messages, and rich company content — turning the cold ATS experience into something that actually felt human.</p>
            <div className="screen-showcase">
              <div className="screen-row">
                <div className="phone-mock">
                  <img src="/greetr-mobile.png" alt="Greetr Mobile UI" />
                </div>
                <div className="screen-desc-col">
                  <div className="screen-desc-label">Key design decisions</div>
                  <div className="screen-decisions">
                    {[
                      { title: "Human-first status updates", desc: "Each stage comes with context and next steps — not just a status badge. Candidates know what's happening and why.", active: true },
                      { title: "Recruiter video messages", desc: "The biggest unlock. Replacing generic status emails with personal video from a real human completely changed how candidates felt about the process.", active: false },
                      { title: "Culture content module", desc: "Team photos, tech stack, values — curated by the recruiter. Candidates get a real feel for the company before the interview.", active: false },
                    ].map(({ title, desc, active }) => (
                      <div key={title} className={`decision-item${active ? " active" : ""}`}>
                        <div className="decision-title">{title}</div>
                        <div className="decision-desc">{desc}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Surface 2: Recruiter Portal */}
          <div className="design-feature">
            <div className="design-feature-label">Surface 2 of 3</div>
            <h3>Recruiter Portal</h3>
            <p>Power tools for the person behind the pipeline. The recruiter dashboard gave hiring managers a full-picture view of their candidate pipeline — who's where, who's gone quiet, and what content they've engaged with.</p>
            <div className="screen-showcase">
              <div className="dash-mock" style={{ minHeight: 360 }}>
                <div className="dash-topbar">
                  <div className="dash-dot" style={{ background: "#ff5f57" }} />
                  <div className="dash-dot" style={{ background: "#febc2e" }} />
                  <div className="dash-dot" style={{ background: "#28c840" }} />
                  <div style={{ marginLeft: 8, fontSize: 9, color: "var(--muted)" }}>app.greetr.io/portal</div>
                  <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
                    {["Dashboard", "Pipeline", "Analytics"].map((t) => (
                      <div className={`dash-tab${t === "Pipeline" ? " active" : ""}`} key={t}>{t}</div>
                    ))}
                  </div>
                </div>
                <div className="dash-body">
                  <div className="dash-sidebar">
                    <div style={{ fontSize: 8, fontWeight: 700, fontFamily: "'Syne',sans-serif", letterSpacing: "0.05em", color: "var(--muted)", marginBottom: 12 }}>WORKSPACE</div>
                    {["Pipeline", "Candidates", "Content", "Messages", "Analytics", "ATS Sync"].map((item) => (
                      <div className={`dash-sidebar-item${item === "Pipeline" ? " active" : ""}`} key={item}>
                        <div className="dash-sidebar-dot" />{item}
                      </div>
                    ))}
                  </div>
                  <div className="dash-main">
                    <div className="dash-pipeline-title">
                      Active Pipeline
                      <div className="dash-add-btn">+ Add Candidate</div>
                    </div>
                    {[
                      { init: "JC", name: "Jessie Chen", role: "Software Engineer · 2h ago", badge: "interview", stage: "Interview", grad: "linear-gradient(135deg,var(--accent),var(--accent2))" },
                      { init: "AK", name: "Amir Khan", role: "Full Stack Dev · 1d ago", badge: "screen", stage: "Screening", grad: "linear-gradient(135deg,#60a5fa,#3b82f6)" },
                      { init: "SR", name: "Sofia Reyes", role: "Backend Engineer · 6 msgs", badge: "offer", stage: "Offer Sent", grad: "linear-gradient(135deg,#f472b6,#ec4899)" },
                      { init: "ML", name: "Marcus Lee", role: "Frontend Lead · New", badge: "screen", stage: "Applied", grad: "linear-gradient(135deg,#a78bfa,#7c3aed)" },
                    ].map(({ init, name, role, badge, stage, grad }) => (
                      <div className="dash-candidate-row" key={name}>
                        <div className="dash-avatar" style={{ background: grad }}>{init}</div>
                        <div className="dash-cand-info">
                          <div className="dash-cand-name">{name}</div>
                          <div className="dash-cand-role">{role}</div>
                        </div>
                        <div className={`dash-stage-badge ${badge}`}>{stage}</div>
                      </div>
                    ))}
                    <div className="dash-funnel">
                      <div className="dash-funnel-title">Pipeline overview</div>
                      {[
                        { label: "Applied", width: "100%", count: 18 },
                        { label: "Screening", width: "50%", count: 9 },
                        { label: "Interview", width: "28%", count: 5 },
                        { label: "Offer", width: "11%", count: 2 },
                      ].map(({ label, width, count }) => (
                        <div className="funnel-row" key={label}>
                          <div className="funnel-label">{label}</div>
                          <div className="funnel-bar-track"><div className="funnel-bar-fill" style={{ width }} /></div>
                          <div className="funnel-count">{count}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Surface 3: Chrome Extension */}
          <div className="design-feature">
            <div className="design-feature-label">Surface 3 of 3 — The hardest design challenge</div>
            <h3>Chrome Extension</h3>
            <p>A 280px Chrome popup had to detect the LinkedIn profile being viewed, pull candidate data, and let the recruiter send a Greetr invite — all without breaking their browsing flow. Every pixel had to earn its place.</p>
            <div className="screen-showcase">
              <div className="screen-row screen-row-center">
                <div className="ext-mock">
                  <div className="ext-header">
                    <div className="ext-logo">G</div>
                    <div className="ext-name">Greetr</div>
                    <div className="ext-sub">LinkedIn Capture</div>
                  </div>
                  <div className="ext-body">
                    <div className="ext-profile">
                      <div className="ext-pfp">JC</div>
                      <div>
                        <div className="ext-pname">Jessie Chen</div>
                        <div className="ext-prole">Software Engineer · San Francisco</div>
                        <div className="ext-in-icon">in LinkedIn</div>
                      </div>
                    </div>
                    <div className="ext-field"><div className="ext-field-label">Role targeting</div><div className="ext-field-val">Software Engineer</div></div>
                    <div className="ext-field"><div className="ext-field-label">Job opening</div><div className="ext-field-val">Frontend Lead · Greetr</div></div>
                    <div className="ext-status new">
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "currentColor", flexShrink: 0 }} />
                      Not in pipeline
                    </div>
                    <div className="ext-cta">✓ Add to Pipeline &amp; Send Greetr</div>
                    <div className="ext-cta-note">Sends invite without leaving LinkedIn</div>
                  </div>
                </div>
                <div className="ext-desc-col">
                  <div className="screen-desc-label">The constraint challenge</div>
                  <p className="ext-desc-text">The Chrome extension was the most technically constrained design problem on the project — and where some of the best work happened.</p>
                  <p className="ext-desc-text">When you can't rely on space or multiple steps, you're forced to ruthlessly prioritize. <em className="ext-desc-em">What is the one thing that needs to happen?</em> That question forces you to understand your user's job-to-be-done at a cellular level.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 04 CONTRIBUTION */}
        <div className="cs-section reveal">
          <div className="cs-section-num">04 — My Contribution</div>
          <h2>What I owned,<br /><em>end to end.</em></h2>
          <div className="contrib-grid">
            {[
              { num: "01", title: "Candidate PWA — Full UX/UI", desc: "Designed the complete candidate-facing Progressive Web App from scratch — information architecture, user flows, wireframes, high-fidelity screens, and interactive prototypes. Built the visual language that made the experience feel warm and human rather than transactional." },
              { num: "02", title: "Recruiter Portal — Full UX/UI", desc: "Owned end-to-end design of the recruiter dashboard — candidate pipeline management, content module builder, analytics views, and ATS integration flows. Designed for speed: a recruiter had to be able to action their full pipeline in minutes, not hours." },
              { num: "03", title: "Chrome Extension Design", desc: "Designed the LinkedIn capture extension entirely — the most technically constrained design challenge on the project. Created a one-tap capture flow that auto-populated candidate data and sent a Greetr invite without the recruiter ever leaving LinkedIn." },
              { num: "04", title: "Design System & Brand Cohesion", desc: "Built a unified design system in Figma covering all three surfaces — shared typography, color system, component library, and interaction patterns. Ensured that despite serving wildly different user needs, all three surfaces felt unmistakably like one product." },
            ].map(({ num, title, desc }) => (
              <div className="contrib-card" key={num}>
                <div className="contrib-num">{num}</div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 05 OUTCOMES */}
        <div className="cs-section reveal">
          <div className="cs-section-num">05 — Outcomes</div>
          <h2>Numbers that<br /><em>tell the story.</em></h2>
          <div className="outcomes-row">
            {[
              { num: "+15%", desc: "Increase in user engagement post-launch" },
              { num: "+25%", desc: "Increase in onboarding completion rate" },
              { num: "3", desc: "Enterprise companies validated — Capital One, Zylo, Inno" },
              { num: "6mo", desc: "From zero to launched product across all three surfaces" },
            ].map(({ num, desc }) => (
              <div className="outcome-card" key={num}>
                <div className="outcome-num">{num}</div>
                <div className="outcome-desc">{desc}</div>
              </div>
            ))}
          </div>
          <div className="testimonials-cs">
            {[
              { q: "I really want to see that thing built. I'd buy it.", name: "Rich", role: "Head of Talent" },
              { q: "It would definitely get the candidate more hyped and more excited about the role.", name: "Losalind", role: "Lead Talent Acquisition Partner" },
              { q: "Seeing the profiles of the people I've interacted with is super helpful.", name: "Noah", role: "Engineer (candidate)" },
            ].map(({ q, name, role }) => (
              <div className="testi-cs" key={name}>
                <div className="testi-cs-q">"{q}"</div>
                <div className="testi-cs-person">
                  <div className="testi-cs-avatar">{name[0]}</div>
                  <div>
                    <div className="testi-cs-name">{name}</div>
                    <div className="testi-cs-role">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 06 LESSONS */}
        <div className="cs-section reveal">
          <div className="cs-section-num">06 — Lessons Learned</div>
          <h2>What this project<br /><em>taught me.</em></h2>
          <div className="lessons-grid">
            {[
              { icon: <Brain size={22} />, title: "Designing for two mental models simultaneously is a different skill", body: "Candidates and recruiters use the same product but think about it in completely opposite ways. Candidates want reassurance, transparency, and human connection. Recruiters want speed, control, and data. Every component I designed had an equivalent on the other side." },
              { icon: <Ruler size={22} />, title: "Constraints are the most creative forcing function", body: "The Chrome extension — 280px wide, one interaction, zero context-switching allowed — was the hardest design problem on the project and also where I did some of my best work. When you can't rely on space or multiple steps, you're forced to ruthlessly prioritize." },
              { icon: <Clapperboard size={22} />, title: "Video and human presence transforms B2B products", body: "Replacing a generic status email with a personal video from a real human completely changed how candidates felt about the process. In B2B products, the human element is almost always the feature people remember — not the dashboard, not the analytics. The warmth is the product." },
              { icon: <RefreshCcw size={22} />, title: "Ship early, learn fast, protect the vision", body: "Early feedback from Capital One, Zylo, and Inno showed our core hypothesis was right — but also revealed features we'd deprioritized that users immediately asked for. The lesson: launch something real as fast as possible, but don't mistake user excitement for validation of every design decision." },
              { icon: <Settings2 size={22} />, title: "ATS integration is a UX problem, not just an engineering one", body: "Designing around existing recruiter workflows showed me how deeply embedded tools shape user behavior. You can't design as if users are starting fresh. You have to meet them where their muscle memory already lives, then gradually expand what's possible." },
            ].map(({ icon, title, body }) => (
              <div className="lesson" key={title}>
                <div className="lesson-icon">{icon}</div>
                <div>
                  <h4>{title}</h4>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER NAV */}
        <div className="cs-footer-nav">
          <a className="cs-back-link" href="/">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M12 7H2M7 12L2 7l5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to all work
          </a>
          <a className="cs-next-link" href="mailto:aliturab4vu@gmail.com">
            Liked this? Let&apos;s talk
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

      </div>
    </>
  );
}
