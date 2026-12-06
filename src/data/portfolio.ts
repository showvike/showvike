export const siteUrl = "https://showvike.vercel.app";

export const resumeUrl = "/resume.pdf";

export interface ContactInfo {
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SkillsData {
  core: string[];
  platform: string[];
  tools: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  dates: string;
  scope: string;
  highlights: string[];
}

export interface ProjectProofPoint {
  label: string;
  text: string;
}

export interface FeaturedProject {
  name: string;
  company: string;
  category: string;
  impact: string;
  summary: string;
  proofPoints: ProjectProofPoint[];
  stack: string[];
}

export interface ProblemSolvingProfile {
  name: string;
  url: string;
}

export interface EducationData {
  degree: string;
  institution: string;
  academicSession: string;
  graduationYear: string;
}

export interface AchievementsData {
  highlights: string[];
  leadership: string[];
}

export interface PortfolioData {
  name: string;
  title: string;
  headline: string;
  summary: string;
  availability: string;
  openToRoles: string[];
  contact: ContactInfo;
  stats: Stat[];
  skills: SkillsData;
  experiences: ExperienceItem[];
  featuredProjects: FeaturedProject[];
  problemSolving: ProblemSolvingProfile[];
  education: EducationData;
  achievements: AchievementsData;
}

export const portfolioData: PortfolioData = {
  name: "Showvike Mondal Ovi",
  title: "Full-Stack Software Engineer",
  headline:
    "Building full-stack products, Shopify experiences, and scalable web platforms.",
  summary:
    "Full-stack software engineer with 3+ years of professional experience building and maintaining production web applications. I work with React, Next.js, TypeScript, Node.js, and Express.js across Shopify apps, AWS-backed recruitment systems, social platforms, and event ticketing.",
  availability:
    "Open to Software Engineer, Full-Stack Engineer, and Shopify-focused roles where I can contribute to scalable product work and modern web delivery.",
  openToRoles: [
    "Software Engineer",
    "Full-Stack Engineer",
    "Shopify-Focused Roles",
  ],
  contact: {
    location: "Mirpur, Dhaka, Bangladesh",
    email: "showvike@gmail.com",
    linkedin: "https://linkedin.com/in/showvike",
    github: "https://github.com/showvike",
    resumeUrl,
  },
  stats: [
    { value: "3+ Years", label: "production software delivery" },
    { value: "7M+", label: "registered users on the social platform" },
    { value: "Multi-role", label: "global recruitment platform" },
    { value: "BDT 40M+", label: "single-event ticket sales" },
  ],
  skills: {
    core: [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Shopify",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "REST API",
    ],
    platform: [
      "Redux Toolkit",
      "RTK Query",
      "GraphQL",
      "MongoDB",
      "MySQL",
      "AWS Cognito",
      "AWS AppSync",
      "AWS Amplify",
      "AWS Lambda",
      "AWS S3",
      "AWS DynamoDB",
      "AWS SES",
      "Mongoose",
      "JWT",
      "Azure Blob Storage",
      "Shopify Functions",
      "Webhooks",
      "TanStack Query",
      "Material UI",
      "Polaris",
      "Liquid",
    ],
    tools: [
      "Git",
      "GitHub",
      "Chrome DevTools",
      "Postman",
      "Vercel",
      "Figma",
      "Jira",
    ],
  },
  experiences: [
    {
      role: "Software Engineer",
      company: "Zecodeek IT Ltd",
      location: "Mirpur DOHS, Dhaka",
      dates: "August 2025 – Present",
      scope:
        "Full-stack e-commerce development in a modular monorepo using React, Node.js, Express.js, MongoDB, and Shopify APIs.",
      highlights: [
        "Build merchant dashboards, Shopify Admin Extensions, and Theme App Extensions. Maintain Checkout Extensions, Shopify Functions, and Web Pixels.",
        "Implement REST and GraphQL APIs, authentication, webhooks, and third-party integrations.",
        "Design MongoDB schemas and integrate Shopify metafields and metaobjects for merchant workflows.",
        "Migrated image storage to Azure Blob Storage and updated upload and retrieval workflows.",
      ],
    },
    {
      role: "Junior Software Engineer",
      company: "Doodle Inc.",
      location: "Mirpur DOHS, Dhaka",
      dates: "November 2023 – July 2025",
      scope:
        "Full-stack product work across hiring, social, and ticketing platforms built with Next.js, Node.js, and AWS-backed services.",
      highlights: [
        "Built recruitment features with React, Next.js, TypeScript, and AWS serverless services.",
        "Implemented GraphQL resolvers, Lambda functions, DynamoDB models, and role-based access using Cognito and AppSync.",
        "Contributed to a React-to-Next.js migration and investor analytics reporting.",
        "Implemented coupon management and collaborated on checkout validation for a concert ticketing platform.",
      ],
    },
    {
      role: "Intern Web Developer",
      company: "Tiggzy IT",
      location: "Kawran Bazar, Dhaka",
      dates: "July 2023 – October 2023",
      scope:
        "Frontend, backend, database, and deployment work for client portfolio, e-commerce, and HRM systems.",
      highlights: [
        "Built responsive portfolio sites with content management dashboards, REST APIs, and JWT authentication.",
        "Built an e-commerce platform with order and payment flows and an HR system with MySQL and role-based access.",
        "Deployed and maintained web applications and collaborated on code reviews and functional testing.",
      ],
    },
  ],
  featuredProjects: [
    {
      name: "Shopify Storefront Extensions",
      company: "Zecodeek IT Ltd",
      category: "Shopify Storefronts",
      impact: "Storefront features within Shopify themes.",
      summary:
        "Theme App Extensions and product quick view for Shopify storefronts.",
      proofPoints: [
        {
          label: "Challenge",
          text: "Storefronts needed app-provided features and a way to preview products without leaving the current page.",
        },
        {
          label: "Contribution",
          text: "Developed Theme App Extensions and implemented product quick view with the Shopify Section Rendering API.",
        },
        {
          label: "Result",
          text: "Enabled shoppers to preview product details directly from the storefront.",
        },
      ],
      stack: [
        "Shopify Liquid",
        "Theme App Extensions",
        "Section Rendering API",
      ],
    },
    {
      name: "Shopify App Development",
      company: "Zecodeek IT Ltd",
      category: "Shopify Apps",
      impact: "Custom admin workflows and integrations.",
      summary:
        "Internal Shopify apps built to support merchant operations beyond the default admin experience.",
      proofPoints: [
        {
          label: "Challenge",
          text: "Merchants needed custom workflows for dashboards, product operations, order handling, and third-party integrations.",
        },
        {
          label: "Contribution",
          text: "Built merchant dashboards, Admin Extensions, webhooks, and App Proxy endpoints. Migrated image uploads and retrieval to Azure Blob Storage.",
        },
        {
          label: "Result",
          text: "Supported merchant operations including referral code validation, multi-store data management, and order pagination.",
        },
      ],
      stack: [
        "React",
        "Node.js",
        "Express.js",
        "Shopify APIs (REST & GraphQL)",
        "Azure Blob Storage",
        "Polaris",
        "MongoDB",
      ],
    },
    {
      name: "Global Job Portal",
      company: "Doodle Inc.",
      category: "Multi-Role Platform",
      impact: "Global job portal with role-based access.",
      summary:
        "A role-based hiring platform combining admin tooling, search, notifications, email updates, and payments.",
      proofPoints: [
        {
          label: "Challenge",
          text: "The hiring platform needed role-based access and workflows for candidates, agencies, and employers.",
        },
        {
          label: "Contribution",
          text: "Built candidate-agency tagging and employer invitations. Implemented GraphQL notifications and AWS SES emails and collaborated on Amazon Payfort integration.",
        },
        {
          label: "Result",
          text: "Supported recruitment workflows with role-based access through AWS Cognito and AppSync.",
        },
      ],
      stack: [
        "Next.js",
        "React",
        "Node.js",
        "TypeScript",
        "Redux Toolkit",
        "GraphQL",
        "AWS",
      ],
    },
    {
      name: "Social Media Platform Migration",
      company: "Doodle Inc.",
      category: "Migration & Performance",
      impact: "Next.js migration on a platform with 7M+ registered users.",
      summary:
        "Migration work focused on improving SEO and performance for a large-scale social product.",
      proofPoints: [
        {
          label: "Challenge",
          text: "A high-traffic React application needed a move to Next.js to improve search visibility and performance at scale.",
        },
        {
          label: "Contribution",
          text: "Contributed to routing, component refactoring, SSR, and SSG. Collaborated on an investor analytics dashboard for daily and monthly active users.",
        },
        {
          label: "Result",
          text: "Supported SEO and performance improvements and helped add investor-facing reporting.",
        },
      ],
      stack: [
        "React",
        "Next.js",
        "JavaScript",
        "Redux",
        "GraphQL",
        "Material UI",
        "AWS",
      ],
    },
    {
      name: "Concert Event Organizer Platform",
      company: "Doodle Inc.",
      category: "Ticketing Platform",
      impact: "BDT 40M+ in single-event ticket sales.",
      summary:
        "Coupon management for a large-scale concert ticketing product across customer, backend, and admin flows.",
      proofPoints: [
        {
          label: "Challenge",
          text: "The ticketing platform needed reliable coupon logic across customer checkout, backend validation, and admin operations during high-volume sales.",
        },
        {
          label: "Contribution",
          text: "Independently implemented coupon management and collaborated on validation, usage limits, tracking, and checkout integration.",
        },
        {
          label: "Result",
          text: "Supported coupon workflows for a concert that recorded more than BDT 40M in ticket sales.",
        },
      ],
      stack: [
        "React",
        "Next.js",
        "Node.js",
        "Redux Toolkit",
        "GraphQL",
        "Material UI",
        "AWS",
      ],
    },
  ],
  problemSolving: [
    { name: "HackerRank", url: "https://hackerrank.com/showvike" },
    { name: "Codeforces", url: "https://codeforces.com/profile/showvike" },
    { name: "LeetCode", url: "https://leetcode.com/showvike" },
  ],
  education: {
    degree: "BSc (Hons) in Computer Science and Engineering",
    institution: "Dhaka City College, National University",
    academicSession: "2017–2021",
    graduationYear: "2023",
  },
  achievements: {
    highlights: [
      "Participant, ICPC 2019 Asia Dhaka Regional",
      "Participant, Dhaka City College Programming Contest 2019",
      "Winner, Dhaka City College Programming Weekly Contest 2018",
      "Participant, Islamic University of Technology ICT Fest 2018",
    ],
    leadership: ["Organizer & Judge, DCC CSE WEEK: 2020, 2021, 2022"],
  },
};
