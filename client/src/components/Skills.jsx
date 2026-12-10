
const skills = [
  "C#", "ASP.NET Core", "React.js",
  "JavaScript", "HTML5", "CSS3",
  "SQL Server", "Entity Framework Core",
  "REST APIs", "Git & GitHub"
];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <span>MY TECHNICAL TOOLKIT</span>
        <h2>Skills & Technologies</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-item" key={skill}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
