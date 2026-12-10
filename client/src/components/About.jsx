
function About() {
  return (
    <section className="section" id="about">
      <div className="section-heading">
        <span>GET TO KNOW ME</span>
        <h2>About Me</h2>
      </div>

      <div className="about-content">
        <div>
          <h3>Turning ideas into digital solutions.</h3>
          <p>
            I'm Haider Ali Qureshi, a Full-Stack Web Developer
            interested in building modern and user-friendly
            web applications.
          </p>
          <p>
            I work with React.js, C#, ASP.NET Core Web API
            and SQL Server. I enjoy solving problems and
            developing practical solutions for businesses.
          </p>
        </div>

        <div className="about-facts">
          <div><strong>Frontend</strong><span>React.js</span></div>
          <div><strong>Backend</strong><span>ASP.NET Core</span></div>
          <div><strong>Database</strong><span>SQL Server</span></div>
          <div><strong>Language</strong><span>C# / JavaScript</span></div>
        </div>
      </div>
    </section>
  );
}

export default About;
