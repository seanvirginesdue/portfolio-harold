/**
 * PORTFOLIO CONTENT
 * -----------------------------------------------------------------------------
 * This is the only file you need to edit to personalise the site.
 * Search for "REPLACE" to find every piece of placeholder information.
 */
import {
  Atom,
  Bot,
  Box,
  Braces,
  BrainCircuit,
  Cable,
  Code,
  Database,
  FileCode,
  Flame,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  LayoutTemplate,
  MessageSquareCode,
  MonitorSmartphone,
  Palette,
  PenTool,
  Send,
  Server,
  Sparkles,
  SquareCode,
  Table2,
  Terminal,
  Triangle,
  Wind,
  Workflow,
  Wrench,
} from "lucide-react";
import type {
  Credential,
  Education,
  Experience,
  GitHubConfig,
  NavItem,
  Profile,
  Project,
  Service,
  SkillGroup,
} from "@/types/portfolio";

/* -------------------------------- Profile -------------------------------- */

export const profile: Profile = {
  name: "Harold", // REPLACE: your full name
  monogram: "H", // REPLACE: one or two initials
  jobTitle: "Full-Stack Developer",
  tagline: "Thoughtful software, carefully made.",
  availability: "Available for Opportunities",
  headline: "Building Digital Experiences That Make an Impact.",
  heroDescription:
    "I'm a developer passionate about building modern web applications, intelligent systems, and digital experiences that combine beautiful design with powerful functionality.",
  image: {
    src: null, // REPLACE: e.g. "/images/profile.jpg" (place the file in public/images)
    alt: "Portrait of Harold", // REPLACE: describe your photo
  },
  bio: [
    "I'm a software developer focused on creating modern, scalable, and user-friendly applications. I enjoy turning complex problems into elegant digital solutions through thoughtful engineering and creative problem-solving.",
    "My interests include full-stack development, artificial intelligence, automation, system architecture, and modern UI/UX design.",
    "I believe great software should not only work exceptionally well but should also provide an outstanding user experience.",
  ],
  philosophy: {
    title: "Make it clear. Make it fast. Then make it beautiful.",
    body: "I start with the problem, keep the architecture simple, and refine the details people actually touch.",
  },
  interests: [
    "Artificial intelligence",
    "Automation",
    "System architecture",
    "UI/UX design",
    "Machine learning",
    "Full-stack development",
  ],
  yearsOfExperience: "0+", // REPLACE: e.g. "3+"
  location: "City, Country", // REPLACE
  email: "hello@example.com", // REPLACE
  linkedin: "https://www.linkedin.com/in/your-username", // REPLACE
  resume: "/resume.pdf", // REPLACE: overwrite public/resume.pdf with your own
};

/* ------------------------------- Navigation ------------------------------- */

export const navigation: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

/* -------------------------------- Projects -------------------------------- */
// REPLACE: these are sample descriptions. Adjust each one to match what you
// built, confirm your role, and add the demo and repository links.

export const projects: Project[] = [
  {
    slug: "smart-barangay-management",
    title: "Smart Barangay Management System",
    category: "Civic technology",
    summary:
      "Resident records, document requests, and community announcements, brought together in one calm workspace for barangay staff.",
    role: "Full-stack developer", // REPLACE: confirm your role
    stack: ["React", "Firebase", "Firestore", "Tailwind CSS"],
    highlights: ["Role-based sign-in", "Admin dashboard", "Citizen management"],
    features: [
      {
        title: "Authentication by role",
        description: "Residents, staff, and administrators each sign in to the tools and records meant for them.",
      },
      {
        title: "Admin dashboard",
        description: "Pending requests, recent activity, and resident records are visible from a single screen.",
      },
      {
        title: "Citizen management",
        description: "Searchable resident profiles replace scattered spreadsheets and paper folders.",
      },
      {
        title: "Document requests",
        description: "Clearances and certificates move through clear stages, from submission to release.",
      },
    ],
    challenge:
      "Barangay offices often handle records and requests on paper. Finding a resident's file or checking the status of a certificate can depend on who is at the desk.",
    approach:
      "The system centres on one resident record. Every request, document, and update connects back to it, and Firestore keeps each open screen in sync.",
    flow: [
      { title: "Request", description: "A resident submits a document request online." },
      { title: "Review", description: "Staff check the details against the resident record." },
      { title: "Approve", description: "An authorised official signs off." },
      { title: "Release", description: "The resident sees that the document is ready." },
    ],
    links: { demo: null, repository: null }, // REPLACE: add URLs in quotes
    visual: { type: "mockup", id: "barangay" },
    layout: "split",
    theme: "mist",
  },
  {
    slug: "gym-membership-qr",
    title: "Gym Membership and QR Validation",
    category: "Membership platform",
    summary: "A membership pass that lives on your phone and checks you in with a single scan.",
    role: "Full-stack developer", // REPLACE: confirm your role
    stack: ["PHP", "MySQL", "JavaScript", "QR Code"],
    highlights: ["QR check-in", "Membership status", "Attendance log"],
    features: [
      {
        title: "QR check-in",
        description: "Each member has a unique code that the front desk can scan from any phone screen.",
      },
      {
        title: "Instant validation",
        description: "Active, expiring, and expired memberships return clear and distinct results.",
      },
      {
        title: "Membership management",
        description: "Staff can register members, renew plans, and update details in one place.",
      },
      {
        title: "Attendance history",
        description: "Every valid scan is logged, giving staff a dependable record of visits.",
      },
    ],
    challenge:
      "Manual logbooks slow down the front desk and make it easy to miss an expired membership, especially at busy hours.",
    approach:
      "Validation happens on the server. The QR code identifies the member, and PHP checks the current plan in MySQL before check-in is confirmed.",
    flow: [
      { title: "Present", description: "The member opens their QR pass." },
      { title: "Scan", description: "The front desk reads it with a camera." },
      { title: "Validate", description: "The server checks the membership." },
      { title: "Record", description: "A valid visit is added to the log." },
    ],
    links: { demo: null, repository: null }, // REPLACE
    visual: { type: "mockup", id: "gym" },
    layout: "portrait",
    theme: "night",
  },
  {
    slug: "seo-technical-audit",
    title: "SEO Technical Audit Platform",
    category: "Analytics",
    summary: "Search performance and technical issues, translated into a clear list of what to fix next.",
    role: "Full-stack developer", // REPLACE: confirm your role
    stack: ["Next.js", "TypeScript", "Search Console API"],
    highlights: ["Search Console data", "Prioritised issues", "Visual trends"],
    features: [
      {
        title: "Search Console integration",
        description: "Clicks, impressions, and queries come directly from the Google Search Console API.",
      },
      {
        title: "Technical checks",
        description: "Pages are reviewed for metadata, indexing, and structural issues.",
      },
      {
        title: "Data visualization",
        description: "Trends are drawn as focused charts, so changes are easy to see and explain.",
      },
      {
        title: "Prioritised findings",
        description: "Issues are grouped by severity, making the next step obvious.",
      },
    ],
    challenge:
      "Technical SEO data is spread across several reports. Seeing a problem is easy; deciding what deserves attention first is not.",
    approach:
      "The platform puts performance trends beside technical findings. Typed data models keep API responses predictable from the request through to the chart.",
    flow: [
      { title: "Connect", description: "Authorise a Search Console property." },
      { title: "Collect", description: "Fetch performance and page data." },
      { title: "Analyse", description: "Run checks and group the findings." },
      { title: "Act", description: "Work through a prioritised list." },
    ],
    links: { demo: null, repository: null }, // REPLACE
    visual: { type: "mockup", id: "seo" },
    layout: "panel",
    theme: "sky",
  },
  {
    slug: "ai-development-assistant",
    title: "AI-Powered Development Assistant",
    category: "Artificial intelligence",
    summary:
      "Describe the task. Specialised agents plan it, write it, and check the result, while you stay in control of every change.",
    role: "AI and backend developer", // REPLACE: confirm your role
    stack: ["Python", "LLM integration", "AI agents", "Automation"],
    highlights: ["Agent-based workflows", "Multiple LLM integrations", "Human approval built in"],
    features: [
      {
        title: "Agent-based workflows",
        description: "Planning, coding, and review are separate responsibilities with focused context.",
      },
      {
        title: "LLM integrations",
        description: "A shared interface makes it possible to change model providers without rewriting workflows.",
      },
      {
        title: "Task automation",
        description: "Repeated development steps become workflows that can be run again.",
      },
      {
        title: "Approval steps",
        description: "Proposed changes are shown before they are applied, keeping the developer in charge.",
      },
    ],
    challenge:
      "A single long prompt struggles with multi-step development work. Context gets crowded, and mistakes are harder to trace.",
    approach:
      "An orchestrator divides work between small agents with defined roles. Each hands over a structured result, so every step can be inspected.",
    flow: [
      { title: "Describe", description: "The developer states the goal." },
      { title: "Plan", description: "The orchestrator breaks it into tasks." },
      { title: "Build", description: "Agents write and test the changes." },
      { title: "Approve", description: "The developer reviews the result." },
    ],
    links: { demo: null, repository: null }, // REPLACE
    visual: { type: "mockup", id: "assistant" },
    layout: "cinematic",
    theme: "night",
  },
];

/* --------------------------------- Skills --------------------------------- */

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Responsive, accessible interfaces with a close eye on detail.",
    icon: MonitorSmartphone,
    skills: [
      { name: "HTML", icon: Code },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "TypeScript", icon: FileCode },
      { name: "React", icon: Atom },
      { name: "Next.js", icon: Triangle },
      { name: "Tailwind CSS", icon: Wind },
    ],
  },
  {
    title: "Backend",
    description: "Dependable logic and clean APIs.",
    icon: Server,
    skills: [
      { name: "Node.js", icon: Box },
      { name: "PHP", icon: SquareCode },
      { name: "Python", icon: Terminal },
      { name: "REST APIs", icon: Cable },
    ],
  },
  {
    title: "Database",
    description: "Data modelled for how it is used.",
    icon: Database,
    skills: [
      { name: "Firebase", icon: Flame },
      { name: "Firestore", icon: Layers },
      { name: "MySQL", icon: Table2 },
      { name: "PostgreSQL", icon: Database },
    ],
  },
  {
    title: "Tools",
    description: "A focused everyday workflow.",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: FolderGit2 },
      { name: "VS Code", icon: SquareCode },
      { name: "Figma", icon: PenTool },
      { name: "Postman", icon: Send },
    ],
  },
  {
    title: "AI and Automation",
    description: "Intelligence applied where it helps.",
    icon: Sparkles,
    skills: [
      { name: "Python", icon: Terminal },
      { name: "Machine Learning", icon: BrainCircuit },
      { name: "LLM Integration", icon: MessageSquareCode },
      { name: "AI Agents", icon: Bot },
      { name: "Workflow Automation", icon: Workflow },
    ],
  },
];

/* ------------------------------- Experience ------------------------------- */
// REPLACE: both entries are placeholders, not real employment history.

export const experience: Experience[] = [
  {
    position: "Your Current Position",
    company: "Company Name",
    employmentType: "Full-time",
    dates: "Month Year – Present",
    location: "Remote",
    responsibilities: [
      "Describe the product or system you are responsible for.",
      "Describe how you work with designers, developers, or clients.",
    ],
    accomplishments: ["Add an accomplishment you can verify, with a measurable result if you have one."],
    technologies: ["React", "Next.js", "TypeScript", "Firebase"],
  },
  {
    position: "Your Previous Position",
    company: "Company Name",
    employmentType: "Internship",
    dates: "Month Year – Month Year",
    location: "City, Country",
    responsibilities: [
      "Describe the features you built or maintained.",
      "Describe the part of the development process you owned.",
    ],
    accomplishments: ["Add a specific contribution you are proud of."],
    technologies: ["PHP", "MySQL", "JavaScript"],
  },
];

/* ------------------------ Education and certifications ------------------------ */
// REPLACE: all entries are placeholders.

export const education: Education[] = [
  {
    degree: "Your Degree or Course",
    institution: "Institution Name",
    graduationYear: "Graduation year",
    description: "Add your specialisation, thesis, honours, or relevant coursework.",
  },
];

export const certifications: Credential[] = [
  { title: "Certification Name", issuer: "Issuing organisation", year: "Year" },
  { title: "Certification Name", issuer: "Issuing organisation", year: "Year" },
];

export const courses: Credential[] = [
  { title: "Professional Course Name", issuer: "Course provider", year: "Year" },
  { title: "Professional Course Name", issuer: "Course provider", year: "Year" },
];

/* -------------------------------- Services -------------------------------- */

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    description: "Complete web applications, from data model to deployment, built as one coherent system.",
    icon: Layers,
  },
  {
    title: "Frontend Development",
    description: "Fast, responsive React and Next.js interfaces that feel right on every screen.",
    icon: LayoutTemplate,
  },
  {
    title: "Backend Development",
    description: "Secure server logic, authentication, and APIs designed to be easy to maintain.",
    icon: Server,
  },
  {
    title: "UI/UX Implementation",
    description: "Design files turned into precise, accessible interfaces with considered motion.",
    icon: PenTool,
  },
  {
    title: "AI Integration and Automation",
    description: "Language models and agent workflows connected to the tools you already use.",
    icon: Sparkles,
  },
  {
    title: "Database and API Integration",
    description: "Well-structured data and reliable connections between your services.",
    icon: Globe,
  },
];

/* --------------------------------- GitHub --------------------------------- */

export const github: GitHubConfig = {
  username: "your-username", // REPLACE
  liveRepositories: false, // Set to true after replacing the username
  // REPLACE: shown while liveRepositories is false, or if GitHub is unreachable.
  repositories: [
    {
      name: "smart-barangay",
      description: "Resident records and document requests for barangay offices.",
      language: "JavaScript",
      url: null,
    },
    {
      name: "gym-qr-validation",
      description: "Membership management with QR code check-in.",
      language: "PHP",
      url: null,
    },
    {
      name: "seo-audit-platform",
      description: "Technical SEO findings alongside Search Console trends.",
      language: "TypeScript",
      url: null,
    },
    {
      name: "ai-dev-assistant",
      description: "Agent-based workflows for everyday development tasks.",
      language: "Python",
      url: null,
    },
  ],
  interests: ["React and Next.js", "Firebase", "PHP and MySQL", "API integrations", "LLMs and agents", "Machine learning"],
};

export const githubUrl = `https://github.com/${github.username}`;
