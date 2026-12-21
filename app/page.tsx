import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ScrollText from "@/components/ScrollText";
import SectionHeading from "@/components/SectionHeading";
import TechStack from "@/components/TechStack";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import { FeaturedProject, ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { experience, links, projects, skills } from "@/data/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <>
      <Nav cv={links.cv} />

      <main id="main">
        <Hero email={links.email} cv={links.cv} />
        <Marquee />

        <section id="about" className="section wrap" aria-labelledby="about-title">
          <SectionHeading index="01" label="About" id="about-title">
            Backend first, <em>product</em> minded.
          </SectionHeading>
          <div className="about">
            <ScrollText
              accent={["reliable", "well-structured"]}
              text="I turn messy business problems into reliable, well-structured systems — from database schemas and APIs to the integrations and dashboards on top."
            />
            <div className="about-side">
              <Reveal>
                <p>
                  I&apos;m a Full Stack Engineer with a backend focus. I&apos;ve worked on a travel SaaS platform, a
                  multi-country coupon marketplace and a range of business systems. I care about performance,
                  maintainable code and software that keeps working in production.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <dl className="facts">
                  <div><dt>Based in</dt><dd>Cairo, Egypt</dd></div>
                  <div><dt>Focus</dt><dd>Backend · SaaS · Integrations</dd></div>
                  <div><dt>Education</dt><dd>ITI Full Stack (PHP) · B.Sc. Computer Science, Shorouk Academy</dd></div>
                  <div><dt>Languages</dt><dd>{skills.Languages.join(" · ")}</dd></div>
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="work" className="section wrap" aria-labelledby="work-title">
          <SectionHeading index="02" label="Selected work" id="work-title">
            Systems running in <em>production.</em>
          </SectionHeading>
          <div className="cases">
            {featured.map((p, i) => (
              <FeaturedProject key={p.title} p={p} index={i} total={featured.length} />
            ))}
          </div>
          <Reveal>
            <p className="kicker more-kicker">More projects</p>
          </Reveal>
          <div className="cards">
            {rest.map((p, i) => (
              <ProjectCard key={p.title} p={p} delay={i * 0.08} />
            ))}
          </div>
        </section>

        <section id="experience" className="section section-alt" aria-labelledby="xp-title">
          <div className="wrap">
            <SectionHeading index="03" label="Experience" id="xp-title">
              Where I&apos;ve <em>shipped.</em>
            </SectionHeading>
            <Timeline items={experience} />
          </div>
        </section>

        <section id="stack" className="section wrap" aria-labelledby="stack-title">
          <SectionHeading index="04" label="Stack" id="stack-title">
            Tools I <em>reach for.</em>
          </SectionHeading>
          <TechStack practices={skills.Practices} />
        </section>

        <section id="contact" className="section wrap" aria-labelledby="contact-title">
          <Contact links={links} />
        </section>
      </main>

      <footer className="foot wrap">
        <span>© {new Date().getFullYear()} Moataz Ibrahim</span>
        <span className="foot-mid">Designed &amp; built in Cairo</span>
        <a href="#top" className="foot-top">
          Back to top
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </footer>
    </>
  );
}
