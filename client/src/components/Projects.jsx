
import { Code2, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "JobConnect",
    description:
      "A job portal API with authentication, role-based authorization and database integration.",
    tech: "ASP.NET Core • C# • SQL Server • JWT",
    status: "Completed",
    github: "https://github.com/Haider281"
  },
  {
    title: "Restaurant Website",
    description:
      "A responsive restaurant website with menu, gallery and customer enquiry features.",
    tech: "React.js • JavaScript • CSS",
    status: "In Progress",
    github: "https://github.com/Haider281"
  },
  {
    title: "Business Management App",
    description:
      "A planned application demonstrating CRUD operations and full-stack integration.",
    tech: "React.js • ASP.NET Core • SQL Server",
    status: "Planned",
    github: "https://github.com/Haider281"
  }
];

function Projects() {
  return (
    <section className="section section-light" id="projects">
      <div className="section-heading">
        <span>MY RECENT WORK</span>
        <h2>Featured Projects</h2>
      </div>

      <div className="card-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-preview">
              <Code2 size={42} />
            </div>

            <div className="project-details">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.tech}</small>

              <p className="project-status">
                Status: {project.status}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={17} /> GitHub
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
