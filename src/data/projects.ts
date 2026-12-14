import type { ImageMetadata } from "astro";
import conduit from "../assets/projects/conduit.png";
import mirrorCube from "../assets/projects/mirror-cube.webp";
import unicornReport from "../assets/projects/unicorn-report.png";

interface Project {
  id: string;
  name: string;
  subtitle?: string;
  category: string;
  description: string;
  detail: string;
  technologies: string[];
  testing?: string;
  note?: string;
  image: ImageMetadata;
  imageAlt: string;
  imageFocus?: "top";
  repository: string;
  demo: string;
  report?: { url: string; access: string };
}

export const projects: Project[] = [
  {
    id: "conduit",
    name: "Conduit",
    subtitle: "Full-stack RealWorld app",
    category: "Open-source full-stack project",
    description:
      "A Medium-style blogging platform built end to end: a NestJS + PostgreSQL REST API and a server-rendered React client, both validated by the official RealWorld test suites in CI.",
    detail:
      "The client keeps the JWT in an httpOnly cookie that only its server functions read, so the token never reaches the browser. API types are generated from the backend’s OpenAPI spec.",
    technologies: [
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "TanStack Start",
      "React 19",
      "Docker",
    ],
    testing:
      "13/13 official API test specs (Hurl) · 92 official e2e tests (Playwright) · GitHub Actions CI · Listed in the official RealWorld catalog",
    image: conduit,
    imageAlt: "Conduit home page with the global article feed and popular tags",
    imageFocus: "top",
    repository: "https://github.com/deysan/tanstack-start-realworld",
    demo: "https://conduit-tanstack-start.netlify.app",
    note: "Backend: github.com/deysan/nestjs-realworld-api · Swagger docs on Render.",
  },
  {
    id: "unicorn",
    name: "Unicorn",
    subtitle: "Quiz & Funnel Analytics",
    category: "Take-home project · Full-stack",
    description:
      "A three-step quiz and analytics dashboard with server-side offer selection, returning-user flows, and partner-confirmed leads and purchases.",
    detail:
      "Built with React and a Hono API on Cloudflare Workers, backed by D1/SQLite. Repeated partner callbacks are handled without double-counting results.",
    technologies: [
      "React",
      "TypeScript",
      "Hono",
      "Cloudflare Workers",
      "D1/SQLite",
      "Zod",
    ],
    testing: "Automated testing with Vitest and Playwright · GitHub Actions CI",
    note: "Public demo with synthetic data.",
    image: unicornReport,
    imageAlt:
      "Unicorn analytics report with date filters, quiz progression and funnel conversion metrics using synthetic data",
    imageFocus: "top",
    repository: "https://github.com/deysan/unicorn-funnel-analytics",
    demo: "https://unicorn-demo.unicorn-deysan.workers.dev/",
    report: {
      url: "https://unicorn-demo.unicorn-deysan.workers.dev/report",
      access: "Read-only access: demo / unicorn-demo",
    },
  },
  {
    id: "mirror-cube",
    name: "MirrorCube",
    category: "Personal project · Interactive 3D",
    description:
      "An interactive guide to solving a 2×2 Mirror Cube. Recreate a physical puzzle, find a solution, and follow animated steps in English or Ukrainian.",
    detail:
      "Built with React and Three.js, with solution search running in a Web Worker to keep the interface responsive.",
    technologies: [
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Web Workers",
    ],
    image: mirrorCube,
    imageAlt:
      "MirrorCube interface with a scrambled 3D puzzle and turn controls",
    repository: "https://github.com/deysan/mirror-cube",
    demo: "https://mirror-cube.netlify.app/",
  },
];
