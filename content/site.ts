// All site copy lives here. Components only render it, so editing text never
// touches layout. Anything marked TODO is still a placeholder.

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  org: string;
  start: string; // "Mon YYYY"
  end: string | null; // null = current role (rendered as "now", in green)
  tags: string[];
  summary: string;
};

export type Project = {
  title: string;
  summary: string;
  tags: string[];
  href?: string; // omit for internal/private work: the card renders as plain text
};

export type CollegeProject = {
  title: string;
  award?: string;
  summary: string;
  tags: string[];
  href?: string;
};

export const site = {
  name: "Luka Mgaloblishvili",
  url: "https://lukamgaloblishvili.com",
  title: "Luka Mgaloblishvili: AI Engineer",
  description:
    "AI engineer at PX building agents and LLM features for B2B integrations. Previously integrations, before that robotics.",

  prompt: { user: "luka", host: "nyc" },

  bio: "AI engineer at PX. I build agents and LLM features that take B2B integration work off people's plates, from first spec to production monitoring.",

  links: {
    email: "lukamga@icloud.com",
    github: "https://github.com/mgalobll",
    linkedin: "https://www.linkedin.com/in/luka-mgaloblishvili/",
  },

  whoami: [
    { key: "role", value: "AI Engineer, PX" },
    { key: "base", value: "New York, NY" },
    { key: "from", value: "Tbilisi, Georgia" },
    { key: "focus", value: "LLMs · RAG · robotics" },
  ],
  status: "building",

  photo: {
    src: "/photo-dither.png",
    alt: "Luka Mgaloblishvili, dithered portrait",
  },

  work: [
    {
      title: "AI Engineer",
      org: "PX Inc.",
      start: "[START DATE]", // TODO
      end: null,
      tags: ["Agents", "RAG", "LLM ops"],
      summary:
        "Own AI features end to end: planning, build, deploy, monitoring. Shipped a RAG agent that drafts Jira replies for the integrations team; designing the compliance review model for the new publisher onboarding portal.",
    },
    {
      title: "Integrations Solutions Manager",
      org: "PX Inc.",
      start: "Jul 2024",
      end: "[END DATE]", // TODO
      tags: ["API integrations", "Automation"],
      summary:
        "Automated publisher onboarding, built the AI Integration Assistant, integrated third-party verification services and led an integrations pod. The path into engineering.",
    },
    {
      title: "Research Assistant",
      org: "Evolutionary Robotics Lab",
      start: "Mar 2021",
      end: "Jul 2022",
      tags: ["Simulation", "Python"],
      summary:
        "Ran 2D robot simulations and built the visualisations to read them.",
    },
  ] satisfies Role[],

  projects: [
    {
      title: "Jira Reply Agent",
      summary:
        "Suggests replies to integration tickets using retrieval over resolved ones. MVP live, moving to Azure.",
      tags: ["RAG", "Pipedream", "Azure", "Work"],
    },
    {
      title: "Verification Services Platform",
      summary:
        "High-volume API layer in front of third-party verification providers.",
      tags: ["FastAPI", "Docker", "ClickHouse", "Work"],
    },
    {
      title: "Integration Assistant",
      summary:
        "Checks a publisher's API spec and test payloads before a human looks.",
      tags: ["OpenAI API", "Python", "Work"],
      href: "https://chatgpt.com/g/g-6879cfaa7dec8191b6d101f4bd626a2c-px-integration-assistant-v2",
    },
    {
      title: "Snap Rides",
      summary:
        "Ride-hailing for Tbilisi. Refactored with multi-phase autonomous agent runs behind a test-coverage gate.",
      tags: ["React Native", "FastAPI", "Postgres"],
      // href: TODO
    },
    {
      title: "STROLL",
      summary: "Social walking app with geo queries and LLM-polished content.",
      tags: ["FastAPI", "PostGIS", "Claude"],
      // href: TODO
    },
  ] satisfies Project[],

  education: {
    degree: "B.S. Computer Science",
    school: "Union College",
    year: "2024",
    honours: ["Summa cum laude", "Phi Beta Kappa", "Co-president, Robotics Crew"],
    projects: [
      {
        title: "Micromouse",
        award: "1st, IEEE Region 1",
        summary: "Maze-solving and lane-assist algorithms for a competition robot.",
        tags: ["Python", "ROS"],
        href: "https://github.com/Union-College-Robotics-Crew/RoadRunner_Winter2023",
      },
      {
        title: "WaiterBot",
        summary: "Autonomous service robot with SLAM navigation and speech commands.",
        tags: ["ROS", "SLAM", "Speech"],
        href: "https://github.com/mgalobll/csc325-waiterbot",
      },
    ] satisfies CollegeProject[],
  },

  contact: {
    blurb:
      "Building something with agents or LLMs, hiring, or just want to compare notes? Email is the fastest way to reach me.",
  },

  notesOnHome: 3,
};

export const nav: Link[] = [
  { label: "WORK", href: "/#work" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "NOTES", href: "/#notes" },
  { label: "CONTACT", href: "/#contact" },
];
