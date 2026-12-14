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
  asset, booking, coffee, experience, facts, otherProjects, profile, quotes, skills,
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
  return (
    <ul className="stack" aria-label="Built with">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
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
    <article className={flipped ? "case flipped" : "case"}>
      <div className="case-text">
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <dl className="points">
          {project.points.map((point) => (
            <div key={point.title}>
              <dt>{point.title}</dt>
              <dd>{point.text}</dd>
            </div>
          ))}
        </dl>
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
        <section className="hero" id="about">
          <div className="hero-scene" aria-hidden="true">
            <Image className="hero-photo" src={asset("/images/hills.webp")} alt="" width={1200} height={1200} priority />
            <div className="mist" />
          </div>
          <div className="hero-copy wrap">
            <h1>
              <span>Sonal</span> <span>Pathinayaka</span>
            </h1>
            <div className="hero-text">
              <p>{profile.intro}</p>
              <div className="actions">
                <a className="button" href="#work">See my work</a>
                <a className="button quiet" href={asset(profile.cv)} download>
                  <PiDownloadSimple aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>
          </div>
          <div className="hero-scene front">
            <Image
              className="hero-photo person"
              src={asset("/images/sonal.webp")}
              alt="Sonal smiling with arms folded above a hillside town, wearing a bucket hat and a blue striped top"
              width={1200}
              height={1200}
              priority
            />
          </div>
        </section>

        <dl className="facts wrap">
          {facts.map(({ term, detail }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>

        <section className="section wrap" id="work">
          <div className="intro">
            <h2>Backend work is hard to see, so try some</h2>
            <p>
              Most of what I build belongs to clients of Introvera, the software company I co-founded, so the code
              is private. I rebuilt small pieces of the logic here for you to use.
            </p>
          </div>

          <Case project={coffee}><CoffeeOrder /></Case>
          <Case project={booking} flipped><BookingDesk /></Case>

          <article className="thesis">
            <div className="thesis-text">
              <h3>Does a Sinhala moderation model survive real spelling?</h3>
              <p>
                My final-year project. People write Sinhala in its own script, in English letters, or in both at once,
                and there is no fixed way to spell the English version. I am measuring how far an offensive-language
                detector falls when only the spelling changes, and then trying to fix it.
              </p>
            </div>
            <SpellingShift />
            <dl className="thesis-plan">
              <div>
                <dt>Done</dt>
                <dd>Literature review, the proposal, and a tested data pipeline with fixed splits over 9,998 posts.</dd>
              </div>
              <div>
                <dt>Next</dt>
                <dd>A tool that rewrites each test post in other spellings, checked against real ones.</dd>
              </div>
              <div>
                <dt>By April 2027</dt>
                <dd>Fine-tune XLM-R and mBERT, count how many answers flip, and test a fix.</dd>
              </div>
            </dl>
            <Stack items={["Python", "pandas", "scikit-learn", "pytest"]} />
          </article>

          <article className="tickets">
            <div className="tickets-head">
              <h3>Selling tickets to many buyers at once</h3>
              <p>
                A university project. Vendors release tickets into a shared pool while customers buy from it, each on
                their own thread. The pool has a size limit, and nobody can buy a ticket that isn&apos;t there. A
                WebSocket feed shows every move in the Angular dashboard.
              </p>
            </div>
            <TicketPool />
            <div className="tickets-code">
              <pre tabIndex={0} aria-label="Java code from the project"><code>{ticketCode}</code></pre>
              <div>
                <p>
                  This is the part that stops overselling, shortened from <code>TicketPool.java</code>. Only one
                  thread can be inside at a time, and buyers sleep until there is something to buy.
                </p>
                <Stack items={["Java", "Spring Boot", "PostgreSQL", "WebSocket", "Angular"]} />
                <External href="https://github.com/SonalKethaka/OOPCW">Read the code on GitHub</External>
              </div>
            </div>
          </article>

          <article className="schoolify">
            <div className="shots">
              <Image src={asset("/images/schoolify-marketing.webp")} alt="Schoolify marketing site: Your all-in-one learning companion" width={1400} height={846} />
              <Image src={asset("/images/schoolify-landing.webp")} alt="Schoolify app landing page: Connect and continue your learnings" width={1400} height={852} />
            </div>
            <div>
              <h3>Schoolify, a learning platform for grades 1 to 13</h3>
              <p>
                A second-year group project. I built the appointment scheduler and gradebook in the app, and the
                marketing site.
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
            <h3>What I work with</h3>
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

        <section className="ground" id="contact">
          <div className="wrap">
            <h2>Would our working days overlap?</h2>
            <TimeOverlap />

            <div className="contact">
              <div>
                <h2>Write to me</h2>
                <p>Tell me about the role or the project. Email works best, and the form goes to the same inbox.</p>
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
              <p>Set in Gemunu Libre and Yaldevi, typefaces from Sri Lanka.</p>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
