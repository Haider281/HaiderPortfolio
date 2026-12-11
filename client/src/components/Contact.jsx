
import { useState } from "react";
import { Code2, BriefcaseBusiness, Mail, Send } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
       `${import.meta.env.VITE_API_BASE_URL}/api/Enquiries`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to submit your enquiry."
        );
      }

      setStatus("Your enquiry was submitted successfully!");
      setForm({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      setStatus(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <span>LET'S CONNECT</span>
        <h2>Have a project in mind?</h2>
      </div>

      <p>
        Tell me about your project. I'd love to discuss
        how I can help you.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          maxLength={150}
          required
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          maxLength={150}
          required
        />

        <textarea
          name="message"
          placeholder="Tell me about your project..."
          value={form.message}
          onChange={handleChange}
          maxLength={2000}
          required
          rows={5}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Enquiry"}
          <Send size={18} />
        </button>

        {status && <p role="status">{status}</p>}
      </form>

      <div className="contact-links">
        <a href="https://github.com/Haider281"
           target="_blank" rel="noreferrer">
          <Code2 size={20} /> GitHub
        </a>

        <a href="https://linkedin.com/in/haiderali281"
           target="_blank" rel="noreferrer">
          <BriefcaseBusiness size={20} /> LinkedIn
        </a>

        <a href="mailto:qureshihaider281@gmail.com">
          <Mail size={20} /> Email
        </a>
      </div>
    </section>
  );
}

export default Contact;
