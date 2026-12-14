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
    "Software engineer in Sri Lanka. I build ordering, booking and loyalty backends in .NET, and web apps in React and Next.js.",
};

export const facts = [
  { term: "Available", detail: "Remote. Part-time now, full-time from mid 2027." },
  { term: "Working as", detail: "Co-founder at Introvera and software engineering intern at IFS." },
  { term: "Studying", detail: "Final-year BSc Computer Science, University of Westminster at IIT. Average above 70%, first class level." },
  { term: "Time zone", detail: "Sri Lanka, UTC+5:30. Morning overlap with Asia and Australia, afternoon with Europe." },
];

export const coffee = {
  title: "Ordering and point of sale for a coffee chain",
  stack: [".NET 8", "EF Core", "PostgreSQL", "Firebase Auth", "Cloudflare R2"],
  points: [
    {
      title: "Loyalty at the till",
      text: "I built the point-of-sale loyalty routes and a read-only admin view of each customer's points, stamps and history.",
    },
    {
      title: "Prices that differ by branch",
      text: "I added modifiers such as temperature, sugar and extra shot, priced per branch, and fixed checkout not saving the toppings a customer picked.",
    },
    {
      title: "Totals that add up",
      text: "I fixed order totals that could go negative and a full stamp card that could get lost before it was used.",
    },
    {
      title: "Numbers for head office",
      text: "I added sales analytics to the dashboard and an internal supply catalogue for head office and branches.",
    },
  ],
};

export const platforms = [
  {
    title: "Activity and class booking",
    text: "Package and session booking, including private packages, self-cancellation, a wishlist and notifications. I built these features and fixed the bugs that came back from testing.",
    stack: [".NET", "EF Core", "PostgreSQL"],
  },
  {
    title: "E-commerce for many merchants",
    text: "The catalogue module (categories, products, variants and images) and the public product API used by the storefront and marketplace, with unit and integration tests.",
    stack: [".NET 10", "EF Core", "PostgreSQL", "xUnit"],
  },
];

export const otherProjects = [
  {
    title: "Robustness of Sinhala offensive-language detection",
    kind: "Final-year project, in progress",
    text: "Does a classifier still work when people spell Sinhala differently or type it in Latin letters? So far: a tested, reproducible data pipeline with frozen splits over about 10,000 posts. Model training comes next.",
    stack: ["Python"],
    links: [],
  },
  {
    title: "Skin image classifier",
    kind: "Learning project, not a medical tool",
    text: "Upload a photo and a MobileNetV2 model returns benign or malignant with a confidence score. Flask serves the model and a Next.js app handles sign-in, uploads and history.",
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
    text: "A software startup with a team of five. I build backend features for the coffee chain, booking and e-commerce platforms above, through GitHub pull requests.",
  },
  {
    title: "Software engineering intern",
    place: "IFS",
    href: "https://www.ifs.com",
    dates: "Jul 2025 to Dec 2026",
    text: "Enterprise Asset Management in IFS Cloud, an ERP product. I investigate and fix software issues and develop new features with PL/SQL, Aurena and IFS Developer Studio.",
  },
  {
    title: "BSc Computer Science",
    place: "Informatics Institute of Technology, with the University of Westminster",
    dates: "Sep 2023 to mid 2027",
    text: "Final year. Current average above 70%, first class level.",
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
