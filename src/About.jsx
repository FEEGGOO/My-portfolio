/*
export default function About() {
    return (
        <div className="about-portfolio">
            <h2>Technologies i know</h2>
            <ol>
                <li>HTML</li>
                <li>PHP</li>
                <li>React</li>
            </ol>
        </div>
    );
}
*/

import "./About.css";

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="about-header">
        <div className="section-kicker">
          <span>01 /</span> ABOUT ME
        </div>

        <h2>
          I’m building my future <br />
          <span>in technology.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p className="lead-copy">
            I am an Information Technology student at the
            University of Lay Adventists of Kigali (UNILAK),
            with a strong interest in software engineering
            and web development.
          </p>

          <p>
            I enjoy learning through practical projects,
            exploring new technologies and finding ways
            to solve real-world problems. I also have an
            interest in computer maintenance, networking
            and IT support.
          </p>

          <p>
            My goal is to grow into a dependable technology
            professional, contribute to meaningful projects
            and learn from experienced developers and IT teams.
          </p>

          <a className="underlined-link" href="#contact">
            More about me <span>↗</span>
          </a>
        </div>

        <div className="about-panel">
          <div className="about-detail">
            <span className="detail-icon">⌘</span>
            <div>
              <span className="detail-label">EDUCATION</span>
              <strong>Information Technology</strong>
              <small>UNILAK · Kigali, Rwanda</small>
            </div>
          </div>

          <div className="about-detail">
            <span className="detail-icon">↗</span>
            <div>
              <span className="detail-label">CAREER INTEREST</span>
              <strong>Software & Web Development</strong>
              <small>Open to internships and opportunities</small>
            </div>
          </div>

          <div className="about-detail">
            <span className="detail-icon">⌖</span>
            <div>
              <span className="detail-label">LOCATION</span>
              <strong>Kigali, Rwanda</strong>
              <small>Open to remote collaboration</small>
            </div>
          </div>

          <div className="about-note">
            “Stay curious, keep learning, and build things that matter.”
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
