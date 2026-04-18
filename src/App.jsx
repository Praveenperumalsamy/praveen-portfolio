import { useState, useEffect, useRef } from "react";

/* ── Design tokens ─────────────────────────────────────────── */
const C = {
  bg: "#0A0A0A",
  bg2: "#111111",
  bg3: "#181818",
  gold: "#D4A853",
  goldDim: "#8B6914",
  goldGlow: "rgba(212,168,83,0.15)",
  goldGlow2: "rgba(212,168,83,0.08)",
  white: "#F5F0E8",
  gray: "#6B6B6B",
  gray2: "#3A3A3A",
  border: "rgba(212,168,83,0.18)",
  borderFaint: "rgba(255,255,255,0.06)",
};

/* ── Global styles injected once ───────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=DM+Mono:wght@300;400;500&family=Bricolage+Grotesque:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${C.bg}; color: ${C.white}; font-family: 'Bricolage Grotesque', sans-serif; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${C.bg}; }
  ::-webkit-scrollbar-thumb { background: ${C.goldDim}; border-radius: 2px; }
  ::selection { background: rgba(212,168,83,0.3); color: ${C.white}; }
  a { color: inherit; text-decoration: none; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.4; }
  }
  @keyframes scanline {
    0%   { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes borderGlow {
    0%, 100% { border-color: rgba(212,168,83,0.18); }
    50%       { border-color: rgba(212,168,83,0.5); }
  }
  .fade-up { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) both; }
  .fade-in { animation: fadeIn 0.6s ease both; }

  .nav-link {
    position: relative; font-size: 12px; letter-spacing: .12em; text-transform: uppercase;
    color: ${C.gray}; cursor: pointer; transition: color 0.2s; padding: 4px 0;
    font-family: 'DM Mono', monospace; font-weight: 300;
  }
  .nav-link::after {
    content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 1px;
    background: ${C.gold}; transition: width 0.3s ease;
  }
  .nav-link:hover { color: ${C.gold}; }
  .nav-link:hover::after { width: 100%; }

  .skill-pill {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 5px 12px; border-radius: 2px;
    border: 1px solid ${C.border}; background: ${C.bg3};
    font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: .06em;
    color: rgba(245,240,232,0.7); transition: all 0.2s;
    cursor: default;
  }
  .skill-pill:hover {
    border-color: ${C.gold}; color: ${C.gold};
    background: ${C.goldGlow2};
  }
  .skill-pill-dot {
    width: 4px; height: 4px; border-radius: 50%; background: ${C.goldDim};
    transition: background 0.2s;
  }
  .skill-pill:hover .skill-pill-dot { background: ${C.gold}; }

  .project-card {
    background: ${C.bg2}; border: 1px solid ${C.borderFaint};
    border-radius: 0; position: relative; overflow: hidden;
    transition: all 0.35s cubic-bezier(.22,1,.36,1);
    cursor: pointer;
  }
  .project-card::before {
    content: ''; position: absolute; inset: 0; opacity: 0;
    background: linear-gradient(135deg, ${C.goldGlow} 0%, transparent 60%);
    transition: opacity 0.35s;
  }
  .project-card:hover { transform: translateY(-4px); border-color: ${C.border}; }
  .project-card:hover::before { opacity: 1; }

  .exp-item {
    position: relative; padding-left: 28px; padding-bottom: 36px;
  }
  .exp-item::before {
    content: ''; position: absolute; left: 5px; top: 8px; bottom: 0;
    width: 1px; background: linear-gradient(to bottom, ${C.goldDim}, transparent);
  }
  .exp-item::after {
    content: ''; position: absolute; left: 0; top: 8px;
    width: 11px; height: 11px; border-radius: 50%;
    border: 2px solid ${C.gold}; background: ${C.bg};
  }
  .exp-item:last-child::before { display: none; }

  .contact-input {
    width: 100%; background: ${C.bg3}; border: 1px solid ${C.border};
    color: ${C.white}; font-family: 'Bricolage Grotesque', sans-serif;
    font-size: 14px; padding: 12px 16px; outline: none;
    transition: border-color 0.2s; border-radius: 0;
  }
  .contact-input:focus { border-color: ${C.gold}; }
  .contact-input::placeholder { color: ${C.gray}; }

  .btn-gold {
    background: ${C.gold}; color: #0A0A0A; border: none;
    font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: .12em;
    text-transform: uppercase; font-weight: 500;
    padding: 13px 28px; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .btn-gold:hover { background: #E8B85F; transform: translateY(-1px); }
  .btn-gold:active { transform: translateY(0); }

  .btn-ghost {
    background: transparent; color: ${C.gold}; border: 1px solid ${C.border};
    font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: .12em;
    text-transform: uppercase; font-weight: 400;
    padding: 12px 28px; cursor: pointer;
    transition: all 0.2s; border-radius: 0;
  }
  .btn-ghost:hover { border-color: ${C.gold}; background: ${C.goldGlow2}; }

  .section-num {
    font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: .16em;
    color: ${C.goldDim}; text-transform: uppercase;
  }
  .section-heading {
    font-family: 'Cormorant Garamond', serif; font-size: clamp(32px, 4vw, 48px);
    font-weight: 300; letter-spacing: -.01em; line-height: 1.1;
    color: ${C.white};
  }
  .mono-sm {
    font-family: 'DM Mono', monospace; font-size: 11px;
    letter-spacing: .1em; text-transform: uppercase;
  }

  .noise-overlay {
    position: fixed; inset: 0; pointer-events: none; z-index: 0; opacity: .025;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    background-repeat: repeat; background-size: 128px;
  }
  .gold-rule { height: 1px; background: linear-gradient(to right, transparent, ${C.goldDim}, transparent); border: none; margin: 0; }
`;

/* ── Data ───────────────────────────────────────────────────── */
const SKILLS = [
  { cat: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3", "TailwindCSS"] },
  { cat: "Backend & Cloud", items: ["Node.js", "Express.js", "MongoDB", "Firebase"] },
  { cat: "Programming", items: ["Java", "Python"] },
  { cat: "Tools & RPA", items: ["Git", "GitHub", "VS Code", "UiPath"] },
];

const PROJECTS = [
  {
    num: "01",
    title: "Cloud-Based Music Player",
    impact: "9 / 10",
    stack: ["React.js", "Firebase", "Spotify API", "Node.js", "TailwindCSS"],
    desc: "Full-featured music player with Firebase cloud storage, Spotify API streaming, user authentication, and personalized playlist management. Deployed live.",
    link: "#",
  },
  {
    num: "02",
    title: "AI-Integrated Blog Website",
    impact: "8 / 10",
    stack: ["React.js", "Gemini API", "MongoDB", "Node.js", "Express.js"],
    desc: "Full-stack blog platform with AI-powered content suggestions, auto-summarization of long posts, and AI-assisted search. Built for the 2025–26 hiring wave.",
    link: "https://blog-sigma-vert.vercel.app/",
  },
  {
    num: "03",
    title: "Smart Hospital Management",
    impact: "7 / 10",
    stack: ["React.js", "Socket.io", "MongoDB", "Express.js", "TailwindCSS"],
    desc: "Real-time bed availability via WebSockets, appointment chatbot, role-based access control, and live occupancy dashboard — not your typical HMS project.",
    link: "https://patient-historty.netlify.app/",
  },
];

const EXPERIENCE = [
  {
    role: "Frontend Intern",
    company: "WavePlus",
    period: "2024",
    points: [
      "Built responsive UI components with React.js & TailwindCSS",
      "Integrated REST APIs and implemented interactive UI features",
      "Debugged cross-browser issues across multiple projects",
    ],
  },
  {
    role: "Intern — RPA & Automation",
    company: "Tech Yatra",
    period: "2024",
    points: [
      "Completed UiPath Automator Starter & Automation Developer Associate training",
      "Designed RPA workflows to automate repetitive business processes",
    ],
  },
  {
    role: "B.E. Computer Science & Engineering",
    company: "Panimalar Engineering College, Chennai",
    period: "2023 – Present",
    points: ["CGPA: 7.99 — 3rd year, ongoing"],
  },
];

const CERTS = [
  "Java Developer Certification",
  "UiPath Automator Starter",
  "UiPath Automation Developer Associate",
];

/* ── Hooks ──────────────────────────────────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── Sub-components ─────────────────────────────────────────── */
function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)", transition: `opacity 0.7s ${delay}s cubic-bezier(.22,1,.36,1), transform 0.7s ${delay}s cubic-bezier(.22,1,.36,1)` }}>
      {children}
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 999,
      padding: "0 clamp(20px,5vw,80px)",
      height: 64,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(10,10,10,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? `1px solid ${C.borderFaint}` : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, fontWeight: 400, letterSpacing: ".04em" }}>
        P<span style={{ color: C.gold }}>.</span>
      </div>
      <div style={{ display: "flex", gap: 36 }}>
        {["skills", "projects", "experience", "contact"].map(s => (
          <span key={s} className="nav-link" onClick={() => go(s)}>{s}</span>
        ))}
      </div>
      <a href="https://github.com/Praveenperumalsamy" target="_blank" rel="noreferrer" style={{
        fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: ".1em",
        color: C.gold, border: `1px solid ${C.border}`, padding: "6px 14px",
        transition: "all 0.2s",
      }}
        onMouseEnter={e => { e.currentTarget.style.background = C.goldGlow; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
      >
        GitHub ↗
      </a>
    </nav>
  );
}

function Hero() {
  const [tick, setTick] = useState(true);
  useEffect(() => { const t = setInterval(() => setTick(v => !v), 600); return () => clearInterval(t); }, []);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "100px clamp(20px,5vw,80px) 80px",
      position: "relative", overflow: "hidden",
    }}>
      {/* decorative grid */}
      <div style={{
        position: "absolute", inset: 0, opacity: 0.035,
        backgroundImage: `linear-gradient(${C.gold} 1px, transparent 1px), linear-gradient(90deg, ${C.gold} 1px, transparent 1px)`,
        backgroundSize: "80px 80px", pointerEvents: "none",
      }} />
      {/* glow orb */}
      <div style={{
        position: "absolute", top: "20%", right: "-10%",
        width: 600, height: 600, borderRadius: "50%",
        background: `radial-gradient(circle, rgba(212,168,83,0.07) 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", maxWidth: 900 }}>
        <div className="fade-up" style={{ animationDelay: "0.1s" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: ".16em",
            color: C.gold, marginBottom: 32, textTransform: "uppercase",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.gold, animation: "pulse 1.8s ease-in-out infinite" }} />
            Available for opportunities
          </div>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.2s" }}>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(56px, 9vw, 110px)",
            fontWeight: 300, lineHeight: 1, letterSpacing: "-.02em",
            marginBottom: 4,
          }}>
            Praveen
          </h1>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(56px, 9vw, 110px)",
            fontWeight: 300, lineHeight: 1, letterSpacing: "-.02em",
            color: "transparent",
            WebkitTextStroke: `1px ${C.gold}`,
            marginBottom: 32,
          }}>
            S P
          </h1>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.35s", display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <hr style={{ width: 40, border: "none", borderTop: `1px solid ${C.goldDim}` }} />
          <span style={{
            fontFamily: "'DM Mono', monospace", fontSize: 12, letterSpacing: ".14em",
            color: C.gray, textTransform: "uppercase",
          }}>
            Software Developer &amp; Frontend Engineer
          </span>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.45s" }}>
          <p style={{
            fontSize: 16, lineHeight: 1.75, color: "rgba(245,240,232,0.55)",
            maxWidth: 500, marginBottom: 44,
          }}>
            3rd-year CS student at Panimalar Engineering College, Chennai.
            Building responsive interfaces, integrating APIs, and shipping AI-powered products.
          </p>
        </div>

        <div className="fade-up" style={{ animationDelay: "0.55s", display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button className="btn-gold" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
            View Projects
          </button>
          <button className="btn-ghost" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
            Contact Me
          </button>
        </div>

        {/* terminal-ish bottom line */}
        <div className="fade-up" style={{ animationDelay: "0.7s", marginTop: 72 }}>
          <div style={{
            fontFamily: "'DM Mono', monospace", fontSize: 11, color: C.gray,
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <span style={{ color: C.goldDim }}>~/portfolio</span>
            <span style={{ color: C.gray2 }}>$</span>
            <span style={{ color: C.gray }}>npm run dev</span>
            <span style={{
              display: "inline-block", width: 7, height: 13,
              background: C.gold, marginLeft: 2,
              opacity: tick ? 1 : 0, transition: "opacity 0.1s",
            }} />
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div style={{
        position: "absolute", bottom: 40, left: "clamp(20px,5vw,80px)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        animation: "fadeIn 1s 1.2s both",
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, letterSpacing: ".18em", color: C.gray, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${C.goldDim}, transparent)` }} />
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "100px clamp(20px,5vw,80px)", maxWidth: 1100, margin: "0 auto" }}>
      <Reveal>
        <div style={{ marginBottom: 56 }}>
          <div className="section-num" style={{ marginBottom: 12 }}>02 — Skills</div>
          <h2 className="section-heading">Toolkit</h2>
        </div>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 2 }}>
        {SKILLS.map((group, gi) => (
          <Reveal key={group.cat} delay={gi * 0.08}>
            <div style={{
              background: C.bg2, border: `1px solid ${C.borderFaint}`,
              padding: "28px 24px",
            }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: ".14em", color: C.goldDim, textTransform: "uppercase", marginBottom: 18 }}>
                {group.cat}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                {group.items.map(s => (
                  <span key={s} className="skill-pill">
                    <span className="skill-pill-dot" />
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "100px clamp(20px,5vw,80px)", maxWidth: 1100, margin: "0 auto" }}>
      <Reveal>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 56, flexWrap: "wrap", gap: 16 }}>
          <div>
            <div className="section-num" style={{ marginBottom: 12 }}>03 — Projects</div>
            <h2 className="section-heading">Selected Work</h2>
          </div>
          <a href="https://github.com/Praveenperumalsamy" target="_blank" rel="noreferrer"
            style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: ".1em", color: C.goldDim, textTransform: "uppercase" }}
            onMouseEnter={e => e.currentTarget.style.color = C.gold}
            onMouseLeave={e => e.currentTarget.style.color = C.goldDim}
          >
            All repos ↗
          </a>
        </div>
      </Reveal>

      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.num} delay={i * 0.1}>
            <div className="project-card" style={{ padding: "36px 32px" }}
              onClick={() => p.link !== "#" && window.open(p.link, "_blank")}
            >
              {/* corner number */}
              <div style={{
                position: "absolute", top: 24, right: 28,
                fontFamily: "'Cormorant Garamond', serif", fontSize: 60,
                fontWeight: 300, color: "rgba(212,168,83,0.07)", lineHeight: 1, userSelect: "none",
              }}>{p.num}</div>

              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 12 }}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 400, letterSpacing: "-.01em" }}>
                  {p.title}
                </h3>
                <div style={{
                  fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: ".1em",
                  color: C.gold, border: `1px solid ${C.border}`,
                  padding: "4px 10px", textTransform: "uppercase", whiteSpace: "nowrap",
                }}>
                  Impact {p.impact}
                </div>
              </div>

              <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(245,240,232,0.55)", marginBottom: 20, maxWidth: 640 }}>
                {p.desc}
              </p>

              <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                {p.stack.map(t => (
                  <span key={t} style={{
                    fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: ".06em",
                    color: C.goldDim, padding: "3px 8px", border: `1px solid rgba(139,105,20,0.4)`,
                    background: "rgba(139,105,20,0.08)",
                  }}>{t}</span>
                ))}
              </div>

              <div style={{
                position: "absolute", bottom: 28, right: 28,
                fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: ".1em",
                color: p.link !== "#" ? C.gray : C.goldDim, textTransform: "uppercase",
              }}>
                {p.link !== "#" ? "View ↗" : "Coming Soon"}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "100px clamp(20px,5vw,80px)", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div>
          <Reveal>
            <div style={{ marginBottom: 52 }}>
              <div className="section-num" style={{ marginBottom: 12 }}>04 — Experience</div>
              <h2 className="section-heading">Work &amp; Education</h2>
            </div>
          </Reveal>
          <div>
            {EXPERIENCE.map((e, i) => (
              <Reveal key={e.role} delay={i * 0.1}>
                <div className="exp-item">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4, flexWrap: "wrap", gap: 6 }}>
                    <div style={{ fontSize: 15, fontWeight: 500 }}>{e.role}</div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.gray, letterSpacing: ".08em" }}>{e.period}</div>
                  </div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: C.gold, letterSpacing: ".08em", marginBottom: 10 }}>{e.company}</div>
                  <ul style={{ listStyle: "none" }}>
                    {e.points.map((pt, j) => (
                      <li key={j} style={{ fontSize: 13, color: "rgba(245,240,232,0.5)", lineHeight: 1.6, paddingLeft: 12, position: "relative", marginBottom: 4 }}>
                        <span style={{ position: "absolute", left: 0, color: C.goldDim }}>–</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal delay={0.15}>
            <div style={{ marginBottom: 32 }}>
              <div className="section-num" style={{ marginBottom: 12 }}>05 — Credentials</div>
              <h2 className="section-heading">Certifications</h2>
            </div>
          </Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {CERTS.map((c, i) => (
              <Reveal key={c} delay={i * 0.1}>
                <div style={{
                  background: C.bg2, border: `1px solid ${C.borderFaint}`,
                  padding: "18px 22px", display: "flex", alignItems: "center", gap: 14,
                  transition: "border-color 0.2s",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = C.border}
                  onMouseLeave={e => e.currentTarget.style.borderColor = C.borderFaint}
                >
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.gold, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: "rgba(245,240,232,0.7)" }}>{c}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div style={{
              marginTop: 40, background: C.bg2, border: `1px solid ${C.border}`,
              padding: "28px 24px",
              background: `linear-gradient(135deg, ${C.bg2} 0%, rgba(212,168,83,0.04) 100%)`,
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 300, color: C.gold, lineHeight: 1 }}>7.99</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.gray, letterSpacing: ".1em", textTransform: "uppercase", marginTop: 6 }}>CGPA — Panimalar Engineering College</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => window.emailjs.init("JNH2eGuVFvDrLNkwN");
    document.head.appendChild(script);
  }, []);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await window.emailjs.send("service_vl1nwh3", "template_ijv9q6c", {
        from_name: form.name,
        from_email: form.email,
        message: form.message,
      });
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" style={{ padding: "100px clamp(20px,5vw,80px) 120px", maxWidth: 1100, margin: "0 auto" }}>
      <Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
          <div>
            <div className="section-num" style={{ marginBottom: 12 }}>06 — Contact</div>
            <h2 className="section-heading" style={{ marginBottom: 24 }}>Let's build something.</h2>
            <p style={{ fontSize: 14, color: "rgba(245,240,232,0.45)", lineHeight: 1.75, marginBottom: 44 }}>
              Open to internships, freelance projects, or just a good conversation about code and design.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {[
                { label: "Email", val: "sppraveen1901@gmail.com", href: "mailto:sppraveen1901@gmail.com" },
                { label: "Phone", val: "+91 9362617523", href: "tel:+919362617523" },
                { label: "GitHub", val: "Praveenperumalsamy", href: "https://github.com/Praveenperumalsamy" },
                { label: "Location", val: "Chennai, Tamil Nadu" },
              ].map(row => (
                <div key={row.label} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.goldDim, letterSpacing: ".1em", textTransform: "uppercase", paddingTop: 2, minWidth: 60 }}>{row.label}</div>
                  {row.href
                    ? <a href={row.href} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "rgba(245,240,232,0.65)", transition: "color 0.2s" }}
                        onMouseEnter={e => e.currentTarget.style.color = C.gold}
                        onMouseLeave={e => e.currentTarget.style.color = "rgba(245,240,232,0.65)"}>{row.val}</a>
                    : <span style={{ fontSize: 14, color: "rgba(245,240,232,0.65)" }}>{row.val}</span>
                  }
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input className="contact-input" placeholder="Your name"
              value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            <input className="contact-input" placeholder="your@email.com" type="email"
              value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            <textarea className="contact-input" placeholder="What are you working on?" rows={5}
              style={{ resize: "vertical" }}
              value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
            <button className="btn-gold" onClick={handleSubmit}
              disabled={status === "sending"}
              style={{ alignSelf: "flex-start", opacity: status === "sending" ? 0.7 : 1 }}>
              {status === "sending" ? "Sending..." : status === "success" ? "Message Sent ✓" : status === "error" ? "Failed, Try Again" : "Send Message →"}
            </button>
            {status === "success" && (
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#4CAF50", letterSpacing: ".06em" }}>
                ✓ Message delivered to sppraveen1901@gmail.com
              </div>
            )}
            {status === "error" && (
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "#E24B4A", letterSpacing: ".06em" }}>
                ✗ Something went wrong. Please try again or email directly.
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      borderTop: `1px solid ${C.borderFaint}`,
      padding: "28px clamp(20px,5vw,80px)",
      display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12,
    }}>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: C.gray, letterSpacing: ".1em" }}>
        © 2025 Praveen S P
      </div>
      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: C.gray }}>
        Built with <span style={{ color: C.gold }}>React</span>
      </div>
    </footer>
  );
}

/* ── App ────────────────────────────────────────────────────── */
export default function App() {
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = GLOBAL_CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <div className="noise-overlay" />
      <Nav />
      <Hero />
      <hr className="gold-rule" />
      <Skills />
      <hr className="gold-rule" />
      <Projects />
      <hr className="gold-rule" />
      <Experience />
      <hr className="gold-rule" />
      <Contact />
      <Footer />
    </div>
  );
}