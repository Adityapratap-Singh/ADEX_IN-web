import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../portfolio.css";
import { startScene } from "../portfolio/scene.js";
import {
  agents, alsoBuilt, education, experience, flagship, profile, projects, qaChecks, research, skills,
} from "../data/profile.js";

const TOTAL_STEPS = agents.length + qaChecks.length;
const SECTION_IDS = ["hero", "work", "experience", "skills", "contact"]; // forest, caves, village, highway, city
const NAV = [["work", "Work"], ["experience", "Experience"], ["skills", "Skills"], ["contact", "Contact"]];

const initialTheme = () => {
  const d = new Date();
  const h = d.getHours() + d.getMinutes() / 60;
  return h < 6.5 || h >= 18.5 ? "dark" : "light";
};

// Hero run board: the AI Dev Pipeline stages tick through once on load.
function RunBoard() {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [step, setStep] = useState(reduce ? TOTAL_STEPS : 0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setStep((s) => (s >= TOTAL_STEPS ? s : s + 1)), 380);
    return () => clearInterval(id);
  }, [reduce]);

  const rows = [...agents, ...qaChecks];

  return (
    <figure className="pf-run" aria-label="Illustration of an AI Dev Pipeline run">
      <figcaption>
        <span>ai-dev-pipeline</span>
        <span>{step >= TOTAL_STEPS ? "run complete" : "running"}</span>
      </figcaption>
      <ol>
        {rows.map((name, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <li key={name} className={`${done ? "is-done" : ""}${active ? " is-active" : ""}${i === agents.length ? " qa-start" : ""}`}>
              <span>{name}</span>
              <span className="pf-run-state">
                {name === "Build" && done ? "fixed on retry" : done ? "done" : active ? "working" : "queued"}
              </span>
            </li>
          );
        })}
      </ol>
      <p>Illustrative flow. Agents run first, then the QA loop repairs failures until the checks pass.</p>
    </figure>
  );
}

const Eyebrow = ({ n, label, region }) => (
  <p className="pf-eb"><b>{n}</b> {label}{region ? <span> · {region}</span> : null}</p>
);
const Pill = ({ kind, children }) => <span className="pf-pill" data-k={kind}><i />{children}</span>;
const Tags = ({ items }) => (
  <ul className="pf-chips">{(Array.isArray(items) ? items : items.split(", ")).map((t) => <li key={t}>{t}</li>)}</ul>
);

function ProjectCard({ p, i }) {
  return (
    <article className="pf-card pf-rv">
      <div className="pf-card-top"><Pill kind={p.kind}>{p.status}</Pill><span className="pf-idx">{String(i + 1).padStart(2, "0")}</span></div>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      {p.more && (
        <details>
          <summary>Design notes</summary>
          <ul className="pf-points">{p.more.map((m) => <li key={m}>{m}</li>)}</ul>
        </details>
      )}
      <Tags items={p.tags} />
    </article>
  );
}

export default function Profile() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState(initialTheme);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [sound, setSound] = useState(false);
  const [active, setActive] = useState("");
  const canvasRef = useRef(null);
  const hudRef = useRef(null);
  const progRef = useRef(null);
  const sceneRef = useRef(null);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Fraunces is only needed on this page, so it is loaded here and removed on leave.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.id = "pf-fonts";
    link.href = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&display=swap";
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // Living background scene: time of day, hourly weather, five regions that follow the scroll.
  useEffect(() => {
    const scene = startScene({ canvas: canvasRef.current, hud: hudRef.current, ids: SECTION_IDS, onTheme: setTheme });
    sceneRef.current = scene;
    return () => scene.stop();
  }, []);

  // Reveal on scroll, scroll progress, active nav link.
  useEffect(() => {
    setReady(true);
    const els = document.querySelectorAll(".pf-rv");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.1 });
    els.forEach((el) => io.observe(el));
    let q = false;
    const onScroll = () => {
      if (q) return;
      q = true;
      requestAnimationFrame(() => {
        q = false;
        const m = document.documentElement.scrollHeight - innerHeight;
        if (progRef.current) progRef.current.style.width = (m > 0 ? (scrollY / m) * 100 : 0) + "%";
        let cur = "";
        SECTION_IDS.slice(1).forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) cur = id;
        });
        setActive(cur);
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);

  const toggleSound = () => {
    const v = !sound;
    setSound(v);
    sceneRef.current?.setSound(v);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Software engineer",
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedin, profile.github, profile.x],
    alumniOf: "Savitribai Phule Pune University",
  };

  return (
    <div className={`pf${ready ? " pf-js" : ""}`} data-theme={theme}>
      <canvas ref={canvasRef} className="pf-sky" aria-hidden="true" />
      <i ref={progRef} className="pf-prog" aria-hidden="true" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a className="pf-skip" href="#work">Skip to work</a>

      <header className="pf-nav">
        <div className="pf-wrap pf-nav-in">
          <Link to="/" className="pf-wordmark">{profile.name}</Link>
          <button type="button" className="pf-menu" aria-expanded={menu} aria-controls="pf-links" onClick={() => setMenu(!menu)}>Menu</button>
          <nav id="pf-links" className={menu ? "open" : ""} aria-label="Portfolio sections" onClick={() => setMenu(false)}>
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id}>{label}</a>)}
            <a className="pf-btn pf-btn-solid" href={profile.resume} download>Resume</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="pf-hero">
          <div className="pf-wrap pf-hero-grid">
            <div className="pf-plate pf-hero-copy">
              <p className="pf-eb"><b>●</b> Open to technical internships</p>
              <h1>{profile.title}</h1>
              <p className="pf-lead">{profile.intro}</p>
              <ul className="pf-chips">{profile.focus.map((f) => <li key={f}>{f}</li>)}</ul>
              <div className="pf-actions">
                <a className="pf-btn pf-btn-solid" href={profile.resume} download>Download resume</a>
                <a className="pf-link" href={`mailto:${profile.email}`}>Email me</a>
                <a className="pf-link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="pf-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>
            <RunBoard />
          </div>
          <a className="pf-down" href="#about" aria-label="Scroll down to the About section">
            <span className="pf-ring"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" /></svg></span>
            <span>Get down</span>
          </a>
        </section>

        <section id="about" className="pf-sec">
          <div className="pf-wrap">
            <div className="pf-plate pf-about pf-rv">
              <img src="/images/adityasingh.jpeg" alt="Portrait of Adityapratap Singh" width="220" height="280" loading="lazy" />
              <div>
                <Eyebrow n="01" label="About" region="The forest" />
                <h2>Builder across <em>hardware, software and business.</em></h2>
                <p className="pf-quote">“{profile.quote}”</p>
                {profile.about.map((t) => <p key={t}>{t}</p>)}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="pf-sec">
          <div className="pf-wrap">
            <div className="pf-plate">
              <div className="pf-rv">
                <Eyebrow n="02" label="Selected work" region="The caves" />
                <h2>Things I have <em>built and am building</em></h2>
              </div>

              <article className="pf-flagship pf-rv">
                <div>
                  <Pill kind="main">{flagship.status}</Pill>
                  <h3>{flagship.title}</h3>
                  <p>{flagship.summary}</p>
                </div>
                <div>
                  <ul className="pf-points">{flagship.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <Tags items={flagship.tags} />
                </div>
              </article>

              <div className="pf-grid">{projects.map((p, i) => <ProjectCard p={p} i={i} key={p.title} />)}</div>

              <h3 className="pf-sub pf-rv">Research</h3>
              <div className="pf-grid">
                {research.map((r) => (
                  <article className="pf-card pf-rv" key={r.title}>
                    <div className="pf-card-top"><Pill kind={r.kind}>{r.status}</Pill></div>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                    <Tags items={r.tags} />
                  </article>
                ))}
              </div>

              <h3 className="pf-sub pf-rv">Also built</h3>
              {alsoBuilt.map((p) => (
                <article className="pf-row pf-rv" key={p.title}>
                  <h4>{p.title}</h4>
                  <div><p>{p.text}</p><Tags items={p.tags} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="pf-sec">
          <div className="pf-wrap">
            <div className="pf-plate">
              <div className="pf-rv"><Eyebrow n="03" label="Experience" region="The village" /><h2>Where I have <em>worked and led</em></h2></div>
              <ol className="pf-timeline">
                {experience.map((e) => (
                  <li className="pf-rv" key={e.role + e.org}>
                    <p className="pf-when">{e.when}</p>
                    <div>
                      <h3 className="pf-role">{e.org ? `${e.role}, ${e.org}` : e.role}</h3>
                      <p>{e.text}</p>
                    </div>
                  </li>
                ))}
                <li className="pf-rv">
                  <p className="pf-when">Education</p>
                  <div><p>{education}</p></div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="skills" className="pf-sec">
          <div className="pf-wrap">
            <div className="pf-plate">
              <div className="pf-rv"><Eyebrow n="04" label="Skills" region="The highway" /><h2>Tools I <em>reach for</em></h2></div>
              {skills.map(([label, items]) => (
                <article className="pf-row pf-rv" key={label}>
                  <h4>{label}</h4>
                  <Tags items={items.split(", ")} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="pf-sec">
          <div className="pf-wrap">
            <div className="pf-plate pf-contact pf-rv">
              <Eyebrow n="05" label="Contact" region="The city" />
              <h2>Let's talk about an <em>internship</em> or a project.</h2>
              <a className="pf-mail" href={`mailto:${profile.email}?subject=Internship%20or%20project%20enquiry`}>{profile.email}</a>
              <div className="pf-actions">
                <button type="button" className="pf-btn pf-btn-line" onClick={copyEmail}>{copied ? "Copied" : "Copy email"}</button>
                <a className="pf-btn pf-btn-solid" href={profile.resume} download>Download resume</a>
                <a className="pf-link" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                <a className="pf-link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="pf-link" href={profile.x} target="_blank" rel="noreferrer">X</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pf-footer">
        <div className="pf-wrap pf-footer-in">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <Link to="/">ADEX_IN, the team behind ADEX_ISL</Link>
          <a href="#hero">Back to top ↑</a>
        </div>
      </footer>

      <div ref={hudRef} className="pf-hud" aria-hidden="true" />
      <button type="button" className="pf-snd" aria-pressed={sound} aria-label="Toggle ambient nature sound" onClick={toggleSound}>
        {sound ? "Sound on" : "Sound off"}
      </button>
    </div>
  );
}
