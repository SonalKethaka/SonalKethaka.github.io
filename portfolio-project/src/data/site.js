export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sonalkethaka.github.io";

export const asset = (path) => `${basePath}${path}`;

export const profile = {
  name: "Sonal Pathinayaka",
  fullName: "Sonal Kethaka Pathinayaka",
  role: "Software engineer",
  email: "sonalpathinayaka7@gmail.com",
  github: "https://github.com/SonalKethaka",
  linkedin: "https://www.linkedin.com/in/sonal-pathinayaka/",
  cv: "/Sonal-Pathinayaka-CV.pdf",
  intro:
    "I'm a software engineer from Sri Lanka. I mostly work on .NET backends, and I also build web apps with React and Next.js.",
};

export const about = [
  "I'm in the final year of a Computer Science degree at IIT, Sri Lanka (affiliated with the University of Westminster), with an average above 70%. I'm also an intern at IFS, and I co-founded Introvera, a software company of five people.",
  "I'm looking for remote work, full-time or part-time, and I can start now.",
];

export const projectIndex = [
  { href: "#coffee", title: "Coffee chain ordering and POS", tech: ".NET 8, PostgreSQL" },
  { href: "#booking", title: "Swimming and sports booking", tech: ".NET 8, PostgreSQL" },
  { href: "#final-year", title: "Sinhala offensive-language detection", tech: "Python" },
  { href: "#tickets", title: "Event ticketing system", tech: "Java, Angular" },
  { href: "#schoolify", title: "Schoolify", tech: "Next.js" },
];

export const coffee = {
  id: "coffee",
  title: "Coffee chain ordering and point of sale",
  text: "The backend behind the tills, the online shop and the head office tools. I've been working on it since March 2026.",
  stack: [".NET 8", "EF Core", "PostgreSQL", "Firebase Auth", "Cloudflare R2"],
  points: [
    "Toppings, sizes and modifiers (sugar, extra shot), priced per branch",
    "Loyalty routes for the till, and the offer rules",
    "Fixed order totals that could go negative, full stamp cards getting lost, and checkout not saving the toppings a customer picked",
    "Sales reports by category and channel, a supply catalogue for branches, and a health and safety checklist",
  ],
};

export const booking = {
  id: "booking",
  title: "Swimming and sports class booking",
  text: "Parents buy a package and book sessions with a coach. I joined in December 2025, when there were only a few tables, and wrote most of the booking service.",
  stack: [".NET 8", "EF Core", "PostgreSQL", "Firebase"],
  points: [
    "Booking checks for overlapping times, package balance, ladies-only and private classes, and how many students a coach can take",
    "Self-cancellation, package swaps, camp packages and a wishlist for full sessions",
    "Coach pay, lifeguard attendance, quick pool bookings, and notifications",
  ],
};

export const otherProjects = [
  {
    title: "Multi-tenant e-commerce platform",
    kind: "Client project at Introvera",
    text: "I built the catalogue module (categories, products, variants, images) and the public product API for the storefront and marketplace, with unit and integration tests.",
    stack: [".NET 10", "EF Core", "PostgreSQL", "xUnit"],
    links: [],
  },
  {
    title: "Skin image classifier",
    kind: "Personal project, not for medical use",
    text: "You upload an image and a MobileNetV2 model labels it benign or malignant, with a confidence score. The model runs behind a Flask API. The web app is Next.js and has sign-in, uploads and history.",
    stack: ["Python", "TensorFlow", "Flask", "Next.js", "TypeScript"],
    links: [
      { label: "Model code", href: "https://github.com/SonalKethaka/skin-risk-ml" },
      { label: "Web app code", href: "https://github.com/SonalKethaka/skin-risk-web" },
    ],
  },
];

export const experience = [
  {
    title: "Co-founder",
    place: "Introvera",
    href: "https://www.introvera.com",
    dates: "Nov 2025 to now",
    text: "I work on the backends of the coffee chain, booking and e-commerce projects above. There are five of us, and we work through GitHub pull requests.",
  },
  {
    title: "Software engineering intern",
    place: "IFS",
    href: "https://www.ifs.com",
    dates: "Jul 2025 to Dec 2026",
    text: "I work on Enterprise Asset Management in IFS Cloud, an ERP product. That means investigating and fixing issues, and building new features with PL/SQL, Aurena and IFS Developer Studio.",
  },
  {
    title: "BSc Computer Science",
    place: "Informatics Institute of Technology, with the University of Westminster",
    dates: "Sep 2023 to mid 2027",
    text: "Final year. My average is above 70%, which is first class level.",
  },
];

export const skills = [
  { group: "Backend", items: ["C#", "ASP.NET Core", "EF Core", "Java", "Spring Boot", "Node.js", "GraphQL", "PL/SQL", "Go"] },
  { group: "Frontend and mobile", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Flutter"] },
  { group: "Data", items: ["PostgreSQL", "Prisma", "Redis / Valkey", "Python"] },
  { group: "Tools and testing", items: ["Git", "GitHub pull requests", "Docker", "xUnit"] },
];

export const quotes = [
  {
    text: "Sonal’s ability to adapt to new technologies and deliver high-quality solutions sets him apart as a top-tier software engineer.",
    name: "Anushka Eranga",
    role: "Lead Software Engineer, Creative Software",
    href: "https://www.linkedin.com/in/anushkaeranga/",
  },
  {
    text: "Sonal stands out as a highly skilled and driven software developer.",
    name: "Sachini Pathinayaka",
    role: "Lead Software Engineer, IFS",
    href: "https://www.linkedin.com/in/sachinipathinayaka/",
  },
];
