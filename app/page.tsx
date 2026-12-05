import ThemeToggle from "@/components/ThemeToggle";
import RevealOnScroll from "@/components/RevealOnScroll";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import ExperienceTabs from "@/components/ExperienceTabs";
import { experience, links, projects, skills } from "@/data/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <RevealOnScroll />
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="logo">moataz<span>.</span></a>
          <nav className="links" aria-label="Primary">
            <a href="#about">About</a>
            <a href="#tech">Tech</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Practices</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <p className="eyebrow"><span className="dot" /> Available for new opportunities</p>
          <h1>
            Hi, I&apos;m Moataz.<br />
            <span className="muted">I build scalable backends<br />and the products on top of them.</span>
          </h1>
          <p className="lead">
            Full Stack & Backend Engineer specializing in PHP and Laravel — SaaS platforms, RESTful APIs and third-party integrations, with modern frontend work in Next.js and React. Based in Cairo, Egypt.
          </p>
          <div className="cta">
            <a className="btn primary" href="#projects">View my work</a>
            <a className="btn" href={`mailto:${links.email}`}>Get in touch</a>
          </div>
          <dl className="stats">
            <div><dt>3+</dt><dd>Years building production systems</dd></div>
            <div><dt>SaaS</dt><dd>OTA, CRM, ERP & marketplaces</dd></div>
            <div><dt>Laravel</dt><dd>Primary stack, Next.js on the front</dd></div>
          </dl>
        </section>

        <section id="about" className="wrap section">
          <h2 className="section-title"><span>01</span> About</h2>
          <div className="about">
            <p>I&apos;m a Full Stack Engineer with a backend focus. I enjoy turning messy business problems into reliable, well-structured systems — from designing database schemas and APIs to integrating external providers and shipping clean dashboards.</p>
            <p>I&apos;ve worked on a travel SaaS platform, a multi-country coupon marketplace, and a range of business systems. I care about performance, maintainable code and software that keeps working in production.</p>
            <p className="small">Graduate of the <strong>ITI</strong> Full Stack Web Development (PHP) program · B.Sc. Computer Science, Shorouk Academy.</p>
          </div>
        </section>

        <section id="tech" className="wrap section">
          <h2 className="section-title"><span>02</span> Technologies</h2>
          <TechStack />
        </section>

        <section id="projects" className="wrap section">
          <h2 className="section-title"><span>03</span> Selected Projects</h2>
          {featured.map((p) => (
            <div key={p.title} className="projects-featured">
              <ProjectCard p={p} />
            </div>
          ))}
          <div className="grid">
            {rest.map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </section>

        <section id="experience" className="wrap section">
          <h2 className="section-title"><span>04</span> Experience</h2>
          <ExperienceTabs items={experience} />
        </section>

        <section id="skills" className="wrap section">
          <h2 className="section-title"><span>05</span> Practices & Languages</h2>
          <div className="skills">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <h4>{group}</h4>
                <ul className="chips">{items.map((s) => <li key={s}>{s}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section">
          <div className="contact">
            <h2>Let&apos;s build something together.</h2>
            <p>I&apos;m open to full-time roles and interesting projects. The fastest way to reach me is email.</p>
            <div className="cta">
              <a className="btn primary" href={`mailto:${links.email}`}>{links.email}</a>
              <a className="btn" href={`tel:${links.phone}`}>{links.phoneLabel}</a>
            </div>
            <div className="socials">
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} Moataz Ibrahim</span>
        <span>Cairo, Egypt</span>
      </footer>
    </>
  );
}
