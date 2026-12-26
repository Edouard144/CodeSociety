import { useEffect, useRef, useState } from "react";
import { MagneticLink } from "./MagneticLink";
import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  BookOpen,
  CalendarDays,
  Github,
  Menu,
  Mic2,
  X,
} from "lucide-react";

const github = "https://github.com/KodeSociety";
const discord = "https://discord.gg/AhUb9sYtF";
const guidelines = "https://github.com/KodeSociety/.github";
const whatsapp = "https://wa.me/250791980789";
const nav = [
  ["About", "about"],
  ["Projects", "projects"],
  ["Learning", "learning"],
  ["Events", "events"],
  ["Community", "community"],
  ["Contact", "contact"],
] as const;
const pillars = [
  [
    "01",
    "Software engineering",
    "Build strong foundations. Write better software. Learn from the people doing the work.",
  ],
  [
    "02",
    "Artificial intelligence",
    "Explore useful AI through experiments, shared knowledge, and responsible practice.",
  ],
  [
    "03",
    "Open source",
    "Make work visible, invite contributions, and build things that others can carry forward.",
  ],
  [
    "04",
    "Mobile development",
    "Create practical experiences for the devices people use every day.",
  ],
  [
    "05",
    "Mentorship",
    "Exchange perspective and help the next person move forward.",
  ],
] as const;
const founders = [
  {
    name: "TUYUBAHE Edouard",
    role: "Founder",
    location: "Kigali, Rwanda",
    focus: "Backend engineering, AI, developer tools",
    bio: "Started CodeSociety to bring developers together around learning and real projects.",
  },
  {
    name: "Adriaan Mol",
    role: "Co-founder",
    location: "Amsterdam, Netherlands",
    focus: "Embedded systems and connected hardware",
    bio: "Works across firmware, hardware-software integration, and reliable connected systems.",
  },
  {
    name: "Lukas Hartmann",
    role: "Co-founder",
    location: "Dortmund, Germany",
    focus: "Software engineering",
    bio: "Helping build a global community for developers from Dortmund, Germany.",
  },
  {
    name: "Nayani Srishti",
    role: "Co-founder",
    location: "Chennai, India",
    focus: "Security, systems, and resilient infrastructure",
    bio: "Helps build a disciplined engineering community through projects and mentorship.",
  },
];
const channels = [
  "general",
  "introductions",
  "help-and-support",
  "learning-resources",
  "project-collaboration",
  "opportunities",
  "mentorship",
  "showcase",
  "github-activity",
];
type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
};

function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className={`mark ${light ? "mark-light" : ""}`} aria-hidden="true">
      <Asterisk size={20} strokeWidth={2.4} />
    </span>
  );
}
function Label({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}
function External({
  children,
  href = github,
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}

function ProjectExplorer() {
  const [attempt, setAttempt] = useState(0);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => {
      if (active) setStatus("error");
      controller.abort();
    }, 10000);
    fetch(
      "https://api.github.com/orgs/KodeSociety/repos?sort=updated&per_page=6",
      {
        signal: controller.signal,
        headers: { Accept: "application/vnd.github+json" },
      },
    )
      .then(async (r) => {
        if (!r.ok) throw new Error("GitHub unavailable");
        return r.json();
      })
      .then((data: Repo[]) => {
        if (!active || controller.signal.aborted) return;
        if (!Array.isArray(data))
          throw new Error("Invalid repository response");
        setRepos(
          data.filter(
            (repo) =>
              typeof repo.name === "string" &&
              repo.name !== ".github" &&
              typeof repo.html_url === "string" &&
              repo.html_url.startsWith("https://github.com/KodeSociety/") &&
              (repo.description === null ||
                typeof repo.description === "string") &&
              (repo.language === null || typeof repo.language === "string") &&
              typeof repo.stargazers_count === "number",
          ),
        );
        setStatus("ready");
      })
      .catch((error: Error) => {
        if (active && error.name !== "AbortError") setStatus("error");
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);
  if (status === "loading")
    return (
      <div className="repo-empty" role="status">
        <p>
          Browse our public repositories on GitHub. Live project listings load
          when available.
        </p>
        <a href={github} target="_blank" rel="noreferrer">
          Browse public work <ArrowUpRight size={16} />
        </a>
      </div>
    );
  if (status === "error" || repos.length === 0)
    return (
      <div className="repo-empty" role="status">
        <Github size={24} />
        <h3>
          {status === "error"
            ? "Projects are temporarily unavailable."
            : "No public projects are listed yet."}
        </h3>
        <p>
          {status === "error"
            ? "We couldn't load GitHub right now. Try again or browse the organization directly."
            : "Our public work will appear here as it is shared."}
        </p>
        {status === "error" && (
          <button
            className="button button-ink repo-retry"
            type="button"
            onClick={() => {
              setStatus("loading");
              setAttempt((value) => value + 1);
            }}
          >
            Try again
          </button>
        )}
        <a href={github} target="_blank" rel="noreferrer">
          View the GitHub organization <ArrowUpRight size={16} />
        </a>
      </div>
    );
  return (
    <div className="repo-grid">
      {repos.map((repo, i) => (
        <a
          className="repo-card"
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          key={repo.name}
        >
          <span className="repo-card-top">
            PROJECT / {String(i + 1).padStart(2, "0")}
            <ArrowUpRight size={18} />
          </span>
          <h3>{repo.name}</h3>
          <p>{repo.description || "A project built in the open."}</p>
          <span className="repo-card-bottom">
            <span>{repo.language || "Open source"}</span>
            <span>Explore contributions</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const main = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1000) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = Array.from(
      main.current?.querySelectorAll<HTMLElement>("section[id]") ?? [],
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 150) current = section.id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand"
            href="#home"
            onClick={close}
            aria-label="CodeSociety home"
          >
            <Mark />
            <span>
              CodeSociety<span className="brand-period">.</span>
            </span>
          </a>
          <nav
            className={`nav ${menuOpen ? "nav-open" : ""}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {nav.map(([label, id]) => (
              <a
                href={`#${id}`}
                key={id}
                onClick={close}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
            <a
              className="nav-join"
              href={discord}
              target="_blank"
              rel="noreferrer"
              onClick={close}
            >
              Join our Discord <ArrowUpRight size={15} />
            </a>
          </nav>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main-content" ref={main} tabIndex={-1}>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <p className="hero-eyebrow">ROOTED IN RWANDA. CONNECTED BY CODE.</p>
          <div className="hero-copy">
            <h1 id="hero-title">
              <span className="hero-line">
                <span>Good things</span>
              </span>{" "}
              <span className="hero-line">
                <span>
                  get built <em>together.</em>
                </span>
              </span>
            </h1>
            <div className="hero-bottom">
              <p>
                A developer community founded in Rwanda for practical learning,
                open-source collaboration, and mentorship. Beginners and
                builders from around the world are welcome.
              </p>
              <div className="hero-actions">
                <MagneticLink
                  className="button button-ink"
                  href={discord}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join our Discord <ArrowUpRight size={17} />
                </MagneticLink>
                <a
                  className="inline-link"
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} /> Explore our GitHub
                </a>
              </div>
            </div>
          </div>
          <figure className="hero-scene">
            <div className="hero-image-frame">
              <img
                src={`${import.meta.env.BASE_URL}assets/hero/codesociety-session-960.webp`}
                srcSet={`${import.meta.env.BASE_URL}assets/hero/codesociety-session-640.webp 640w, ${import.meta.env.BASE_URL}assets/hero/codesociety-session-960.webp 960w, ${import.meta.env.BASE_URL}assets/hero/codesociety-session-1344.webp 1344w`}
                sizes="(max-width: 760px) calc(100vw - 88px), (max-width: 1000px) 45vw, 520px"
                alt="Developers collaborating around a table"
                width={1344}
                height={756}
                fetchPriority="high"
              />
            </div>
            <figcaption>LEARNING & COLLABORATION</figcaption>
          </figure>
        </section>
        <section className="section about-section" id="about">
          <div className="container">
            <Label number="01 / ABOUT">A PLACE TO BUILD WITH OTHERS</Label>
            <div className="split-intro">
              <h2>
                Progress is
                <br />
                <span>a collective act.</span>
              </h2>
              <div>
                <p className="lead">
                  CodeSociety is a community for people who want to get better
                  at their craft and make technology that matters.
                </p>
                <p>
                  Founded in Rwanda and shaped by people around the world, we
                  create space for practical learning, open collaboration, and
                  honest exchange. You can arrive with a question, an idea, or a
                  project. There is always a way to contribute.
                </p>
                <a className="text-link" href="#community">
                  Meet the community <ArrowRight size={17} />
                </a>
              </div>
            </div>
            <div
              className="about-principles"
              aria-label="What guides CodeSociety"
            >
              <article>
                <span>01 / OUR ROOTS</span>
                <h3>Founded in Kigali</h3>
                <p>
                  Our community started in Kigali, Rwanda, with a vision to
                  connect developers around the world.
                </p>
              </article>
              <article>
                <span>02 / OUR PRACTICE</span>
                <h3>Build in the open</h3>
                <p>
                  Share ideas, contribute to open source, and turn what we learn
                  into useful projects together.
                </p>
              </article>
              <article>
                <span>03 / OUR CULTURE</span>
                <h3>Learn together</h3>
                <p>
                  Ask questions, exchange feedback, and grow through mentorship
                  and hands-on collaboration.
                </p>
              </article>
            </div>
            <div className="practices">
              <div className="practice-heading">
                <h3>What we work on</h3>
                <div className="practice-progress" aria-hidden="true" />
              </div>
              <div className="discipline-list">
                {pillars.map(([number, title, description]) => (
                  <div className="discipline" key={number}>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="section projects-section" id="projects">
          <div className="container">
            <Label number="02 / OPEN SOURCE">REAL WORK, OUT IN THE OPEN</Label>
            <div className="split-intro">
              <h2>
                Start small.
                <br />
                <span>Contribute in the open.</span>
              </h2>
              <div>
                <p>
                  Move from following tutorials to understanding how software
                  comes together. Explore our public repositories, read the
                  decisions behind the code, and find a problem you can help
                  solve.
                </p>
                <p>
                  Start small: improve a README, reproduce a bug, or suggest a
                  clearer approach. Thoughtful contributions matter at every
                  level.
                </p>
                <External>Visit our GitHub</External>
              </div>
            </div>
            <a
              className="contribution-guide"
              href={guidelines}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={24} />
              <span>
                <strong>Community guidelines & first contributions</strong>
                <span>
                  Start with our .github repository for community guidance. Read
                  the README, then suggest a documentation improvement or
                  discuss an idea before coding.
                </span>
              </span>
              <ArrowUpRight size={20} />
            </a>
            <ProjectExplorer />
          </div>
        </section>
        <section className="section learning-section" id="learning">
          <div className="container">
            <Label number="03 / LEARNING">FOLLOW YOUR CURIOSITY</Label>
            <div className="learning-layout">
              <div>
                <h2>
                  Keep learning.
                  <br />
                  <span>Keep making.</span>
                </h2>
                <p>
                  Turn curiosity into a practice. Choose a skill, work through
                  the fundamentals, and try it in a small project. Bring your
                  questions back to the community when you get stuck.
                </p>
                <p>
                  You do not need to know everything to begin. A clear next
                  step, useful feedback, and people to learn with can take you
                  further.
                </p>
              </div>
              <div className="resource-list">
                <a href="https://roadmap.sh" target="_blank" rel="noreferrer">
                  <BookOpen size={23} />
                  <span>
                    <small>RESOURCE / 01</small>
                    <strong>Technical roadmaps</strong>
                    <span>
                      Choose a direction and map the skills to practise next.
                    </span>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
                <a href={guidelines} target="_blank" rel="noreferrer">
                  <Asterisk size={23} />
                  <span>
                    <small>RESOURCE / 02</small>
                    <strong>Contribution guidance</strong>
                    <span>
                      Read the community repository and find a small first step.
                    </span>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
                <a href={discord} target="_blank" rel="noreferrer">
                  <Mic2 size={23} />
                  <span>
                    <small>RESOURCE / 03</small>
                    <strong>Ask a learning question</strong>
                    <span>
                      Share what you have tried in Discord and ask for feedback.
                    </span>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section events-section" id="events">
          <div className="container">
            <Label number="04 / EVENTS">THE CONVERSATION CONTINUES</Label>
            <div className="events-layout">
              <div className="events-icon">
                <CalendarDays size={42} strokeWidth={1.3} />
              </div>
              <div>
                <h2>
                  Next session <span>to be announced.</span>
                </h2>
                <p>
                  No dates are confirmed yet. Join Discord for community
                  updates, or propose a topic you would like to share.
                </p>
                <External href={discord}>Discuss a session on Discord</External>
              </div>
              <span className="events-index">DATES / TO BE ANNOUNCED</span>
            </div>
          </div>
        </section>
        <section className="section community-section" id="community">
          <div className="container">
            <Label number="05 / COMMUNITY">PEOPLE ARE THE POINT</Label>
            <div className="split-intro">
              <h2>
                Find your people.
                <br />
                <span>Build momentum.</span>
              </h2>
              <div>
                <p>
                  New to coding or already building? You can join from Rwanda or
                  anywhere else. Start in #introductions, share what you are
                  learning, then bring a question or idea to the community.
                </p>
                <MagneticLink
                  className="button button-blue"
                  href={discord}
                  target="_blank"
                  rel="noreferrer"
                >
                  Join our Discord <ArrowUpRight size={17} />
                </MagneticLink>
              </div>
            </div>
            <div className="about-principles community-start">
              <article>
                <span>01 / SAY HELLO</span>
                <h3>Introduce yourself</h3>
                <p>
                  Use #introductions on Discord to share your interests, what
                  you're learning, and what you'd like to build.
                </p>
              </article>
              <article>
                <span>02 / GET INVOLVED</span>
                <h3>Find your first contribution</h3>
                <p>
                  Explore our public repositories and #project-collaboration.
                  Start with a question, documentation, or a small improvement.
                </p>
              </article>
              <article>
                <span>03 / KEEP GROWING</span>
                <h3>Ask for feedback</h3>
                <p>
                  Bring a specific question to #help-and-support or #mentorship,
                  and share your progress in #showcase.
                </p>
              </article>
            </div>
            <div className="list-heading">
              <span>THE PEOPLE BEHIND CODESOCIETY</span>
              <span>FOUNDER / CO-FOUNDERS</span>
            </div>
            <div className="founder-grid">
              {founders.map((f) => (
                <article className="founder-card" key={f.name}>
                  <div className="founder-monogram" aria-hidden="true">
                    {f.name
                      .split(" ")
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div className="founder-meta">
                    <span>{f.role}</span>
                    <span>{f.location}</span>
                  </div>
                  <h3>{f.name}</h3>
                  <p className="founder-focus">{f.focus}</p>
                  <p className="founder-bio">{f.bio}</p>
                </article>
              ))}
            </div>
            <div className="mentorship-panel">
              <div>
                <span className="channel-label">MENTORSHIP & FEEDBACK</span>
                <h3>Learn with people who build.</h3>
                <p>
                  A useful conversation starts with a specific question. Share
                  what you are working on, what you have tried, and where you
                  need a second perspective.
                </p>
                <a
                  className="text-link"
                  href={discord}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ask about mentorship on Discord <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="mentorship-topics">
                {[
                  {
                    name: "Bring your code",
                    focus:
                      "Explain a tricky bug or a design decision. Give others enough context to offer useful feedback.",
                  },
                  {
                    name: "Share your direction",
                    focus:
                      "Talk through what you want to learn and turn a broad goal into a manageable next step.",
                  },
                  {
                    name: "Pass it forward",
                    focus:
                      "Document what helped you. Your explanation might be exactly what the next person needs.",
                  },
                ].map((topic, index) => (
                  <article key={topic.name}>
                    <span>0{index + 1}</span>
                    <div>
                      <h4>{topic.name}</h4>
                      <p>{topic.focus}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="discord-panel">
              <div className="discord-intro">
                <span>A PREVIEW OF OUR DISCORD CHANNELS</span>
                <h3>
                  There is a place
                  <br />
                  for every question.
                </h3>
                <p>
                  Find a conversation that meets you where you are. Introduce
                  yourself, ask for a second pair of eyes, or share something
                  you are proud to have built. This is a preview; join the
                  server to open the channels.
                </p>
                <External href={discord}>Join our Discord</External>
              </div>
              <div className="channel-groups">
                <div>
                  <span className="channel-label">EVENTS</span>
                  <span className="channel-item">
                    <CalendarDays size={16} /> Events
                  </span>
                </div>
                <div>
                  <span className="channel-label">TEXT CHANNELS</span>
                  <div className="channel-list">
                    {channels.map((c) => (
                      <span className="channel-item" key={c}>
                        <span>#</span> {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="channel-label">VOICE CHANNELS</span>
                  <span className="channel-item">
                    <Mic2 size={16} /> General
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section journal-section" id="blog">
          <div className="container">
            <Label number="06 / JOURNAL">IDEAS, SHARED OPENLY</Label>
            <div className="journal-update">
              <h2>
                Community writing <span>is coming.</span>
              </h2>
              <p>
                No articles are published yet. Have a technical lesson or
                project story to share? Pitch your idea in Discord.
              </p>
              <External href={discord}>Propose an article</External>
            </div>
          </div>
        </section>
        <section className="section partners-section" id="partners">
          <div className="container">
            <Label number="07 / PARTNERSHIPS">WORK WITH CODESOCIETY</Label>
            <div className="split-intro">
              <h2>
                Let's build
                <br />
                <span>something useful.</span>
              </h2>
              <div>
                <p>
                  Help create more opportunities for people to learn and build.
                  We welcome organizations interested in practical technical
                  education, open source, and a stronger engineering community.
                </p>
                <p>
                  Host a session, share expertise, support a community project,
                  or propose a collaboration. Tell us what you have in mind and
                  who it could help.
                </p>
                <MagneticLink className="button button-ink" href="#contact">
                  Start a conversation <ArrowRight size={17} />
                </MagneticLink>
              </div>
            </div>
          </div>
        </section>
        <section className="section contact-section" id="contact">
          <div className="container">
            <Label number="08 / CONTACT">START HERE</Label>
            <div className="split-intro">
              <h2>
                Have an idea?
                <br />
                <span>Let's talk.</span>
              </h2>
              <div>
                <p>
                  For partnerships, session proposals, or community questions,
                  contact CodeSociety on WhatsApp. Include your idea and who it
                  could help. For learning and project discussions, join
                  Discord.
                </p>
                <a
                  className="contact-link"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp <ArrowUpRight size={25} />
                </a>
                <External href={discord}>Join our Discord</External>
                <p className="contact-detail">+250 791 980 789 · CodeSociety</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div>
              <a className="brand footer-brand" href="#home">
                <Mark light />
                <span>
                  CodeSociety<span className="brand-period">.</span>
                </span>
              </a>
              <p>Founded in Rwanda. Building everywhere.</p>
            </div>
            <div className="footer-links">
              <a href="#about">About</a>
              <a href="#projects">Open source</a>
              <a href="#community">Community</a>
              <a href="#contact">Contact</a>
              <a href="#partners">Partnerships</a>
              <a href="#blog">Journal status</a>
              <a href="/code-of-conduct.html">Code of conduct</a>
              <a href="/privacy.html">Privacy</a>
            </div>
            <nav className="social-links" aria-label="Social media">
              <span>FOLLOW CODESOCIETY</span>
              <a href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp <small>+250 791 980 789</small>
              </a>
              <a
                href="https://www.linkedin.com/company/145650396/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <small>CodeSociety</small>
              </a>
              <a href={discord} target="_blank" rel="noreferrer">
                Join our Discord <ArrowUpRight size={16} />
              </a>
              <a href={github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={16} />
              </a>
            </nav>
            <a className="footer-return" href="#home">
              BACK TO TOP <ArrowRight size={16} />
            </a>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} CODESOCIETY</span>
            <span>LEARN TOGETHER · BUILD IN THE OPEN</span>
            <span>RWANDA → EVERYWHERE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
export default App;
