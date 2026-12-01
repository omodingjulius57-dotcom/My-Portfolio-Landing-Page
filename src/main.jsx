import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Code2,
  Database,
  GitBranch,
  GitFork,
  Mail,
  MessageCircle,
  MonitorCog,
  Send,
  Wrench
} from "lucide-react";
import profileImage from "./Assets/julius.png";
import facebookIcon from "./Assets/Facebook Icon.png";
import instagramIcon from "./Assets/Instagram Icon.png";
import twitterIcon from "./Assets/Twitter Icon.png";
import whatsappIcon from "./Assets/WhatsApp Icon.png";
import "./styles.css";

const skills = [
  {
    icon: Code2,
    title: "Programming",
    items: "Python, React, React Native"
  },
  {
    icon: MonitorCog,
    title: "Web Development",
    items: "HTML, CSS, JavaScript, Tailwind CSS, responsive design"
  },
  {
    icon: Database,
    title: "Database Management",
    items: "SQL, MySQL, database architecture"
  },
  {
    icon: GitBranch,
    title: "Tools & Platforms",
    items: "Git, GitHub, VS Code, Sublime Text, Notepad++"
  },
  {
    icon: MessageCircle,
    title: "Communication",
    items: "Pumble and team collaboration"
  },
  {
    icon: Wrench,
    title: "Technical Support",
    items: "Hardware, software, and network troubleshooting"
  }
];

const projects = [
  {
    title: "E-Katale Landing Page",
    description:
      "A responsive web page designed to help farmers, vendors, and consumers to connect and sell, buy fresh produce.",
    tag: "Web Design",
    github: "https://github.com/Fire-monsters/Ekatale-landing-page.git"
  },
  {
    title: "E-Katale Consumer App",
    description:
      "A mobile app designed to help shoppers browse products, track orders, and enjoy a smoother digital buying experience.",
    tag: "Mobile App Development",
    github: "https://github.com/omodingjulius57-dotcom/ConsumerApp-.git"
  },
  {
    title: "My Portfolio Landing Page",
    description:
      "A responsive portfolio landing page for a student in Information Systems and Technology, built with React and Vite to showcase projects and services.",
    tag: "Web Application Development",
    github: "https://github.com/omodingjulius57-dotcom/My-Portfolio-Landing-Page.git"
  },
  {
    title: "Library Management Application",
    description:
      "The Library Management System is an Android application designed to help a library manage books, members, borrowing, and book returns. It is developed using Java in Android Studio and uses SQLite to store records locally on the device.",
    github: "https://github.com/omodingjulius57-dotcom/Library-Management-App.git"}
];

const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/256703478423", icon: whatsappIcon },
  { label: "Facebook", href: "https://www.fb.com/l/6lp1kJRRR", icon: facebookIcon },
  {
    label: "Instagram",
    href: "https://www.instagram.com/j.u.l.i.u.s_ug?igsh=ZjA2NGFmMnc3Znlm",
    icon: instagramIcon
  },
  { label: "Twitter", href: "https://x.com/julius19744", icon: twitterIcon }
];

function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name || "your portfolio"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:omodingjulius57@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <div className="nav-bar">
        <nav className="site-nav" aria-label="Main navigation">
          <a className="brand" href="#home">
            <img className="nav-profile-icon" src={profileImage} alt="Omoding Julius" />
            <span>Omoding Julius</span>
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#work">Work</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </div>

      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="hero-content">
            <p className="eyebrow">Student • Digital Solutions Builder</p>
            <h1>I'm Omoding Julius. I build digital solutions that drive results.</h1>
            <p className="hero-copy">
              I am a student at Nkumba University currently pursuing a Bachelor's Degree of
              Information Systems and Technology.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Hire Me <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="button secondary" href="#work">
                View My Work
              </a>
            </div>
          </div>

          <div className="photo-panel">
            <div className="photo-card">
              <img className="profile-photo" src={profileImage} alt="Omoding Julius" />
              <div className="photo-caption">
                <strong>Omoding Julius</strong>
                <span>Information Systems & Technology Student at Nkumba University</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div>
          <p className="section-label">About Me</p>
          <h2>Clean design, practical systems, and useful technology.</h2>
        </div>
        <p>
          I am a student specializing in information systems. I help businesses solve
          problems through clean design and efficient strategy, with a focus on creating
          high-quality work that delivers measurable value.
        </p>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="section-label">Skills & Expertise</p>
          <h2>Tools and abilities I bring to each project.</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <article className="skill-card" key={skill.title}>
                <Icon size={24} aria-hidden="true" />
                <h3>{skill.title}</h3>
                <p>{skill.items}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">Projects</p>
          <h2>My projects, available on GitHub.</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <span>{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitFork size={16} aria-hidden="true" />
                  View on GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="section-heading">
          <p className="section-label">Portfolio / Work</p>
          <h2>Selected project ideas and case studies.</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <span>{project.tag}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-copy">
          <p className="section-label">Contact</p>
          <h2>Let's build something useful together.</h2>
          <p>
            Have a project, opportunity, or question? Send me a message and I will get
            back to you.
          </p>
          <a className="email-link" href="mailto:omodingjulius57@gmail.com">
            <Mail size={18} aria-hidden="true" />
            omodingjulius57@gmail.com
          </a>
          <div className="social-links" aria-label="Social media links">
            {socialLinks.map((link) => (
              <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                <img src={link.icon} alt={link.label} />
              </a>
            ))}
          </div>
</div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project"
              required
            />
          </label>
          <button className="button primary form-button" type="submit">
            Get in Touch <Send size={18} aria-hidden="true" />
          </button>
          <p className="form-note">
            This opens your email app with a message pre-filled to omodingjulius57@gmail.com.
          </p>
        </form>
      </section>

      <footer>
        <div className="footer-content">
          <span>© 2026 Omoding Julius</span>
          <span>Information Systems & Technology</span>
        </div>
        <div className="footer-bottom">
          <p>Built with passion for digital solutions.</p>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
