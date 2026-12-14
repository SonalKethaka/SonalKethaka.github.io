import Image from "next/image";
import { PiArrowUpRight, PiDownloadSimple } from "react-icons/pi";
import BookingDesk from "@/components/BookingDesk";
import CoffeeOrder from "@/components/CoffeeOrder";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import SpellingShift from "@/components/SpellingShift";
import ThemeToggle from "@/components/ThemeToggle";
import TicketPool from "@/components/TicketPool";
import TimeOverlap from "@/components/TimeOverlap";
import {
  about, asset, booking, coffee, experience, otherProjects, profile, projectIndex, quotes, skills,
} from "@/data/site";

const ticketCode = `public synchronized boolean removeTicket(
    int ticketsToRetrieve, String customerName, boolean isVip) {

  while (ticketPool.isEmpty()) {
    wait(); // Wait until tickets are added to the pool
  }

  int ticketsToRemove =
      Math.min(ticketsToRetrieve, ticketPool.size());
  // ...take them, save the purchase

  notifyAll();
  return true;
}`;

function Stack({ items }) {
  return <p className="stack">{items.join(", ")}</p>;
}

function External({ href, children }) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <PiArrowUpRight aria-hidden="true" />
    </a>
  );
}

function Case({ project, flipped, children }) {
  return (
    <article className={flipped ? "case flipped" : "case"} id={project.id}>
      <div className="case-text">
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <ul className="points">
          {project.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <Stack items={project.stack} />
      </div>
      {children}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav wrap">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
      </header>

      <main id="main">
        <section className="hero blue" id="about">
          <div className="wrap">
            <h1>
              <span>Sonal</span> <span>Pathinayaka</span>
            </h1>
            <div className="hero-grid">
              <div className="hero-text">
                <p>{profile.intro}</p>
                <div className="actions">
                  <a className="button" href={asset(profile.cv)} download>
                    <PiDownloadSimple aria-hidden="true" />
                    Download CV
                  </a>
                  <a className="button quiet" href="#contact">Contact</a>
                </div>
              </div>
              <ul className="index" aria-label="Projects">
                {projectIndex.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      <span>{item.title}</span>
                      <span>{item.tech}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="about wrap">
          {about.map((text) => <p key={text}>{text}</p>)}
        </div>

        <section className="section wrap" id="work">
          <div className="intro">
            <h2>Projects</h2>
            <p>
              The first two are for Introvera clients, so the code is private. The demos are simplified and
              use made-up data.
            </p>
          </div>

          <Case project={coffee}><CoffeeOrder /></Case>
          <Case project={booking} flipped><BookingDesk /></Case>

          <article className="thesis" id="final-year">
            <div className="thesis-text">
              <h3>Final-year project: Sinhala offensive-language detection</h3>
              <p>
                People type Sinhala in Sinhala script, in English letters, or a mix of the two, and everyone spells the
                English version differently. I&apos;m testing how much worse a detector gets when only the spelling
                changes, and whether that can be fixed.
              </p>
            </div>
            <SpellingShift />
            <p className="thesis-status">
              So far I have finished the literature review, the proposal and a tested data pipeline (9,998 posts, fixed
              splits). Next is a tool that rewrites the test posts in other spellings. No model is trained yet. I plan to
              fine-tune XLM-R and mBERT and finish by April 2027.
            </p>
            <Stack items={["Python", "pandas", "scikit-learn", "pytest"]} />
          </article>

          <article className="tickets" id="tickets">
            <div className="tickets-head">
              <h3>Event ticketing system</h3>
              <p>
                University coursework in Java. Vendors add tickets to a shared pool and customers buy from it, each on
                their own thread. The Angular dashboard gets live updates over a WebSocket.
              </p>
            </div>
            <TicketPool />
            <div className="tickets-code">
              <pre tabIndex={0} aria-label="Java code from the project"><code>{ticketCode}</code></pre>
              <div>
                <p>
                  Shortened from <code>TicketPool.java</code>. The method is synchronized, so two buyers can&apos;t
                  take the same ticket, and a buyer waits if the pool is empty.
                </p>
                <Stack items={["Java", "Spring Boot", "PostgreSQL", "WebSocket", "Angular"]} />
                <External href="https://github.com/SonalKethaka/OOPCW">Code on GitHub</External>
              </div>
            </div>
          </article>

          <article className="schoolify" id="schoolify">
            <div className="shots">
              <Image src={asset("/images/schoolify-marketing.webp")} alt="Schoolify marketing site: Your all-in-one learning companion" width={1400} height={846} />
              <Image src={asset("/images/schoolify-landing.webp")} alt="Schoolify app landing page: Connect and continue your learnings" width={1400} height={852} />
            </div>
            <div>
              <h3>Schoolify, a learning platform for grades 1 to 13</h3>
              <p>
                Second-year group project. I did the appointment scheduler, the gradebook and the marketing site.
              </p>
              <Stack items={["Next.js", "PostgreSQL", "Tailwind CSS"]} />
              <div className="links">
                <External href="https://marketing-site-orcin-sigma.vercel.app">Marketing site</External>
                <External href="https://github.com/ShadowHunter20001R/SDGP-Schoolify">App code</External>
              </div>
            </div>
          </article>

          <div className="others">
            {otherProjects.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p className="kind">{item.kind}</p>
                <p>{item.text}</p>
                <Stack items={item.stack} />
                {item.links.length > 0 && (
                  <div className="links">
                    {item.links.map((link) => (
                      <External key={link.href} href={link.href}>{link.label}</External>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="experience">
          <h2>Experience and education</h2>
          <ol className="roles">
            {experience.map((item) => (
              <li key={item.title}>
                <p className="dates">{item.dates}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p className="place">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">{item.place}</a>
                    ) : item.place}
                  </p>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="skills">
            <h3>Skills</h3>
            <dl>
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="quotes">
            {quotes.map((quote) => (
              <figure key={quote.name}>
                <blockquote>“{quote.text}”</blockquote>
                <figcaption>
                  <a href={quote.href} target="_blank" rel="noopener noreferrer">{quote.name}</a>
                  <span>{quote.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="ground blue" id="contact">
          <div className="wrap">
            <h2>Working hours</h2>
            <TimeOverlap />

            <div className="contact">
              <div>
                <h2>Contact</h2>
                <p>Email me or use the form. Both go to the same inbox.</p>
                <CopyEmail email={profile.email} />
                <div className="links">
                  <External href={profile.linkedin}>LinkedIn</External>
                  <External href={profile.github}>GitHub</External>
                  <a className="link" href={asset(profile.cv)} download>
                    Download CV
                    <PiDownloadSimple aria-hidden="true" />
                  </a>
                </div>
              </div>
              <ContactForm />
            </div>

            <footer>
              <p>© 2026 {profile.name}</p>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
