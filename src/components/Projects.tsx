import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Layers3,
  Sparkles,
  Star,
  Wrench,
  X,
  Zap,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────

type CaseStudyContent = {
  problem: string;
  architecture: string;
  challenges: string[];
  solution: string;
  impact: string[];
};

type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
  badge?: string;
  badgeColor?: string;
  projectType?: string;
  focus?: string;
  highlights?: string[];
  caseStudy?: CaseStudyContent;
};

// ─────────────────────────────────────────────────────────────
// Projects Data (Updated with Real Context from READMEs)
// ─────────────────────────────────────────────────────────────

const projects: Project[] = [
  {
    title: "Real-Time Analytics Dashboard",
    description:
      "A production-grade, RBAC analytics dashboard that streams live business metrics via WebSockets. Features role-scoped data visualization (Admin/Analyst/Viewer), dynamic filtering, and admin-only CSV/PDF export — built with a fully type-safe TypeScript stack.",
    image: "/projects/Real-Time Analytics Dashboard.webp",
    tech: [
      "Next.js 16",
      "NestJS",
      "TypeScript",
      "Socket.io",
      "Prisma",
      "Supabase",
      "Recharts",
      "Zustand",
      "JWT",
      "Tailwind CSS",
    ],
    githubUrl:
      "https://github.com/razazaheer12/Real-Time-Analytics-Dashboard",
    featured: true,
    badge: "Enterprise",
    badgeColor: "from-emerald-500 to-teal-400",
    projectType: "Production Dashboard",
    focus: "Real-time analytics & RBAC",
    highlights: ["Live metrics", "Role-based access", "Data export"],
    caseStudy: {
      problem:
        "Businesses struggle to monitor live operational telemetry securely without risking data leakage across organizational tiers or causing high latency overhead via polling.",
      architecture:
        "Built with Next.js 16 App Router on the frontend and NestJS with Prisma ORM on the backend. Socket.io manages bidirectional WebSockets while Supabase (PostgreSQL) handles persistence. State is unified via Zustand.",
      challenges: [
        "Enforcing strict JWT-based room authorization inside WebSocket gateways for dynamic RBAC roles (Admin/Analyst/Viewer).",
        "Preventing chart re-render cascades during 4-second real-time live metric broadcasts.",
        "Generating server-side PDF and CSV reports on-the-fly using pdfkit and json2csv without blocking the event loop.",
      ],
      solution:
        "Engineered an event-driven architecture using Socket.io namespaces and JWT authorization guards, paired with Zustand filter stores and Recharts for seamless dynamic visualizations.",
      impact: [
        "Achieved 100% data scope isolation across Admin, Analyst, and Viewer roles.",
        "Sub-100ms real-time metric updates without page reloads or polling overhead.",
        "Zero UI thread blockage during server-side report generation.",
      ],
    },
  },
  {
    title: "PDF RAG Chatbot",
    description:
      "A full-stack chatbot that lets you upload any PDF and chat with it. Powered by a RAG pipeline with Pinecone vector search, multi-turn memory, streamed answers with source citations, and runtime switching between multiple free LLMs via OpenRouter.",
    image: "/projects/pdf-rag.webp",
    tech: [
      "Next.js 16",
      "NestJS",
      "TypeScript",
      "Pinecone",
      "OpenRouter",
      "RAG",
      "Transformers.js",
      "SSE",
      "Tailwind CSS v4",
    ],
    githubUrl: "https://github.com/razazaheer12/Pdf-RAG-Chatbot",
    featured: true,
    badge: "AI Project",
    badgeColor: "from-purple-500 to-pink-500",
    projectType: "AI Application",
    focus: "Document intelligence & RAG",
    highlights: ["Source citations", "Model switching", "Streaming answers"],
    caseStudy: {
      problem:
        "Extracting answers from long PDFs is slow, and standalone LLMs often hallucinate details that are not in the document or cannot show where an answer came from.",
      architecture:
        "NestJS backend parses PDFs with pdf-parse, splits them into overlapping chunks, embeds each chunk with multilingual-e5-large (1024-dim) and stores the vectors in a unique Pinecone namespace per PDF. The Next.js 16 frontend sends each question with the last 6 messages, receives source citations first, then streams the answer token by token over Server-Sent Events (SSE).",
      challenges: [
        "Tuning chunking (1000 characters with 200 overlap) so context boundaries are preserved without overflowing the model's context window.",
        "Retrieving only relevant context: top-4 chunks with a similarity score above 0.4, so unrelated questions get a polite fallback instead of a made-up answer.",
        "Streaming two kinds of data over one SSE connection: source citations (chunk index, excerpt, score) first, then answer tokens.",
        "Keeping follow-up questions like \"explain the second point\" working by replaying recent conversation history to the LLM.",
      ],
      solution:
        "Designed a custom RAG pipeline with conversation memory and grounded prompts, integrated with the OpenRouter API so users can switch between models (Nemotron, Qwen, Auto Router) mid-conversation from a popover selector with performance badges.",
      impact: [
        "Every answer shows clickable source pills with excerpts and relevance scores, so users can verify where it came from.",
        "Multi-turn conversation memory makes follow-up questions work naturally.",
        "Out-of-scope questions are rejected politely, keeping answers grounded in the uploaded document.",
        "Supports PDFs up to 20MB with an animated upload and processing progress flow.",
      ],
    },
  },
  {
    title: "Real-Time Chat App",
    description:
      "Production-ready messaging platform with topic-based chat rooms, private DMs, real-time online presence, and profile customization. Built with MERN stack and Socket.io for instant bidirectional communication.",
    image: "/projects/realtime-chat.webp",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Socket.io",
      "JWT",
      "Zustand",
      "Cloudinary",
      "Tailwind CSS",
    ],
    liveUrl: "https://real-time-chat-app-pi-lake.vercel.app",
    githubUrl: "https://github.com/razazaheer12/Real-Time-Chat_App",
    featured: true,
    badge: "Full-Stack",
    badgeColor: "from-blue-500 to-cyan-400",
    projectType: "Full-Stack Application",
    focus: "Real-time communication",
    highlights: ["Live messaging", "Private DMs", "Online presence"],
    caseStudy: {
      problem:
        "Modern messaging applications require instant multi-tab sync, presence detection, and low-latency audio/badge alerts without compromising data security or persistent history.",
      architecture:
        "MERN Stack architecture powered by Node.js/Express and MongoDB Atlas. Socket.io drives room broadcasting and DMs, containerized via Docker on Hugging Face Spaces with a Vercel-hosted React frontend.",
      challenges: [
        "Handling socket connection lifecycles across client reloads and background tabs without dropping message packets.",
        "Synchronizing global application state, unread counters, and typing indicators seamlessly using Zustand.",
        "Managing cloud image uploads efficiently via Cloudinary integration for chat media and user profiles.",
      ],
      solution:
        "Implemented socket connection guards with Zustand state hydration, instant JWT handshakes, and event-driven room channel handlers.",
      impact: [
        "WhatsApp Web-level messaging speed with instant synchronization across multiple browser tabs.",
        "Reliable presence tracking and zero message loss during socket reconnections.",
        "Containerized, zero-downtime backend deployment pipeline.",
      ],
    },
  },
 {
    title: "WeatherFlow",
    description:
      "A premium, app-like weather experience with hourly and 5-day forecasts, favorite cities, temperature trend charts, unit switching, and installable offline-first PWA with a hand-built service worker.",
    image: "/projects/weatherflow.webp",
    tech: [
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Tailwind CSS v4",
      "Recharts",
      "OpenWeatherMap API",
      "PWA",
    ],
    liveUrl: "https://weather-flow-web-app.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/weather-flow-app",
  },
  {
    title: "HabitFlow",
    description:
      "A mobile-first, local-first PWA for daily habit tracking, streak protection, micro-journaling, and GitHub-style consistency analytics with offline support and JSON backup/restore.",
    image: "/projects/habitflow.webp",
    tech: [
      "React 19",
      "TypeScript 6",
      "Vite 8",
      "Tailwind CSS v4",
      "React Router 7",
      "PWA",
    ],
    liveUrl: "https://habitflow-space.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/HabitFlow",
  },
  {
    title: "PDF-Shift-Engine (MyPDF Online Toolkit)",
    description:
      "A fast and modern PDF toolkit for PDF to Word (.docx) and Word to PDF conversions, powered by server-side stream processing through CloudConvert, with persistent conversion history and a clean light UI.",
    image: "/projects/mypdf.webp",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
      "CloudConvert API v2",
    ],
    liveUrl: "https://pdf-shift-engine.vercel.app",
    githubUrl: "https://github.com/razazaheer12/PDF-Shift-Engine.git",
  },
  {
    title: "MIUI BMI Calculator & Health Tracker",
    description:
      "A sleek Xiaomi MIUI/HyperOS-inspired BMI calculator with glassmorphism UI, animated transitions, interactive trend charts, unit conversion, and full offline PWA support. Privacy-first with zero backend.",
    image: "/projects/bmi-calculator.webp",
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Motion",
      "Recharts",
      "PWA",
    ],
    liveUrl: "https://bmi-ui-calculator.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/BMI-Calculator",
  },
{
    title: "Quizlett - MCQ Platform",
    description:
      "A polished, local-first quiz platform with Math, Programming, and General Knowledge sections. Features sequential and batch quiz modes, keyboard shortcuts, animated score insights, unlockable achievements, and a dark-first theme with zero-flash loading.",
    image: "/projects/quizlett.webp",
    tech: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
    ],
    liveUrl: "https://quizlett-mcqs.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/Quizlett",
  },
    {
    title: "TaskPulse - Local-First Task Manager",
    description:
      "A calm, offline-first PWA for focused productivity. Features inline double-click editing, priority levels, modal confirmation guards, and dark/light mode with zero cloud lock-in.",
    image: "/projects/taskpulse.webp",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Base UI", "PWA"],
    liveUrl: "https://task-pulse-webapp.netlify.app/",
    githubUrl: "https://github.com/razazaheer12/Task-Pulse",
  },
    {
    title: "Sun & Moon Tracker",
    description:
      "A multi-timezone world clock where every city gets an animated sky card with day/night gradients, a moving sun or moon, and drifting clouds based on its local time. Search 280+ cities, reorder and remove cards.",
    image: "/projects/sun-moon.webp",
    tech: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "cmdk",
    ],
    liveUrl: "https://sun-moon-tracker-a27p.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/Sun_Moon-Tracker",
  },
  {
    title: "Jokester - Interactive Joke Discovery Engine",
    description:
      "Full-stack web application allowing users to discover and custom-filter jokes by category, type, and content flags using server-side EJS rendering and JokeAPI integration.",
    image: "/projects/jokester.webp",
    tech: ["Node.js", "Express.js", "EJS", "Axios", "JokeAPI v2", "JavaScript ES6"],
    liveUrl: "https://jokester-omega.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/Jokester",
  },
  {
    title: "Cocktail Explorer",
    description:
      "Premium Express + EJS web app using TheCocktailDB API to search and display cocktail recipes with ingredients and instructions.",
    image: "/projects/cocktail.webp",
    tech: ["Node.js", "Express.js", "EJS", "AXIOS", "TheCocktailDB API"],
    liveUrl: "https://cocktail-explorer-psi.vercel.app/",
    githubUrl: "https://github.com/razazaheer12/Cocktail-Explorer",
  },
  {
    title: "Recipe Finder",
    description:
      "Feature-rich app to discover recipes worldwide. Search meals, view detailed instructions, check ingredients, and watch cooking videos.",
    image: "/projects/recipe-finder.webp",
    tech: ["HTML5", "CSS3", "JavaScript ES6", "TheMealDB API"],
    liveUrl: "https://recipe-finder-12.netlify.app/",
    githubUrl: "https://github.com/razazaheer12/Recipe-Finder",
  },
  {
    title: "GitHub User Finder",
    description:
      "A modern, dark-themed GitHub profile and repository search tool powered by GitHub REST API, featuring live statistics, recent repos, and dynamic DOM rendering.",
    image: "/projects/github-finder.webp",
    tech: ["HTML5", "CSS3", "JavaScript ES6", "GitHub REST API", "Font Awesome"],
    liveUrl: "https://github-finder2002.netlify.app/",
    githubUrl: "https://github.com/razazaheer12/Github-Finder",
  },
  {
    title: "Neural Canvas - AI Art Studio",
    description:
      "AI-powered art style studio that transforms photos into stunning masterpieces using sophisticated AI-inspired filters and real-time adjustments.",
    image: "/projects/neural-canvas.webp",
    tech: ["JavaScript", "CSS3", "HTML5"],
    liveUrl: "https://canvas-photoeditor-ai.netlify.app/",
    githubUrl:
      "https://github.com/razazaheer12/Neural-Canvas--AI-Art-Style-Transfer-Studio",
  },
  {
    title: "Modern Snake Game",
    description:
      "Classic Snake Game reimagined with pause/resume, speed boosts, sound effects, and a clean modern UI. Built with vanilla JS.",
    image: "/projects/snake-game.webp",
    tech: ["HTML5", "CSS3", "JavaScript ES6"],
    liveUrl: "https://snake-game0999.netlify.app/",
    githubUrl: "https://github.com/razazaheer12/Snake-game",
  },
];

// ─────────────────────────────────────────────────────────────
// Animation Variants
// ─────────────────────────────────────────────────────────────

const typingContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const typingText = {
  hidden: { opacity: 0, y: "0.25em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

// ─────────────────────────────────────────────────────────────
// Case Study Modal Component
// ─────────────────────────────────────────────────────────────

const CaseStudyModal = React.memo(
  ({
    project,
    onClose,
  }: {
    project: Project;
    onClose: () => void;
  }) => {
    if (!project.caseStudy) return null;
    const { problem, architecture, challenges, solution, impact } =
      project.caseStudy;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        /* Fixed z-index to z-[9999] and added top padding (pt-20) to prevent top navbar collision */
        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 pt-20 backdrop-blur-md sm:p-6 sm:pt-24"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
          onClick={(e) => e.stopPropagation()}
          /* Adjusted max-height to max-h-[82vh] so it fits perfectly between header and footer */
          className="relative flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] border border-purple-500/40 bg-[#0b0a1d] shadow-[0_0_50px_rgba(168,85,247,0.20)]"
        >
          {/* Header */}
          <div className="relative flex items-center justify-between border-b border-purple-900/50 p-5 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-950/30 text-purple-300">
                <BookOpen size={20} />
              </div>
              <div>
                <span
                  className="text-[10px] font-bold uppercase tracking-[2px] text-purple-400"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Engineering Case Study
                </span>
                <h3
                  className="text-lg font-bold text-white sm:text-xl"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  {project.title}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/30 bg-purple-950/40 text-gray-300 transition-colors hover:bg-purple-600 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="custom-scrollbar space-y-7 overflow-y-auto p-6 sm:p-8">
            {/* 01. Problem */}
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-bold text-purple-400">01.</span>
                <h4
                  className="text-sm font-bold uppercase tracking-[1.5px] text-white"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  The Problem
                </h4>
              </div>
              <p
                className="text-xs leading-[1.8] text-gray-300 sm:text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {problem}
              </p>
            </div>

            {/* 02. Architecture */}
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-bold text-purple-400">02.</span>
                <h4
                  className="text-sm font-bold uppercase tracking-[1.5px] text-white"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Tech Architecture
                </h4>
              </div>
              <p
                className="text-xs leading-[1.8] text-gray-300 sm:text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {architecture}
              </p>
            </div>

            {/* 03. Key Engineering Challenges */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xs font-bold text-purple-400">03.</span>
                <h4
                  className="text-sm font-bold uppercase tracking-[1.5px] text-white"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Key Engineering Challenges
                </h4>
              </div>
              <div className="space-y-2">
                {challenges.map((challenge, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-purple-900/40 bg-purple-950/20 p-3"
                  >
                    <Wrench
                      size={15}
                      className="mt-0.5 shrink-0 text-purple-400"
                    />
                    <span
                      className="text-xs text-gray-300"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {challenge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 04. Live Solution & System Implementation */}
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-bold text-purple-400">04.</span>
                <h4
                  className="text-sm font-bold uppercase tracking-[1.5px] text-white"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Live Solution & System Implementation
                </h4>
              </div>
              <p
                className="text-xs leading-[1.8] text-gray-300 sm:text-sm"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {solution}
              </p>
            </div>

            {/* 05. Impact & Performance Metrics */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="text-xs font-bold text-purple-400">05.</span>
                <h4
                  className="text-sm font-bold uppercase tracking-[1.5px] text-white"
                  style={{ fontFamily: "'Sora', sans-serif" }}
                >
                  Impact & Performance Metrics
                </h4>
              </div>
              <div className="space-y-2">
                {impact.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-emerald-400"
                    />
                    <span
                      className="text-xs font-medium text-gray-200"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-purple-900/50 p-4 px-6 bg-[#080716]">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-purple-300 hover:text-white"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <Github size={14} /> Repository Context
            </a>
            <button
              onClick={onClose}
              className="rounded-full bg-purple-600 px-5 py-2 text-xs font-bold text-white hover:bg-purple-500"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Close Study
            </button>
          </div>
        </motion.div>
      </motion.div>
    );
  }
);

CaseStudyModal.displayName = "CaseStudyModal";

// ─────────────────────────────────────────────────────────────
// Featured Spotlight Card
// ─────────────────────────────────────────────────────────────

const SpotlightCard = React.memo(
  ({
    project,
    direction,
    projectNumber,
    onOpenCaseStudy,
  }: {
    project: Project;
    direction: number;
    projectNumber: number;
    onOpenCaseStudy: (project: Project) => void;
  }) => (
    <motion.div
      key={project.title}
      custom={direction}
      initial={{ opacity: 0, x: direction > 0 ? 70 : -70, scale: 0.985 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: direction > 0 ? -70 : 70, scale: 0.985 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-purple-900/50 bg-[#0b0a1d]/80 shadow-2xl shadow-black/20 backdrop-blur-xl transition-all duration-500 hover:border-purple-500/50 hover:shadow-[0_0_35px_rgba(168,85,247,0.10)] lg:flex-row"
    >
      <div className="relative h-64 shrink-0 overflow-hidden bg-[#050816] sm:h-80 lg:h-auto lg:min-h-[390px] lg:w-[55%]">
<img
  src={project.image}
  alt={project.title}
  width="600"
  height="340"
  loading="lazy"
  decoding="async"
  className="w-full h-full object-contain object-center p-2 transition-transform duration-700 ease-out group-hover:scale-105"
/>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/25" />
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.10] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

        <div className="absolute left-5 top-5 z-10">
          <span
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-950/20 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.8px] text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.15)] backdrop-blur-md"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            <Star size={10} fill="currentColor" aria-hidden="true" />
            {project.badge}
          </span>
        </div>

        <div className="absolute bottom-5 left-5 z-10">
          <span
            className="text-[11px] font-semibold uppercase tracking-[2px] text-white/65"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Project {String(projectNumber).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col justify-between p-6 sm:p-7 lg:p-8 xl:p-9">
        <div className="pointer-events-none absolute inset-0 rounded-r-[1.75rem] bg-gradient-to-br from-blue-500/[0.04] via-purple-500/[0.05] to-pink-500/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative z-10">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span
                className="text-[10px] font-bold uppercase tracking-[1.8px] text-purple-400"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {project.projectType}
              </span>
              <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-white/20" />
              <span
                className="text-[10px] font-medium uppercase tracking-[1.2px] text-gray-400"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                Featured
              </span>
            </div>

            <span
              className="hidden text-[11px] font-medium text-gray-400 sm:block"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {String(projectNumber).padStart(2, "0")} / 03
            </span>
          </div>

          <div className="mb-4">
            <h3
              className="max-w-2xl text-2xl font-bold leading-tight tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-purple-300 sm:text-3xl"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {project.title}
            </h3>
            <p
              className="mt-2 text-xs font-medium text-gray-400"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {project.focus}
            </p>
          </div>

          <p
            className="max-w-xl text-sm leading-[1.8] text-gray-400"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {project.description}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {project.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center gap-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                  <span className="text-[11px] font-medium text-gray-300">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="my-6 h-px w-full bg-purple-900/40" />

          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <Code2
                size={13}
                className="text-gray-400"
                aria-hidden="true"
              />
              <span
                className="text-[10px] font-bold uppercase tracking-[1.8px] text-gray-400"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                Built with
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 7).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-purple-500/25 bg-purple-950/30 px-2.5 py-1 text-[10px] font-semibold text-purple-300"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 7 && (
                <span
                  className="rounded-full border border-dashed border-gray-200 bg-gray-50 px-2.5 py-1 text-[10px] font-semibold text-gray-400 dark:border-white/[0.08] dark:bg-white/[0.035] dark:text-gray-500"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  +{project.tech.length - 7} more
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-7 flex flex-wrap items-center gap-2.5">
          {/* Case Study Button Trigger */}
          {project.caseStudy && (
            <button
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-2 rounded-full border border-purple-500/50 bg-purple-950/40 px-4 py-2.5 text-xs font-bold text-purple-200 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_10px_35px_rgba(168,85,247,0.35)]"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <BookOpen size={13} aria-hidden="true" />
              Read Case Study
            </button>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/cta inline-flex items-center gap-2 rounded-full border border-purple-500/50 bg-purple-600 px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-purple-500 hover:shadow-[0_10px_35px_rgba(168,85,247,0.40)]"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <ExternalLink size={13} aria-hidden="true" />
              View Live
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover/cta:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/50 bg-[#0b0a1d]/80 px-4 py-2.5 text-xs font-bold text-gray-300 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_10px_35px_rgba(168,85,247,0.35)]"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            <Github size={13} aria-hidden="true" />
            View Code
          </a>
        </div>
      </div>
    </motion.div>
  )
);

SpotlightCard.displayName = "SpotlightCard";

// ─────────────────────────────────────────────────────────────
// Regular Project Card
// ─────────────────────────────────────────────────────────────

const ProjectCard = React.memo(
  ({ project, index }: { project: Project; index: number }) => (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -6 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-purple-900/50 bg-[#0b0a1d]/80 shadow-sm backdrop-blur-xl transition-all duration-500 hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.12)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#050816]">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

        <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-center gap-2.5 px-4 pb-4 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/50 bg-[#0b0a1d]/90 px-3.5 py-2 text-[11px] font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.30)]"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <ExternalLink size={12} aria-hidden="true" />
              Live
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-purple-500/50 bg-[#0b0a1d]/90 px-3.5 py-2 text-[11px] font-bold text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.30)]"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            <Github size={12} aria-hidden="true" />
            Code
          </a>
        </div>

        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.1] to-transparent transition-transform duration-800 group-hover:translate-x-full" />
      </div>

      <div className="relative flex flex-1 flex-col p-5">
        <div className="pointer-events-none absolute inset-0 rounded-b-2xl bg-gradient-to-br from-blue-500/[0.035] via-purple-500/[0.04] to-pink-500/[0.035] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative">
          <div className="mb-2 flex items-start justify-between gap-3">
            <h3
              className="text-sm font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-purple-300 sm:text-base"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {project.title}
            </h3>

            <ArrowUp
              size={14}
              className="mt-0.5 shrink-0 rotate-45 text-gray-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-purple-500 dark:text-gray-600 dark:group-hover:text-purple-400"
              aria-hidden="true"
            />
          </div>

          <p
            className="mb-5 line-clamp-3 text-xs leading-[1.75] text-gray-400"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {project.description}
          </p>
        </div>

        <div className="relative mt-auto">
          <div className="mb-4 h-px w-full bg-purple-900/40" />

          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-purple-500/25 bg-purple-950/30 px-2.5 py-1 text-[10px] font-semibold text-purple-300"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {tech}
              </span>
            ))}

            {project.tech.length > 5 && (
              <span
                className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-[10px] font-semibold text-gray-400 dark:border-white/[0.07] dark:bg-white/[0.025] dark:text-gray-500"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                +{project.tech.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
);

ProjectCard.displayName = "ProjectCard";

// ─────────────────────────────────────────────────────────────
// Main Projects Component
// ─────────────────────────────────────────────────────────────

const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(
    null
  );

  const sectionRef = useRef<HTMLDivElement | null>(null);

  const featuredProjects = projects.filter((p) => p.featured);
  const regularProjects = projects.filter((p) => !p.featured);

  const visibleRegularProjects = showAll
    ? regularProjects
    : regularProjects.slice(0, 3);

  const activeProject = featuredProjects[activeIndex] ?? featuredProjects[0];

  const goTo = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const previousProject = () => {
    const nextIndex =
      (activeIndex - 1 + featuredProjects.length) % featuredProjects.length;
    setDirection(-1);
    setActiveIndex(nextIndex);
  };

  const nextProject = () => {
    const nextIndex = (activeIndex + 1) % featuredProjects.length;
    setDirection(1);
    setActiveIndex(nextIndex);
  };

  const handleShowAllToggle = () => {
    if (showAll) {
      sectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setShowAll((current) => !current);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative overflow-hidden py-24 transition-colors duration-500"
      style={{ background: "#050816" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute rounded-full"
          style={{
            width: 550,
            height: 550,
            top: -100,
            left: -100,
            background:
              "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 600,
            height: 600,
            top: "20%",
            right: -150,
            background:
              "radial-gradient(circle, rgba(139,92,246,0.09) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 520,
            height: 520,
            bottom: -220,
            left: "50%",
            transform: "translateX(-50%)",
            background:
              "radial-gradient(circle, rgba(236,72,153,0.055) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.018] dark:opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <motion.div
          variants={typingContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/20 px-4 py-1.5 shadow-[0_0_15px_rgba(168,85,247,0.15)] backdrop-blur-md"
          >
            <FolderGit2 className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
            <span
              className="text-xs font-semibold uppercase tracking-[2.5px] text-purple-200"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              Portfolio
            </span>
          </motion.div>

          <motion.h2
            variants={typingText}
            className="flex flex-wrap justify-center gap-x-3 text-4xl font-bold tracking-[-0.025em] sm:text-5xl"
            style={{ fontFamily: "'Sora', Montserrat, sans-serif" }}
          >
            <span className="text-gray-900 dark:text-white">Featured</span>
            <span className="bg-gradient-to-r from-[#c084fc] via-[#a855f7] to-[#9333ea] bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>

          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-blue-500/40" />
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 80 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: true }}
              className="h-[3px] rounded-full bg-gradient-to-r from-purple-500 via-purple-400 to-indigo-500"
            />
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#F472FF]/40" />
          </div>

<motion.p
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
  viewport={{ once: true }}
  className="mx-auto mt-6 max-w-2xl text-sm italic leading-[1.8] text-gray-500 md:text-[0.95rem] dark:text-gray-400"
  style={{ fontFamily: "'DM Sans', sans-serif" }}
>
  Architecting end to end systems with intelligent backends and precision driven user interfaces, designed for reliability, performance, and real world scale.
</motion.p>
        </motion.div>

        <div className="mb-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300/50 to-transparent dark:via-white/10" />
          <span
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[10px] font-bold uppercase tracking-[2.5px] text-gray-400"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            <Sparkles size={11} className="text-purple-400" fill="currentColor" aria-hidden="true" />
            Selected Work
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300/50 to-transparent dark:via-white/10" />
        </div>

        <div className="mb-5">
          <div className="relative">
            <AnimatePresence mode="wait" custom={direction}>
              {activeProject && (
                <SpotlightCard
                  key={activeProject.title}
                  project={activeProject}
                  direction={direction}
                  projectNumber={activeIndex + 1}
                  onOpenCaseStudy={(proj) => setSelectedCaseStudy(proj)}
                />
              )}
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <motion.button
              type="button"
              onClick={previousProject}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="View previous featured project"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/50 bg-[#0b0a1d]/80 text-purple-300 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </motion.button>

            <div className="scrollbar-none flex items-center gap-2 overflow-x-auto px-1 sm:gap-3">
              {featuredProjects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <motion.button
                    type="button"
                    key={project.title}
                    onClick={() => goTo(index)}
                    whileHover={{ scale: 1.025 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`View ${project.title}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`
                      group relative flex shrink-0 items-center gap-2
                      overflow-hidden rounded-xl border px-3 py-2.5
                      transition-all duration-300 sm:px-4
                      ${
                        isActive
                          ? "border-purple-500/50 bg-purple-600 text-white shadow-[0_0_25px_rgba(168,85,247,0.30)]"
                          : "border-purple-500/40 bg-[#0b0a1d]/80 text-gray-400 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
                      }
                    `}
                    style={{ fontFamily: "'Sora', sans-serif" }}
                  >
                    <span
                      className={`relative text-[9px] font-bold ${
                        isActive
                          ? "text-white/80"
                          : "text-purple-300 group-hover:text-white"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="relative hidden whitespace-nowrap text-[10px] font-semibold sm:block">
                      {project.badge}
                    </span>
                    <span className="relative block h-1.5 w-1.5 rounded-full bg-current sm:hidden" />
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              onClick={nextProject}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              aria-label="View next featured project"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-500/50 bg-[#0b0a1d]/80 text-purple-300 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-purple-400 hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        <div className="mb-6 mt-14 flex items-center gap-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300/50 to-transparent dark:via-white/10" />
          <div className="inline-flex items-center gap-2 whitespace-nowrap">
            <Layers3 size={11} className="text-gray-400" aria-hidden="true" />
            <span
              className="text-[10px] font-bold uppercase tracking-[2.5px] text-gray-400"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              More Projects
            </span>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300/50 to-transparent dark:via-white/10" />
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            {visibleRegularProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {regularProjects.length > 3 && (
          <div className="mt-14 flex justify-center">
            <motion.button
              type="button"
              onClick={handleShowAllToggle}
              whileHover={{ scale: 1.025 }}
              whileTap={{ scale: 0.975 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-purple-500/50 bg-purple-600 px-7 py-3.5 font-semibold text-white shadow-[0_0_30px_rgba(168,85,247,0.35)] backdrop-blur-sm transition-all duration-500 hover:bg-purple-500 hover:shadow-[0_10px_50px_rgba(168,85,247,0.5)]"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              <span className="absolute inset-0 rounded-full bg-purple-500 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {showAll ? (
                <>
                  <ArrowUp className="relative z-10 h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                  <span className="relative z-10 text-xs tracking-wide">Show Less</span>
                </>
              ) : (
                <>
                  <span className="relative z-10 text-xs tracking-wide">Explore All Projects</span>
                  <ArrowRight className="relative z-10 h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </>
              )}
            </motion.button>
          </div>
        )}
      </div>

      {/* Render Case Study Modal */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <CaseStudyModal
            project={selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
