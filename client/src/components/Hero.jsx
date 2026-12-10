
import { Code2, BriefcaseBusiness, ArrowRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="availability">
          <span className="status-dot"></span>
          Available for freelance projects
        </span>

        <p className="hero-intro">Hello, I'm</p>

        <h1>
          Haider Ali <span>Qureshi</span>
        </h1>

        <h2>Full-Stack Web Developer</h2>

        <p className="hero-description">
          I build modern, responsive websites and practical web
          applications using React.js, ASP.NET Core and SQL Server.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            View My Work <ArrowRight size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/Haider281"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Code2 size={20} />
          </a>

          <a
            href="https://linkedin.com/in/haiderali281"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BriefcaseBusiness size={20} />
          </a>
        </div>
      </div>

      <div className="hero-card">
        <div className="code-window">
          <div className="code-header">
            <span></span><span></span><span></span>
            <small>developer.js</small>
          </div>

          <pre>
{`const developer = {
  name: "Haider Ali Qureshi",
  role: "Full-Stack Developer",
  frontend: "React.js",
  backend: "ASP.NET Core",
  database: "SQL Server",
  passion: "Building solutions"
};`}
          </pre>
        </div>
      </div>
    </section>
  );
}

export default Hero;
