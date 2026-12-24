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
const whatsapp = "https://wa.me/250791980789";
const photo = (name: string) =>
  `${import.meta.env.BASE_URL}assets/founder/${name}`;
const nav = [
  ["About", "about"],
  ["Projects", "projects"],
  ["Learning", "learning"],
  ["Events", "events"],
  ["Community", "community"],
  ["Journal", "blog"],
  ["Partners", "partners"],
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
    name: "Edouard",
    role: "Founder",
    location: "Kigali, Rwanda",
    focus: "Backend engineering, AI, developer tools",
    bio: "Started CodeSociety to bring developers together around learning and real projects.",
    image: "Edouard.jpg",
  },
  {
    name: "Adriaan Mol",
    role: "Co-founder",
    location: "Amsterdam, Netherlands",
    focus: "Embedded systems and connected hardware",
    bio: "Works across firmware, hardware-software integration, and reliable connected systems.",
    image: "Adriaan.jpg",
  },
  {
    name: "Lukas Hartmann",
    role: "Co-founder",
    location: "Dortmund, Germany",
    focus: "Software engineering",
    bio: "Helping build a global community for developers from Dortmund, Germany.",
    image: "ozlem.jpg",
  },
  {
    name: "Nayani Srishti",
    role: "Co-founder",
    location: "Chennai, India",
    focus: "Security, systems, and resilient infrastructure",
    bio: "Helps build a disciplined engineering community through projects and mentorship.",
    image: "Nayani.jpg",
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
        Loading public work from GitHub…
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
            <span>★ {repo.stargazers_count}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

function App() {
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
    if (
      typeof IntersectionObserver === "undefined" ||
      !window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );

    main.current?.querySelectorAll("[data-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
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
              <a href={`#${id}`} key={id} onClick={close}>
                {label}
              </a>
            ))}
            <a className="nav-join" href="#community" onClick={close}>
              Join us <ArrowUpRight size={15} />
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
          <figure className="hero-scene">
            <div className="hero-image-frame">
              <img
                src={`${import.meta.env.BASE_URL}assets/hero/codesociety-session.jpeg`}
                alt="CodeSociety developers collaborating during a Kigali build night"
                width={1344}
                height={756}
                fetchPriority="high"
              />
            </div>
            <figcaption>KIGALI / BUILD NIGHT</figcaption>
          </figure>
          <div className="hero-bottom">
            <p>
              Founded in Rwanda, CodeSociety brings engineers and curious
              builders together to learn, make useful things, and grow in the
              open.
            </p>
            <div className="hero-actions">
              <MagneticLink className="button button-ink" href="#about">
                Discover CodeSociety <ArrowUpRight size={17} />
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
        </section>
        <section className="section about-section" id="about">
          <div className="container">
            <Label number="01 / ABOUT">A PLACE TO BUILD WITH OTHERS</Label>
            <div className="split-intro" data-reveal>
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
                  Meet the community <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div
              className="about-principles"
              aria-label="What guides CodeSociety"
              data-reveal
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
            <div className="split-intro" data-reveal>
              <h2>
                Built in public.
                <br />
                <span>Better together.</span>
              </h2>
              <div>
                <p>
                  Discover public projects from the CodeSociety GitHub
                  organization. Read the code, follow the ideas, and find your
                  place to contribute.
                </p>
                <External>Visit our GitHub</External>
              </div>
            </div>
            <ProjectExplorer />
          </div>
        </section>
        <section className="section learning-section" id="learning">
          <div className="container">
            <Label number="03 / LEARNING">FOLLOW YOUR CURIOSITY</Label>
            <div className="learning-layout" data-reveal>
              <div>
                <h2>
                  Keep learning.
                  <br />
                  <span>Keep making.</span>
                </h2>
                <p>
                  No one grows alone. Explore a direction, put the ideas into
                  practice, and share what you discover with the next person.
                </p>
              </div>
              <div className="resource-list">
                <a href="https://roadmap.sh" target="_blank" rel="noreferrer">
                  <BookOpen size={23} />
                  <span>
                    <small>RESOURCE / 01</small>
                    <strong>Technical roadmaps</strong>
                    <span>Find a path through the fundamentals.</span>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
                <a href="#blog">
                  <Asterisk size={23} />
                  <span>
                    <small>RESOURCE / 02</small>
                    <strong>Community notes</strong>
                    <span>Ideas and lessons from the work.</span>
                  </span>
                  <ArrowUpRight size={18} />
                </a>
                <a href="#events">
                  <Mic2 size={23} />
                  <span>
                    <small>RESOURCE / 03</small>
                    <strong>Talks and sessions</strong>
                    <span>Learn in conversation with others.</span>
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
            <div className="events-layout" data-reveal>
              <div className="events-icon">
                <CalendarDays size={42} strokeWidth={1.3} />
              </div>
              <div>
                <h2>
                  Come for the ideas.
                  <br />
                  <span>Stay for the people.</span>
                </h2>
                <p>
                  Our community makes room for technical talks, shared learning,
                  and project conversations. New events will be listed here when
                  dates are confirmed.
                </p>
                <External>Follow announcements</External>
              </div>
              <span className="events-index">DATES / TO BE ANNOUNCED</span>
            </div>
          </div>
        </section>
        <section className="section community-section" id="community">
          <div className="container">
            <Label number="05 / COMMUNITY">PEOPLE ARE THE POINT</Label>
            <div className="split-intro" data-reveal>
              <h2>
                Find your people.
                <br />
                <span>Find your momentum.</span>
              </h2>
              <div>
                <p>
                  Ask for help, share what you know, and work alongside people
                  who take the craft seriously. Our Discord has spaces for
                  learning, collaboration, mentorship, and the everyday
                  conversations between them.
                </p>
                <MagneticLink
                  className="button button-blue"
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Find community links <ArrowUpRight size={17} />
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
                <article className="founder-card" key={f.name} data-reveal>
                  <div className="founder-photo">
                    <img
                      src={photo(f.image)}
                      alt={`${f.name === "Edouard" ? "Illustration" : "Portrait"} supplied for ${f.name}`}
                      loading="lazy"
                    />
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
            <div className="coach-placeholder" data-reveal>
              <div>
                <span className="channel-label">ACTIVE COACHES</span>
                <h3>Learn with people who build.</h3>
                <p>
                  Sample profiles for layout preview. Coach names and
                  specialties are dummy data. Replace them with confirmed
                  details before launch.
                </p>
              </div>
              <div className="coach-slots">
                {[
                  {
                    name: "Amina Niyonsenga",
                    focus: "Backend engineering · Python",
                  },
                  { name: "Samuel Okafor", focus: "Applied AI · RAG systems" },
                  {
                    name: "Leila Mensah",
                    focus: "Systems · Cloud infrastructure",
                  },
                ].map((coach) => (
                  <article key={coach.name}>
                    <div
                      className="coach-photo-placeholder"
                      aria-label={`Photo placeholder for ${coach.name}`}
                    >
                      PHOTO TO ADD
                    </div>
                    <span>SAMPLE PROFILE</span>
                    <strong>{coach.name}</strong>
                    <small>{coach.focus}</small>
                    <small>Available on Discord · placeholder</small>
                  </article>
                ))}
              </div>
            </div>
            <div className="discord-panel">
              <div className="discord-intro">
                <span>INSIDE THE COMMUNITY</span>
                <h3>
                  There is a place
                  <br />
                  for every question.
                </h3>
                <p>
                  A snapshot of the channels that keep CodeSociety connected.
                </p>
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
            <div className="split-intro" data-reveal>
              <h2>
                What we learn
                <br />
                <span>is worth sharing.</span>
              </h2>
              <div>
                <p>
                  Notes from the work, experiments in progress, and useful ideas
                  from the community. The journal will grow with its
                  contributors.
                </p>
                <External>Explore community work</External>
              </div>
            </div>
            <div className="journal-foot">
              <span>ARTICLES COMING SOON</span>
              <span>CONNECTED BY CODE</span>
              <span>BUILT IN THE OPEN</span>
            </div>
          </div>
        </section>
        <section className="section partners-section" id="partners">
          <div className="container">
            <Label number="07 / PARTNERSHIPS">WORK WITH CODESOCIETY</Label>
            <div className="split-intro" data-reveal>
              <h2>
                Let's build
                <br />
                <span>something useful.</span>
              </h2>
              <div>
                <p>
                  We welcome organizations that care about technical learning,
                  open collaboration, and a stronger global engineering
                  community. If our work aligns, we would like to hear from you.
                </p>
                <MagneticLink className="button button-ink" href="#contact">
                  Start a conversation <ArrowUpRight size={17} />
                </MagneticLink>
              </div>
            </div>
          </div>
        </section>
        <section className="section contact-section" id="contact">
          <div className="container">
            <Label number="08 / CONTACT">START HERE</Label>
            <div className="split-intro" data-reveal>
              <h2>
                Have an idea?
                <br />
                <span>Let's talk.</span>
              </h2>
              <div>
                <p>
                  Questions, collaborations, and partnership ideas are welcome.
                  Message CodeSociety on WhatsApp at +250 791 980 789 to get in
                  touch.
                </p>
                <a
                  className="contact-link"
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  Chat on WhatsApp <ArrowUpRight size={25} />
                </a>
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
            </div>
            <nav className="social-links" aria-label="Social media">
              <span>FOLLOW CODESOCIETY</span>
              <a href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp <small>+250 791 980 789</small>
              </a>
              <a
                href="https://www.linkedin.com/company/kodesociety/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <small>KodeSociety · unverified</small>
              </a>
              <a
                href="https://x.com/KodeSociety"
                target="_blank"
                rel="noreferrer"
              >
                X <small>@KodeSociety · unverified</small>
              </a>
              <a
                href="https://www.instagram.com/kodesociety/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram <small>@KodeSociety · unverified</small>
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
