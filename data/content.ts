// All site content lives here. Edit these values to update the site.
// Items marked PLACEHOLDER were not in the resume. Replace them with real details.

export const profile = {
  name: "Aniket Prajapati",
  initials: "AP",
  portrait: "/portrait1.jpg",
  role: "Founding Engineer & Full Stack Developer",
  tagline:
    "Full stack engineer with 6+ years of experience building scalable web apps, mobile apps, REST APIs and ERP/CRM solutions.",
  location: "India · Working with clients worldwide",
  email: "it.aniketprajapati@gmail.com", // PLACEHOLDER
  availability: "Open to freelance projects",
  socials: [
    { label: "GitHub", href: "https://github.com/dev-aniket90" }, // PLACEHOLDER
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aniket18" }, // PLACEHOLDER
  ],
  stats: [
    { value: "6+", label: "Years in software" },
    { value: "4", label: "Companies & freelance roles" },
    { value: "Web + ERP", label: "React, Next.js, Python" },
    { value: "Freelancer", label: "Self Employeed" },
  ],
};

export const education = {
  degree: "Bachelor in Computer Engineering",
  school: "GTU, Ahmedabad",
  period: "2016 — 2020",
  // detail: "7.64 CGPA",
};

export const services = [
  {
    title: "Custom Web Applications",
    description:
      "Scalable web apps, dashboards and admin panels built with React.js, Next.js and TypeScript.",
    icon: "💻",
  },
  {
    title: "Backend & REST APIs",
    description:
      "Secure APIs and backends with Node.js, Express.js and Python FastAPI on MongoDB or PostgreSQL.",
    icon: "🔌",
  },
  // {
  //   title: "Mobile Apps",
  //   description:
  //     "Cross-platform mobile apps with React Native that stay consistent with your web product.",
  //   icon: "📱",
  // },
  {
    title: "ERP & CRM Solutions",
    description:
      "Order management, ERP and CRM systems that digitise how your business runs day to day.",
    icon: "🏢",
  },
  {
    title: "Automation & Data",
    description:
      "Web scraping, data cleaning and Python automation with Pandas, BeautifulSoup and OpenCV.",
    icon: "⚙️",
  },
  {
    title: "Tech Leadership",
    description:
      "Requirements and SRS writing, team setup, Agile delivery and mentoring for your product team.",
    icon: "🧭",
  },
];

export const experience = [
  {
    company: "Self Employed",
    role: "Freelance Software Engineer",
    period: "Mar 2026 — Present",
    location: "Remote",
    summary:
      "Designing and building custom software for clients end to end, from scoping and architecture to delivery and ongoing support.",
    highlights: [
      "Build custom ERP and CRM systems, web apps and admin dashboards tailored to each client's workflow",
      "Integrate AI features and third-party APIs to automate manual processes",
      "Own the full lifecycle: requirements, architecture, development, deployment and maintenance",
      "Work directly with clients on scope, timelines and estimates, with clear communication throughout",
    ],
    stack: [
      "Full-Stack Development",
      "ERP / CRM",
      "AI Integration",
      "Client Delivery",
    ],
  },
  {
    company: "Linics Enterprise Pvt. Ltd.",
    role: "Software Engineer",
    period: "Jul 2024 — Mar 2026",
    location: "India",
    summary:
      "Built Biizline, a B2B order management platform that helps businesses manage their orders online.",
    highlights: [
      "Led frontend development in React.js and introduced Ant Design for consistent, faster UI work",
      "Managed the product's web and mobile teams and guided the React Native mobile app",
      "Introduced ClickUp for task management and wrote the team's GitHub workflow documentation",
      "Worked with designers and management on product flows to improve user experience",
    ],
    stack: ["React.js", "Ant Design", "React Native", "ClickUp"],
  },
  {
    company: "SolGuruz LLP",
    role: "Software Developer",
    period: "Sep 2022 — May 2024",
    location: "India",
    summary:
      "Built real estate web panels and the company's flagship Time Tracker product.",
    highlights: [
      "Built property management web panels plus mortgage broker and real estate agent panels in React",
      "Wrote the SRS for the Time Tracker product and worked with design to match it",
      "Mentored two junior developers and ran daily code reviews",
      "Defined API contracts with the backend team and built reusable component libraries",
    ],
    stack: ["React", "JavaScript", "REST APIs", "Responsive UI"],
  },
  {
    company: "Freelance",
    role: "Frontend Developer",
    period: "Nov 2020 — Jul 2022",
    location: "Remote",
    summary:
      "Built and maintained user-facing features for client web applications.",
    highlights: [
      "Converted Figma and PSD designs into pixel-perfect, responsive HTML and React code",
      "Built features with React and Vue alongside senior developers",
      "Fixed frontend bugs with QA teams to keep apps reliable and fast",
    ],
    stack: ["React", "Vue", "HTML5", "CSS3"],
  },
];

export type Project = {
  title: string;
  headline: string; // big text on the placeholder screenshot
  highlight: string; // highlighted part of the headline
  category: string;
  description: string;
  stack: string[];
  result: string; // short key point shown in a badge
  liveUrl: string;
  year: string;
  accent: string; // pastel background for the placeholder screenshot
};

export const projects: Project[] = [
  {
    title: "Biizline",
    headline: "Manage B2B orders,",
    highlight: "all online",
    category: "Order Management Platform",
    description:
      "A B2B order management platform with web and mobile apps that lets businesses manage their orders online.",
    stack: ["React.js", "Ant Design", "React Native"],
    result: "Led the web and mobile teams",
    liveUrl: "#",
    year: "2024",
    accent: "#cfe6ff",
  },
  {
    title: "Cleaning Management CRM",
    headline: "Bookings, crews",
    highlight: "and invoices",
    category: "CRM · Cleaning Services",
    description:
      "A CRM for a cleaning services business to manage customers, job bookings, staff schedules, site checklists and invoicing in one place.",
    stack: ["Next.js", "Node.js", "MongoDB"],
    result: "Scheduling, checklists and billing",
    liveUrl: "#",
    year: "2026",
    accent: "#c8f1dc",
  },
  {
    title: "Industrial CRM & Website",
    headline: "From enquiry",
    highlight: "to dispatch",
    category: "CRM · Manufacturing",
    description:
      "A CRM for an industrial business to track leads, enquiries, quotations, customer accounts and follow-ups across the sales team.",
    stack: ["React.js", "Node.js", "PostgreSQL"],
    result: "Leads, quotations and follow-ups",
    liveUrl: "#",
    year: "2026",
    accent: "#d0f0f6",
  },
  {
    title: "Sales Automation ERP",
    headline: "Sell more,",
    highlight: "type less",
    category: "ERP · Sales",
    description:
      "An ERP that automates the sales cycle, from quotations and orders to inventory checks, invoicing and sales reports.",
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    result: "Automated quotes, orders and invoices",
    liveUrl: "#",
    year: "2026",
    accent: "#ffe9a8",
  },
  {
    title: "HRMS Portal",
    headline: "People ops,",
    highlight: "all in one",
    category: "HRMS · Internal Tool",
    description:
      "An HR management system built for internal company use, covering employee records, attendance, leave, onboarding and performance reviews.",
    stack: ["React.js", "Node.js", "MongoDB"],
    result: "Attendance, leave and onboarding",
    liveUrl: "#",
    year: "2026",
    accent: "#ffd9c2",
  },
  {
    title: "Project Management CRM",
    headline: "Clients, projects",
    highlight: "and tasks",
    category: "CRM · Project Management",
    description:
      "A CRM that ties clients to their projects, with task boards, milestones, time logs and progress reporting for the whole team.",
    stack: ["Next.js", "Node.js", "PostgreSQL"],
    result: "Task boards, milestones and reports",
    liveUrl: "#",
    year: "2026",
    accent: "#ffd3e4",
  },
  {
    title: "NGO Admin Dashboard",
    headline: "Donations, volunteers",
    highlight: "and events",
    category: "Admin Panel",
    description:
      "An admin dashboard for an NGO to manage donations, volunteers and events, with role-based authentication and user management.",
    stack: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    result: "SSR for performance and SEO",
    liveUrl: "#",
    year: "Volunteer",
    accent: "#ffe9a8",
  },
  {
    title: "Helping Hand",
    headline: "Connecting donors",
    highlight: "and volunteers",
    category: "Community Platform",
    description:
      "A web portal that connects donors and volunteers, with a MongoDB schema for event management and donation tracking.",
    stack: ["Next.js", "Node.js", "MongoDB"],
    result: "Event and donation tracking",
    liveUrl: "#",
    year: "Volunteer",
    accent: "#e0d4ff",
  },
];

// PLACEHOLDER: these testimonials are made up. Replace them with real client quotes or remove the section.
export const testimonials = [
  {
    quote:
      "Our team switched from phone and WhatsApp orders to Biizline almost overnight. The web and mobile apps feel like one product, and releases came out on time.",
    name: "Founder",
    title: "B2B Order Management",
  },
  {
    quote:
      "Bookings, crew schedules and invoices used to live in three different places. Now everything is in one CRM, and our supervisors can actually see the day ahead.",
    name: "Mac",
    title: "Cleaning Services Company",
  },
  {
    quote:
      "He took the time to understand how our sales team really works, from enquiry to quotation to follow-up. The CRM fits our process instead of forcing a new one.",
    name: "Navneet Jain",
    title: "Industrial Manufacturing Company",
  },
  {
    quote:
      "Quotations, orders and invoices now flow through one system. The sales automation ERP removed a lot of repetitive data entry for our team.",
    name: "Jay Patel",
    title: "Sales Automation ERP",
  },
  {
    quote:
      "Attendance, leave and onboarding were all spreadsheets before the HRMS. Now HR and managers work from one place, and new joiners get set up in minutes.",
    name: "Preet Patel",
    title: "HRMS Portal",
  },
  {
    quote:
      "Built our NGO's admin dashboard as a volunteer and treated it like a paid project. Managing donations, volunteers and events is now simple for our whole team.",
    name: "Coordinator",
    title: "NGO Admin Dashboard",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    text: "A call to understand your goals and users, then a clear requirements document.",
  },
  {
    step: "02",
    title: "Plan & Design",
    text: "Scope, timeline and quote, plus product flows with your designers.",
  },
  {
    step: "03",
    title: "Build",
    text: "Agile sprints with regular demos so you see progress and give feedback early.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "Deployment, documentation, handover and ongoing support if you need it.",
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"],
  },
  { label: "Databases", items: ["MongoDB", "PostgreSQL"] },
  // { label: "Mobile", items: ["React Native"] },
  {
    label: "UI Libraries",
    items: ["Tailwind CSS", "Ant Design", "Material UI", "Bootstrap"],
  },
  {
    label: "Data & Automation",
    items: ["Pandas", "BeautifulSoup", "Web Scraping", "OpenCV"],
  },
  {
    label: "Tools & Process",
    items: ["Git", "GitHub", "Postman", "Figma", "ClickUp", "Agile / Scrum"],
  },
];
