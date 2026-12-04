/*import About from './About'
import './App.css'
import './assets/About.css'
function App(){
  return (
<div className='my-portfolio'>
    <div>
      <h1>My Portfolio</h1>
      <p>Welcome to my portfolio!</p>
      <p> My name is Jean Claude i'm a university student Year 3 at UNILAK </p>
      <About></About>
    </div>
    </div>
  );
}
export default App;
*/
import { useState } from "react";
import heroImage from "./assets/hero.png";
import "./App.css";

const profile = {
  name: "Jean Claude Nseingiyumva",
  shortName: "Jean Claude.",
  email: "feggoltd@gmail.com",
  github: "https://github.com/FEEGGOO",
  linkedin: "https://www.linkedin.com/", // Replace with your LinkedIn profile URL
  location: "Kigali, Rwanda",
};

const skillGroups = [
  {
    title: "Web development",
    skills: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    title: "Application development",
    skills: ["Flutter", "Dart", "PHP", "Git & GitHub"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "SQLite", "Database Fundamentals"],
  },
  {
    title: "IT & networking",
    skills: ["Computer Maintenance", "Networking", "Security Fundamentals"],
  },
];

const projects = [
  {
    number: "01",
    category: "FLUTTER · SQLITE",
    title: "My Study Planner",
    description:
      "A student-focused mobile application designed to help organise study activities and keep academic tasks in one place.",
    tags: ["Flutter", "Dart", "SQLite"],
    link: "https://github.com/FEEGGOO",
    linkLabel: "View on GitHub ↗",
  },
  {
    number: "02",
    category: "SOFTWARE CONCEPT · EDUCATION",
    title: "FEGGO School Cashless",
    description:
      "A school cashless-payment concept designed to reduce cash handling and help parents monitor student spending and transactions.",
    tags: ["System Design", "Payments", "User Experience"],
    status: "Concept project",
  },
  {
    number: "03",
    category: "ACADEMIC RESEARCH · NETWORKING",
    title: "Network Security & Performance in SMEs",
    description:
      "An academic research interest focused on practical network security, reliability and performance for small and medium-sized businesses.",
    tags: ["Networking", "Security", "Performance"],
    status: "Academic research",
  },
];

/* Official Brand SVG Icons */
function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      {/* HEADER / NAVBAR */}
      <header className="site-header">
        <div className="nav-container">
          <a href="#home" className="brand">
            <span className="brand-code">&lt;/&gt;</span>
            <span>{profile.shortName}</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>
              Skills
            </a>
            <a href="#work" onClick={() => setMenuOpen(false)}>
              Work
            </a>
            <a
              href="#contact"
              className="nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              INFORMATION TECHNOLOGY · KIGALI, RWANDA
            </div>

            <h1>
              I’m Jean Claude,
              <br />
              an aspiring
              <br />
              <span>Web Developer.</span>
            </h1>

            <p className="hero-description">
              I’m an Information Technology student passionate about software
              engineering, web development and building useful digital
              solutions. I enjoy learning, solving problems and turning ideas
              into working applications.
            </p>

            <div className="hero-actions">
              <a href="#work" className="btn-primary">
                Explore my work <span>↗</span>
              </a>
              <a href="#contact" className="btn-ghost">
                Contact me <span>↗</span>
              </a>
            </div>

            <a href="#about" className="scroll-down" aria-label="Scroll to About">
              ↓
            </a>
          </div>

          <div className="hero-visual">
            <div className="portrait-frame">
              <img
                src={heroImage}
                alt="Jean Claude Nseingiyumva"
                className="portrait-img"
              />
            </div>
          </div>
        </section>

        {/* 01 / ABOUT ME */}
        <section className="section" id="about">
          <div className="section-header">
            <span className="section-eyebrow">01 / ABOUT ME</span>
            <h2>I’m building my future in technology.</h2>
          </div>

          <div className="about-grid">
            <div className="about-bio">
              <p>
                I am an Information Technology student at the University of Lay
                Adventists of Kigali (UNILAK), with a strong interest in
                software engineering and web development.
              </p>
              <p>
                I enjoy learning through practical projects, exploring new
                technologies and finding ways to solve real-world problems. I
                also have an interest in computer maintenance, networking and IT
                support.
              </p>
              <p>
                My goal is to grow into a dependable technology professional,
                contribute to meaningful projects and learn from experienced
                developers and IT teams.
              </p>
              <a href="#work" className="text-link">
                More about me <span>↗</span>
              </a>
            </div>

            <div className="about-cards">
              <div className="info-card">
                <span className="info-icon">⌘</span>
                <div>
                  <span className="info-label">EDUCATION</span>
                  <h3>Information Technology</h3>
                  <p>UNILAK · Kigali, Rwanda</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">↗</span>
                <div>
                  <span className="info-label">CAREER INTEREST</span>
                  <h3>Software &amp; Web Development</h3>
                  <p>Open to internships and opportunities</p>
                </div>
              </div>

              <div className="info-card">
                <span className="info-icon">⌖</span>
                <div>
                  <span className="info-label">LOCATION</span>
                  <h3>Kigali, Rwanda</h3>
                  <p>Open to remote collaboration</p>
                </div>
              </div>

              <blockquote className="about-quote">
                “Stay curious, keep learning, and build things that matter.”
              </blockquote>
            </div>
          </div>
        </section>

        {/* 02 / SKILLS & TECHNOLOGIES */}
        <section className="section" id="skills">
          <div className="section-header">
            <span className="section-eyebrow">02 / SKILLS &amp; TECHNOLOGIES</span>
            <h2>
              My technical <span className="accent">toolkit.</span>
            </h2>
            <p className="section-subtitle">
              Technologies and practical areas I have worked with or am actively
              developing through coursework and personal projects.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.skills.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="section-note">
            I am continuously improving my skills through practice and hands-on
            projects.
          </p>
        </section>

        {/* 03 / SELECTED WORK */}
        <section className="section" id="work">
          <div className="section-header">
            <span className="section-eyebrow">03 / SELECTED WORK</span>
            <h2>Projects with purpose.</h2>
            <p className="section-subtitle">
              A selection of personal projects, software concepts and academic
              interests that reflect what I enjoy building.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-num">{project.number}</span>
                  <span className="project-cat">{project.category}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="project-footer">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      {project.linkLabel}
                    </a>
                  ) : (
                    <span className="project-status">{project.status}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 04 / GET IN TOUCH */}
        <section className="section" id="contact">
          <div className="contact-box">
            <div className="contact-main">
              <span className="section-eyebrow">04 / GET IN TOUCH</span>
              <span className="contact-kicker">HAVE AN OPPORTUNITY?</span>
              <h2>
                Let’s create
                <br />
                something meaningful.
              </h2>
              <p>
                I’m interested in internships, junior opportunities,
                collaborations and conversations about technology. If you
                believe I could contribute to your team, I would be happy to
                hear from you.
              </p>
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <MailIcon />
                <span>Email me ↗</span>
              </a>
            </div>

            <div className="contact-details">
              <a href={`mailto:${profile.email}`} className="contact-row">
                <span className="contact-icon mail-icon">
                  <MailIcon />
                </span>
                <div className="contact-text">
                  <span className="info-label">EMAIL</span>
                  <span className="contact-value">{profile.email}</span>
                </div>
              </a>

              <div className="contact-row">
                <span className="contact-icon location-icon">
                  <LocationIcon />
                </span>
                <div className="contact-text">
                  <span className="info-label">LOCATION</span>
                  <span className="contact-value">{profile.location}</span>
                </div>
              </div>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-icon github-icon">
                  <GitHubIcon />
                </span>
                <div className="contact-text">
                  <span className="info-label">GITHUB</span>
                  <span className="contact-value">github.com/FEEGGOO ↗</span>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-row"
              >
                <span className="contact-icon linkedin-icon">
                  <LinkedInIcon />
                </span>
                <div className="contact-text">
                  <span className="info-label">LINKEDIN</span>
                  <span className="contact-value">View LinkedIn profile ↗</span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-brand">
          <span className="footer-code">&lt;/&gt;</span>
          <div>
            <strong>{profile.shortName}</strong>
            <p>Designed with purpose. Built with curiosity.</p>
          </div>
        </div>

        <div className="footer-socials">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Jean Claude"
            title="Email"
          >
            <MailIcon />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <LinkedInIcon />
          </a>
        </div>

        <p className="footer-copy">© 2026 {profile.name}</p>
      </footer>
    </div>
  );
}