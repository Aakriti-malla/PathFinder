import dotenv from "dotenv";
import neo4j from "neo4j-driver";

dotenv.config({
  path: ".env.local",
});

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

if (!uri || !username || !password) {
  throw new Error("Missing CognoDB environment variables");
}

const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

const roles = [
  {
    id: "frontend-engineer",
    name: "Frontend Engineer",
    category: "Engineering",
    description:
      "Build responsive and interactive web applications using modern frontend technologies.",
  },
  {
    id: "backend-engineer",
    name: "Backend Engineer",
    category: "Engineering",
    description:
      "Design APIs, services and backend systems that power scalable applications.",
  },
  {
    id: "full-stack-engineer",
    name: "Full Stack Engineer",
    category: "Engineering",
    description:
      "Build complete applications across frontend, backend and databases.",
  },
  {
    id: "mobile-developer",
    name: "Mobile Developer",
    category: "Engineering",
    description:
      "Build mobile applications for modern iOS and Android platforms using native or cross-platform frameworks.",
  },
  {
    id: "data-engineer",
    name: "Data Engineer",
    category: "Data",
    description:
      "Build reliable pipelines and systems for processing and analyzing data.",
  },
  {
    id: "devops-engineer",
    name: "DevOps Engineer",
    category: "Infrastructure",
    description:
      "Automate infrastructure, deployment and monitoring for software systems.",
  },
];

const skills = [
  // Fundamentals
  {
    id: "programming-basics",
    name: "Programming Fundamentals",
    category: "Fundamentals",
    level: "Beginner",
  },
  {
    id: "html",
    name: "HTML",
    category: "Frontend",
    level: "Beginner",
  },
  {
    id: "css",
    name: "CSS",
    category: "Frontend",
    level: "Beginner",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    level: "Intermediate",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    level: "Intermediate",
  },

  // Frontend frameworks
  {
    id: "react",
    name: "React",
    category: "Frontend",
    level: "Intermediate",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    level: "Advanced",
  },
  {
    id: "angular",
    name: "Angular",
    category: "Frontend",
    level: "Intermediate",
  },
  {
    id: "vuejs",
    name: "Vue.js",
    category: "Frontend",
    level: "Intermediate",
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Intermediate",
  },
  {
    id: "web-accessibility",
    name: "Web Accessibility",
    category: "Frontend",
    level: "Intermediate",
  },
  {
    id: "web-performance",
    name: "Web Performance",
    category: "Frontend",
    level: "Advanced",
  },

  // Mobile
  {
    id: "react-native",
    name: "React Native",
    category: "Mobile",
    level: "Advanced",
  },
  {
    id: "dart",
    name: "Dart",
    category: "Mobile",
    level: "Intermediate",
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "Mobile",
    level: "Advanced",
  },
  {
    id: "swift",
    name: "Swift",
    category: "Mobile",
    level: "Intermediate",
  },
  {
    id: "ios-development",
    name: "iOS Development",
    category: "Mobile",
    level: "Advanced",
  },
  {
    id: "kotlin",
    name: "Kotlin",
    category: "Mobile",
    level: "Intermediate",
  },
  {
    id: "android-development",
    name: "Android Development",
    category: "Mobile",
    level: "Advanced",
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    level: "Intermediate",
  },
  {
    id: "rest-api",
    name: "REST APIs",
    category: "Backend",
    level: "Intermediate",
  },
  {
    id: "graphql",
    name: "GraphQL",
    category: "Backend",
    level: "Intermediate",
  },

  // Database
  {
    id: "sql",
    name: "SQL",
    category: "Database",
    level: "Intermediate",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Database",
    level: "Intermediate",
  },
  {
    id: "database-design",
    name: "Database Design",
    category: "Database",
    level: "Intermediate",
  },

  // DevOps / Cloud
  {
    id: "git",
    name: "Git",
    category: "Tools",
    level: "Beginner",
  },
  {
    id: "linux",
    name: "Linux",
    category: "Infrastructure",
    level: "Intermediate",
  },
  {
    id: "docker",
    name: "Docker",
    category: "DevOps",
    level: "Intermediate",
  },
  {
    id: "ci-cd",
    name: "CI/CD",
    category: "DevOps",
    level: "Intermediate",
  },
  {
    id: "aws",
    name: "AWS",
    category: "Cloud",
    level: "Intermediate",
  },

  // Data
  {
    id: "python",
    name: "Python",
    category: "Data",
    level: "Intermediate",
  },
  {
    id: "data-pipelines",
    name: "Data Pipelines",
    category: "Data",
    level: "Advanced",
  },
];

const resources = [
  {
    id: "javascript-mdn",
    name: "JavaScript Guide",
    type: "Documentation",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    id: "react-docs",
    name: "React Documentation",
    type: "Documentation",
    url: "https://react.dev/",
  },
  {
    id: "typescript-handbook",
    name: "TypeScript Handbook",
    type: "Documentation",
    url: "https://www.typescriptlang.org/docs/",
  },
  {
    id: "nextjs-docs",
    name: "Next.js Documentation",
    type: "Documentation",
    url: "https://nextjs.org/docs",
  },
  {
    id: "angular-docs",
    name: "Angular Documentation",
    type: "Documentation",
    url: "https://angular.dev/",
  },
  {
    id: "vuejs-docs",
    name: "Vue.js Documentation",
    type: "Documentation",
    url: "https://vuejs.org/guide/introduction.html",
  },
  {
    id: "react-native-docs",
    name: "React Native Documentation",
    type: "Documentation",
    url: "https://reactnative.dev/docs/getting-started",
  },
  {
    id: "flutter-docs",
    name: "Flutter Documentation",
    type: "Documentation",
    url: "https://docs.flutter.dev/",
  },
  {
    id: "dart-docs",
    name: "Dart Documentation",
    type: "Documentation",
    url: "https://dart.dev/guides",
  },
  {
    id: "swift-docs",
    name: "Swift Documentation",
    type: "Documentation",
    url: "https://www.swift.org/documentation/",
  },
  {
    id: "kotlin-docs",
    name: "Kotlin Documentation",
    type: "Documentation",
    url: "https://kotlinlang.org/docs/home.html",
  },
  {
    id: "git-book",
    name: "Pro Git",
    type: "Book",
    url: "https://git-scm.com/book/en/v2",
  },
  {
    id: "docker-docs",
    name: "Docker Documentation",
    type: "Documentation",
    url: "https://docs.docker.com/",
  },
  {
    id: "aws-learning",
    name: "AWS Learning Resources",
    type: "Learning",
    url: "https://aws.amazon.com/training/",
  },
  {
    id: "python-docs",
    name: "Python Documentation",
    type: "Documentation",
    url: "https://docs.python.org/3/",
  },
];

const projects = [
  {
    id: "portfolio-website",
    name: "Portfolio Website",
    description:
      "Build a responsive personal portfolio using modern frontend technologies.",
    difficulty: "Beginner",
  },
  {
    id: "task-manager",
    name: "Task Management App",
    description:
      "Build a task management application with filtering, sorting and persistence.",
    difficulty: "Intermediate",
  },
  {
    id: "analytics-dashboard",
    name: "Analytics Dashboard",
    description:
      "Build an interactive dashboard with charts and API-driven data.",
    difficulty: "Intermediate",
  },
  {
    id: "ecommerce-api",
    name: "E-commerce API",
    description:
      "Build a REST API for products, users, orders and payments.",
    difficulty: "Intermediate",
  },
  {
    id: "full-stack-blog",
    name: "Full Stack Blog",
    description:
      "Build a complete blog application with frontend, backend and database.",
    difficulty: "Intermediate",
  },
  {
    id: "data-pipeline",
    name: "Data Pipeline",
    description:
      "Build a pipeline that collects, transforms and stores structured data.",
    difficulty: "Advanced",
  },
  {
    id: "cross-platform-app",
    name: "Cross-Platform Mobile App",
    description:
      "Build a mobile app that runs on both iOS and Android from a single codebase.",
    difficulty: "Intermediate",
  },
  {
    id: "native-ios-app",
    name: "Native iOS App",
    description:
      "Build a native iOS application using Swift.",
    difficulty: "Intermediate",
  },
  {
    id: "native-android-app",
    name: "Native Android App",
    description:
      "Build a native Android application using Kotlin.",
    difficulty: "Intermediate",
  },
];

const roleSkills: Record<string, string[]> = {
  "frontend-engineer": [
    "html",
    "css",
    "javascript",
    "typescript",
    "react",
    "nextjs",
    "angular",
    "vuejs",
    "tailwind-css",
    "git",
    "web-accessibility",
    "web-performance",
  ],

  "backend-engineer": [
    "programming-basics",
    "javascript",
    "nodejs",
    "rest-api",
    "graphql",
    "sql",
    "mongodb",
    "git",
    "docker",
  ],

  "full-stack-engineer": [
    "html",
    "css",
    "javascript",
    "typescript",
    "react",
    "nodejs",
    "rest-api",
    "sql",
    "git",
    "docker",
  ],

  "mobile-developer": [
    "programming-basics",
    "javascript",
    "typescript",
    "react",
    "react-native",
    "dart",
    "flutter",
    "swift",
    "ios-development",
    "kotlin",
    "android-development",
    "git",
    "rest-api",
  ],

  "data-engineer": [
    "programming-basics",
    "python",
    "sql",
    "database-design",
    "data-pipelines",
    "linux",
    "docker",
    "aws",
  ],

  "devops-engineer": [
    "programming-basics",
    "linux",
    "git",
    "docker",
    "ci-cd",
    "aws",
  ],
};

const prerequisites: [string, string][] = [
  ["programming-basics", "javascript"],
  ["programming-basics", "python"],

  // Web frontend
  ["html", "react"],
  ["css", "react"],
  ["javascript", "typescript"],
  ["javascript", "react"],
  ["react", "nextjs"],
  ["css", "tailwind-css"],
  ["html", "angular"],
  ["css", "angular"],
  ["typescript", "angular"],
  ["html", "vuejs"],
  ["css", "vuejs"],
  ["javascript", "vuejs"],

  // Mobile - cross platform
  ["javascript", "react-native"],
  ["react", "react-native"],
  ["typescript", "react-native"],
  ["programming-basics", "dart"],
  ["dart", "flutter"],

  // Mobile - native
  ["programming-basics", "swift"],
  ["swift", "ios-development"],
  ["programming-basics", "kotlin"],
  ["kotlin", "android-development"],

  // Backend
  ["javascript", "nodejs"],
  ["nodejs", "rest-api"],
  ["rest-api", "graphql"],

  // Database
  ["programming-basics", "sql"],
  ["sql", "database-design"],

  // DevOps
  ["linux", "docker"],
  ["docker", "ci-cd"],
  ["ci-cd", "aws"],

  // Data
  ["python", "data-pipelines"],
  ["sql", "data-pipelines"],
];

const skillResources: [string, string][] = [
  ["javascript", "javascript-mdn"],
  ["react", "react-docs"],
  ["typescript", "typescript-handbook"],
  ["nextjs", "nextjs-docs"],
  ["angular", "angular-docs"],
  ["vuejs", "vuejs-docs"],
  ["react-native", "react-native-docs"],
  ["flutter", "flutter-docs"],
  ["dart", "dart-docs"],
  ["swift", "swift-docs"],
  ["kotlin", "kotlin-docs"],
  ["git", "git-book"],
  ["docker", "docker-docs"],
  ["aws", "aws-learning"],
  ["python", "python-docs"],
];

const projectSkills: [string, string][] = [
  ["portfolio-website", "html"],
  ["portfolio-website", "css"],
  ["portfolio-website", "javascript"],
  ["portfolio-website", "react"],
  ["portfolio-website", "nextjs"],

  ["task-manager", "javascript"],
  ["task-manager", "react"],
  ["task-manager", "typescript"],
  ["task-manager", "rest-api"],

  ["analytics-dashboard", "react"],
  ["analytics-dashboard", "typescript"],
  ["analytics-dashboard", "graphql"],

  ["ecommerce-api", "nodejs"],
  ["ecommerce-api", "rest-api"],
  ["ecommerce-api", "sql"],
  ["ecommerce-api", "docker"],

  ["full-stack-blog", "react"],
  ["full-stack-blog", "nodejs"],
  ["full-stack-blog", "rest-api"],
  ["full-stack-blog", "sql"],

  ["data-pipeline", "python"],
  ["data-pipeline", "sql"],
  ["data-pipeline", "data-pipelines"],
  ["data-pipeline", "docker"],

  ["cross-platform-app", "react-native"],
  ["cross-platform-app", "flutter"],
  ["cross-platform-app", "dart"],
  ["cross-platform-app", "typescript"],

  ["native-ios-app", "swift"],
  ["native-ios-app", "ios-development"],

  ["native-android-app", "kotlin"],
  ["native-android-app", "android-development"],
];

const projectRoles: [string, string][] = [
  ["portfolio-website", "frontend-engineer"],
  ["task-manager", "frontend-engineer"],
  ["task-manager", "full-stack-engineer"],
  ["analytics-dashboard", "frontend-engineer"],
  ["ecommerce-api", "backend-engineer"],
  ["full-stack-blog", "full-stack-engineer"],
  ["data-pipeline", "data-engineer"],
  ["cross-platform-app", "mobile-developer"],
  ["native-ios-app", "mobile-developer"],
  ["native-android-app", "mobile-developer"],
];

async function seed() {
  const session = driver.session();

  try {
    console.log("Clearing existing graph...");

    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    console.log("Creating roles...");

    for (const role of roles) {
      await session.run(
        `
        CREATE (:Role {
          id: $id,
          name: $name,
          category: $category,
          description: $description
        })
        `,
        role
      );
    }

    console.log("Creating skills...");

    for (const skill of skills) {
      await session.run(
        `
        CREATE (:Skill {
          id: $id,
          name: $name,
          category: $category,
          level: $level
        })
        `,
        skill
      );
    }

    console.log("Creating resources...");

    for (const resource of resources) {
      await session.run(
        `
        CREATE (:Resource {
          id: $id,
          name: $name,
          type: $type,
          url: $url
        })
        `,
        resource
      );
    }

    console.log("Creating projects...");

    for (const project of projects) {
      await session.run(
        `
        CREATE (:Project {
          id: $id,
          name: $name,
          description: $description,
          difficulty: $difficulty
        })
        `,
        project
      );
    }

    console.log("Creating role → skill relationships...");

    for (const [roleId, skillIds] of Object.entries(roleSkills)) {
      for (const skillId of skillIds) {
        await session.run(
          `
          MATCH (r:Role {id: $roleId})
          MATCH (s:Skill {id: $skillId})
          CREATE (r)-[:REQUIRES]->(s)
          `,
          { roleId, skillId }
        );
      }
    }

    console.log("Creating skill prerequisites...");

    for (const [prerequisiteId, skillId] of prerequisites) {
      await session.run(
        `
        MATCH (prerequisite:Skill {id: $prerequisiteId})
        MATCH (skill:Skill {id: $skillId})
        CREATE (prerequisite)-[:PREREQUISITE_OF]->(skill)
        `,
        {
          prerequisiteId,
          skillId,
        }
      );
    }

    console.log("Creating skill → resource relationships...");

    for (const [skillId, resourceId] of skillResources) {
      await session.run(
        `
        MATCH (s:Skill {id: $skillId})
        MATCH (r:Resource {id: $resourceId})
        CREATE (s)-[:HAS_RESOURCE]->(r)
        `,
        {
          skillId,
          resourceId,
        }
      );
    }

    console.log("Creating project → skill relationships...");

    for (const [projectId, skillId] of projectSkills) {
      await session.run(
        `
        MATCH (p:Project {id: $projectId})
        MATCH (s:Skill {id: $skillId})
        CREATE (p)-[:BUILDS]->(s)
        `,
        {
          projectId,
          skillId,
        }
      );
    }

    console.log("Creating project → role relationships...");

    for (const [projectId, roleId] of projectRoles) {
      await session.run(
        `
        MATCH (p:Project {id: $projectId})
        MATCH (r:Role {id: $roleId})
        CREATE (p)-[:RELEVANT_TO]->(r)
        `,
        {
          projectId,
          roleId,
        }
      );
    }

    console.log("Seed completed successfully.");
  } finally {
    await session.close();
    await driver.close();
  }
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});