export function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot"></span> HELLO, I’M ARMAAN SARASWAT
        </p>
        <p className="hero-meta">SOFTWARE DEVELOPER · HYDERABAD, INDIA</p>
        <h1 id="hero-title">
          I build useful
          <br />
          software, with <em>care.</em>
        </h1>
        <p className="hero-intro">
          I’m a software developer at OpenText. I like building the dependable
          systems behind great products—and shaping practical tools that make
          everyday work easier.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            Explore my work <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-note">
          <span className="note-line"></span>
          <span>Thoughtful by design. Reliable by default.</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Portrait of Armaan Saraswat">
        <div className="art-grid" aria-hidden="true"></div>
        <div className="art-orbit orbit-one" aria-hidden="true"></div>
        <div className="art-orbit orbit-two" aria-hidden="true"></div>
        <div className="portrait-frame">
          <img
            src="/assets/img/DSC_9695%20(1).JPG"
            alt="Armaan Saraswat"
            fetchPriority="high"
          />
        </div>
        <div className="art-label label-top">
          <span>ARMAAN / 2026</span>
          <span>SOFTWARE ENGINEER</span>
        </div>
        <div className="art-card">
          <span className="card-kicker">
            <i></i> CURRENTLY
          </span>
          <strong>
            Software developer
            <br />
            at OpenText
          </strong>
          <span className="card-foot">Backend · APIs · Product systems</span>
        </div>
        <span className="art-spark" aria-hidden="true">
          ✳
        </span>
      </div>
      <a className="scroll-cue" href="#about">
        <span></span> SCROLL TO EXPLORE
      </a>
    </section>
  );
}

export function About() {
  return (
    <section className="intro-band" id="about" aria-labelledby="about-title">
      <div className="wrap intro-grid">
        <div>
          <p className="eyebrow eyebrow-light">A LITTLE ABOUT ME</p>
          <h2 id="about-title">
            Curious mind.
            <br />
            <em>Builder’s mindset.</em>
          </h2>
        </div>
        <div className="about-copy">
          <p>
            I’m a software developer at OpenText, where I work on systems that
            help teams get important work done. I’m drawn to the parts of
            engineering where thoughtful design meets practical problem-solving:
            making a service clearer, a workflow smoother, or a product more
            dependable.
          </p>
          <p>
            My day-to-day work leans toward backend engineering, and I enjoy
            exploring the full picture too — from data and APIs to the interface
            a person actually uses. I value learning in public, asking better
            questions, and making every iteration a little more useful.
          </p>
          <a className="text-link text-link-light" href="#experience">
            A bit more about my journey <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section
      className="work-section section-space"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THINGS I’VE BUILT</p>
            <h2 id="work-title">
              Selected <em>work.</em>
            </h2>
          </div>
          <p className="section-aside">
            A few ideas shaped into useful, working software.
          </p>
        </div>

        <article className="project-card project-featured">
          <div
            className="project-visual vul-visual"
            aria-label="SecureSphere security dashboard concept preview"
          >
            <div className="dashboard-window">
              <div className="window-top">
                <span className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span>SECURESPHERE / OVERVIEW</span>
                <span>● CONCEPT</span>
              </div>
              <div className="dash-title">
                <span>Security overview</span>
                <span className="dash-date">TODAY ↗</span>
              </div>
              <div className="dash-metrics">
                <div>
                  <span>OPEN FINDINGS</span>
                  <strong>1,248</strong>
                  <small>Across tracked systems</small>
                </div>
                <div>
                  <span>HIGH PRIORITY</span>
                  <strong className="metric-warn">08</strong>
                  <small>Needs a closer look</small>
                </div>
                <div>
                  <span>LAST SYNC</span>
                  <strong>09:42</strong>
                  <small>Feed is up to date</small>
                </div>
              </div>
              <div className="dash-chart">
                <div className="chart-label">
                  FINDINGS OVER TIME <span>LAST 7 DAYS</span>
                </div>
                <div className="chart-bars" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
            </div>
            <span className="visual-stamp">01 — UI CONCEPT</span>
          </div>
          <div className="project-details">
            <p className="project-type">PERSONAL PROJECT · FULL-STACK</p>
            <h3>SecureSphere</h3>
            <p className="project-summary">
              A clearer way to keep an eye on software vulnerabilities.
              SecureSphere brings live security data into a focused workspace
              where findings are easier to search, understand, and act on.
            </p>
            <div className="build-notes">
              <div>
                <span>THE CHALLENGE</span>
                <p>
                  Security feeds change constantly, and raw records can be
                  difficult to scan.
                </p>
              </div>
              <div>
                <span>HOW IT WORKS</span>
                <p>
                  NVD data flows through a Spring API into a React dashboard
                  with filters, pagination, and PostgreSQL storage.
                </p>
              </div>
              <div>
                <span>ENGINEERING FOCUS</span>
                <p>
                  JWT sign-in and role-based access protect the workspace;
                  caching and code splitting help keep it responsive.
                </p>
              </div>
            </div>
            <div className="tag-list">
              <span>Spring Boot</span>
              <span>React</span>
              <span>PostgreSQL</span>
              <span>REST APIs</span>
            </div>
            <div className="project-links">
              <a
                href="https://github.com/Codelikeamachine"
                target="_blank"
                rel="noreferrer"
              >
                Visit my GitHub profile <span aria-hidden="true">↗</span>
              </a>
              <span className="project-number">01 / 02</span>
            </div>
          </div>
        </article>

        <article className="project-card project-secondary">
          <div
            className="project-visual finance-visual"
            aria-label="Personal finance tracker preview"
          >
            <div className="finance-window">
              <div className="finance-top">
                <span>YOUR MONEY, IN FOCUS</span>
                <span className="finance-avatar">AS</span>
              </div>
              <div className="finance-balance">
                <span>MONTHLY SPENDING</span>
                <strong>₹ 24,680</strong>
                <small>Across your everyday categories</small>
              </div>
              <div className="finance-content">
                <div className="donut-chart">
                  <div>
                    <strong>68%</strong>
                    <span>OF BUDGET</span>
                  </div>
                </div>
                <div className="category-list">
                  <div>
                    <i className="cat-green"></i>
                    <span>Essentials</span>
                    <b>₹ 12,400</b>
                  </div>
                  <div>
                    <i className="cat-blue"></i>
                    <span>Food & dining</span>
                    <b>₹ 6,180</b>
                  </div>
                  <div>
                    <i className="cat-yellow"></i>
                    <span>Everything else</span>
                    <b>₹ 6,100</b>
                  </div>
                </div>
              </div>
            </div>
            <span className="visual-stamp">02 — UI CONCEPT</span>
          </div>
          <div className="project-details">
            <p className="project-type">PERSONAL PROJECT · DESKTOP APP</p>
            <h3>Money, made visible.</h3>
            <p className="project-summary">
              A small finance companion that turns everyday spending into
              something you can actually understand. It brings transaction
              history, budgets, and simple visual summaries together in one
              place.
            </p>
            <div className="build-notes">
              <div>
                <span>THE CHALLENGE</span>
                <p>
                  Transactions alone don’t make it easy to spot a habit or
                  notice a budget drifting.
                </p>
              </div>
              <div>
                <span>HOW IT WORKS</span>
                <p>
                  A local SQLite store keeps the history organized, while charts
                  make patterns easier to see over time.
                </p>
              </div>
              <div>
                <span>ENGINEERING FOCUS</span>
                <p>
                  Category budgets and configurable spending alerts turn the
                  data into a practical nudge.
                </p>
              </div>
            </div>
            <div className="tag-list">
              <span>Python</span>
              <span>Tkinter</span>
              <span>SQLite</span>
              <span>Matplotlib</span>
            </div>
            <div className="project-links">
              <a
                href="https://github.com/Codelikeamachine"
                target="_blank"
                rel="noreferrer"
              >
                Visit my GitHub profile <span aria-hidden="true">↗</span>
              </a>
              <span className="project-number">02 / 02</span>
            </div>
          </div>
        </article>
        <p className="project-note">
          More experiments and ideas are always in progress. Find me on{" "}
          <a
            href="https://github.com/Codelikeamachine"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export function Principles() {
  return (
    <section className="principles-section" aria-labelledby="principles-title">
      <div className="wrap principles-inner">
        <div className="principles-heading">
          <p className="eyebrow">HOW I LIKE TO BUILD</p>
          <h2 id="principles-title">
            Small details.
            <br />
            <em>Stronger software.</em>
          </h2>
          <p>
            The best solution makes sense to the person using it and stays
            dependable behind the scenes.
          </p>
        </div>
        <div className="principle-list">
          <article className="principle-item">
            <span>01</span>
            <div>
              <h3>Start with the real problem</h3>
              <p>
                Understand the workflow first. Clear requirements make better
                software than adding features for their own sake.
              </p>
            </div>
            <span className="principle-mark" aria-hidden="true">
              ↗
            </span>
          </article>
          <article className="principle-item">
            <span>02</span>
            <div>
              <h3>Make the foundations reliable</h3>
              <p>
                Good APIs, thoughtful data handling, and security built into the
                design make everything above them stronger.
              </p>
            </div>
            <span className="principle-mark" aria-hidden="true">
              ↗
            </span>
          </article>
          <article className="principle-item">
            <span>03</span>
            <div>
              <h3>Refine the experience</h3>
              <p>
                Performance, accessibility, and clear feedback are part of the
                product—not polish to save for later.
              </p>
            </div>
            <span className="principle-mark" aria-hidden="true">
              ↗
            </span>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Toolkit() {
  return (
    <section className="toolkit-section" aria-labelledby="toolkit-title">
      <div className="wrap toolkit-grid">
        <div className="toolkit-intro">
          <p className="eyebrow eyebrow-light">MY TOOLKIT</p>
          <h2 id="toolkit-title">
            The right tool
            <br />
            for the <em>right reason.</em>
          </h2>
          <p>
            Technology is a means to a useful result. These are some of the
            tools I reach for to make one.
          </p>
        </div>
        <div className="skill-groups">
          <div className="skill-row">
            <span className="skill-index">01</span>
            <div>
              <h3>Backend & APIs</h3>
              <p>Java · Spring Boot · REST · Microservices</p>
            </div>
            <span className="skill-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
          <div className="skill-row">
            <span className="skill-index">02</span>
            <div>
              <h3>Web & interfaces</h3>
              <p>React · JavaScript · Angular · HTML & CSS</p>
            </div>
            <span className="skill-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
          <div className="skill-row">
            <span className="skill-index">03</span>
            <div>
              <h3>Data & search</h3>
              <p>SQL · PostgreSQL · MySQL · OpenSearch</p>
            </div>
            <span className="skill-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
          <div className="skill-row">
            <span className="skill-index">04</span>
            <div>
              <h3>Cloud & delivery</h3>
              <p>AWS · Docker · CI/CD · Git · Maven</p>
            </div>
            <span className="skill-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
          <div className="skill-row">
            <span className="skill-index">05</span>
            <div>
              <h3>Exploring now</h3>
              <p>Python · AI integrations · System design</p>
            </div>
            <span className="skill-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section
      className="journey-section section-space"
      id="experience"
      aria-labelledby="journey-title"
    >
      <div className="wrap journey-grid">
        <div className="journey-heading">
          <p className="eyebrow">THE PATH SO FAR</p>
          <h2 id="journey-title">
            Always <em>moving forward.</em>
          </h2>
          <p>
            Good work comes from staying curious, sharing ideas, and being
            willing to improve the details.
          </p>
          <a
            className="text-link"
            href="https://www.linkedin.com/in/ArmaanSaraswat"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-mark"></span>
            <div className="timeline-meta">
              <span>MAR 2025 — NOW</span>
              <span>HYDERABAD, INDIA</span>
            </div>
            <h3>Associate Software Developer</h3>
            <p className="timeline-company">OpenText · Full-time</p>
            <p>
              Contributing to enterprise lifecycle software across search, APIs,
              and customer-facing workflows. Recent work has included
              modernizing a search path, connecting AI-assisted workflows
              through MCP, and improving e-signature experiences. I also help
              investigate production issues and keep services dependable as
              products evolve.
            </p>
          </article>
          <article className="timeline-item">
            <span className="timeline-mark"></span>
            <div className="timeline-meta">
              <span>OCT 2024 — MAR 2025</span>
              <span>BENGALURU, INDIA</span>
            </div>
            <h3>Engineering Intern</h3>
            <p className="timeline-company">OpenText</p>
            <p>
              Worked across build and release workflows, dependency updates, and
              automated validation. The experience taught me how careful
              engineering practices help large products stay consistent, secure,
              and easier to maintain.
            </p>
          </article>
          <article className="timeline-item">
            <span className="timeline-mark"></span>
            <div className="timeline-meta">
              <span>2021 — 2025</span>
              <span>BHUBANESWAR, INDIA</span>
            </div>
            <h3>B.Tech, Computer Science & Engineering</h3>
            <p className="timeline-company">
              Kalinga Institute of Industrial Technology
            </p>
            <p>
              Studied the foundations of computing and software, from data
              structures and algorithms to databases and operating systems.
            </p>
          </article>
        </div>
        <div className="learning-strip">
          <span className="learning-label">ALWAYS LEARNING</span>
          <span>Cloud & AI foundations</span>
          <i aria-hidden="true"></i>
          <span>Generative AI</span>
          <i aria-hidden="true"></i>
          <span>Algorithms & problem-solving</span>
        </div>
      </div>
    </section>
  );
}

export function ContactSection({
  copyStatus,
  onCopyEmail,
}: {
  copyStatus: string;
  onCopyEmail: () => void;
}) {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="wrap contact-inner">
        <div className="contact-topline">
          <span>HAVE A GOOD ONE IN MIND?</span>
          <span>
            LET’S MAKE IT REAL <b>↘</b>
          </span>
        </div>
        <h2 id="contact-title">
          Let’s build
          <br />
          <em>something useful.</em>
        </h2>
        <p>
          I’m always glad to meet thoughtful people, hear about interesting
          problems, and talk about good software.
        </p>
        <div className="contact-actions">
          <a
            className="button button-lime"
            href="mailto:armaansaraswat1@gmail.com?subject=Hello%20Armaan"
          >
            Say hello <span aria-hidden="true">↗</span>
          </a>
          <button
            className="copy-email"
            onClick={onCopyEmail}
            type="button"
            data-copy-email="armaansaraswat1@gmail.com"
          >
            armaansaraswat1@gmail.com <span aria-hidden="true">⧉</span>
          </button>
        </div>
        <p className="copy-status" aria-live="polite">
          {copyStatus}
        </p>
      </div>
    </section>
  );
}
