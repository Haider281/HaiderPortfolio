
import { Globe, Code2, Database } from "lucide-react";

function Services() {
  const services = [
    {
      icon: <Globe />,
      title: "Business Websites",
      description: "Modern, responsive websites for businesses, startups and individuals."
    },
    {
      icon: <Code2 />,
      title: "Web Application Development",
      description: "Interactive applications using React.js and ASP.NET Core."
    },
    {
      icon: <Database />,
      title: "API & Database Integration",
      description: "REST APIs, SQL Server integration and backend functionality."
    }
  ];

  return (
    <section className="section section-light" id="services">
      <div className="section-heading">
        <span>WHAT I OFFER</span>
        <h2>My Services</h2>
      </div>

      <div className="card-grid">
        {services.map((service, index) => (
          <article className="info-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
