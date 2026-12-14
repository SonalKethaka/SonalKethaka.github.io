import { coffee, profile, siteUrl, skills } from "@/data/site";

// To refresh the PDF after editing: open /cv, print, save as
// public/Sonal-Pathinayaka-CV.pdf (A4, no headers or footers).
export const metadata = { title: "CV", robots: { index: false } };

const link = (url) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

function Entry({ title, meta, children }) {
  return (
    <div className="entry">
      <div className="entry-head">
        <h3>{title}</h3>
        {meta && <span>{meta}</span>}
      </div>
      {children}
    </div>
  );
}

export default function CV() {
  return (
    <main className="cv">
      <header>
        <h1>{profile.fullName}</h1>
        <p><strong>Software engineer, backend and full stack</strong></p>
        <p className="contacts">
          <span>Sri Lanka (UTC+5:30)</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={siteUrl}>{link(siteUrl)}</a>
          <a href={profile.github}>{link(profile.github)}</a>
          <a href={profile.linkedin}>{link(profile.linkedin)}</a>
        </p>
      </header>

      <h2>Summary</h2>
      <p>
        Final-year Computer Science student with about 18 months as a software engineering intern at IFS, and
        co-founder of Introvera, a software startup. Builds REST APIs in C#/.NET with PostgreSQL, and web apps in React
        and Next.js. Open to remote work, part-time now and full-time from mid 2027.
      </p>

      <h2>Skills</h2>
      <dl>
        {skills.map(({ group, items }) => (
          <div key={group}><dt>{group}</dt><dd>{items.join(", ")}</dd></div>
        ))}
      </dl>

      <h2>Experience</h2>
      <Entry title="Co-founder, Introvera (team of 5)" meta="Nov 2025 to present" />
      <Entry title="Coffee chain ordering and POS platform" meta={coffee.stack.join(", ")}>
        <ul>
          <li>Built point-of-sale loyalty routes and a read-only admin view of customer points, stamps and history.</li>
          <li>Added product modifiers (temperature, sugar, extra shot) with per-branch prices, and fixed checkout not saving selected toppings.</li>
          <li>Fixed offer, stamp card and order bugs, including a lost full stamp card and order totals that could go negative.</li>
          <li>Added dashboard sales analytics and an internal supply catalogue for head office and branches.</li>
        </ul>
      </Entry>
      <Entry title="Swimming and sports class booking platform" meta=".NET 8, EF Core, PostgreSQL, Firebase">
        <ul>
          <li>Wrote most of the session booking service: overlap, package balance, ladies-only, private and coach capacity checks on every booking.</li>
          <li>Built self-cancellation, package swaps, camp packages, a wishlist, coach pay and notifications.</li>
        </ul>
      </Entry>
      <Entry title="Multi-tenant e-commerce platform" meta=".NET 10, EF Core, PostgreSQL">
        <ul><li>Built the catalogue module (categories, products, variants, images) and the public storefront and marketplace product API, with unit and integration tests.</li></ul>
      </Entry>
      <Entry title="Software engineering intern, IFS" meta="Jul 2025 to Dec 2026">
        <ul>
          <li>Provided engineering support for Enterprise Asset Management in IFS Cloud (ERP), investigating and resolving software issues.</li>
          <li>Developed new features for IFS Cloud using PL/SQL, Aurena and IFS Developer Studio.</li>
          <li>Used AI coding tools (Claude, Cursor) in day-to-day development.</li>
        </ul>
      </Entry>

      <h2>Projects</h2>
      <Entry title="Real-time event ticketing system" meta="Java, Spring Boot, Angular, PostgreSQL">
        <ul><li>Vendors and customers share one ticket pool across threads, synchronised so tickets can&apos;t be oversold, with a live WebSocket log. <a href="https://github.com/SonalKethaka/OOPCW">github.com/SonalKethaka/OOPCW</a></li></ul>
      </Entry>
      <Entry title="Schoolify, learning platform for grades 1 to 13 (group project)" meta="Next.js, PostgreSQL, Tailwind CSS">
        <ul><li>Built the appointment scheduler, the gradebook and the marketing site.</li></ul>
      </Entry>
      <Entry title="Final-year project: effect of script and spelling variation on Sinhala offensive-language detection" meta="Python">
        <ul><li>Measuring how far detectors fall when only the spelling changes. Built a tested, reproducible data pipeline with fixed splits over 9,998 posts. Model training is next.</li></ul>
      </Entry>

      <h2>Education</h2>
      <Entry title="BSc Computer Science, Informatics Institute of Technology (IIT), Sri Lanka" meta="Sep 2023 to mid 2027">
        <p>Affiliated with the University of Westminster. Current average above 70% (first class level). Languages: Sinhala, English.</p>
      </Entry>
    </main>
  );
}
