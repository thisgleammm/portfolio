import type { ArtName } from "@/components/project-art";

export interface Project {
  slug: string;
  title: string;
  /** Who or what it was built for. */
  context?: string;
  year: string;
  summary: string;
  tech: string[];
  github?: string;
  /** A real screenshot, or a drawing when none exists. */
  image?: { src: string; width: number; height: number };
  art?: ArtName;
}

/** Newest first. */
export const PROJECTS: Project[] = [
  {
    slug: "oil-cushion-unit",
    title: "Oil Cushion Unit Assy Detection",
    context: "PT. Kayaba Indonesia",
    year: "2026",
    summary: "Checks a 40-slot assembly tray through many steps and flags every slot with a missing or wrong part.",
    tech: ["Python", "YOLO11n", "ONNX Runtime", "OpenCV", "Tkinter"],
    art: "cushion-unit",
  },
  {
    slug: "oil-seal-detection",
    title: "Oil Seal Detection",
    context: "PT. Kayaba Indonesia",
    year: "2026",
    summary: "A camera checks that the oil seal is present and correctly positioned on the part.",
    tech: ["Python", "YOLOv11n", "ResNet18 ONNX", "Laravel", "Tailwind CSS", "MySQL"],
    art: "oil-seal",
  },
  {
    slug: "poketenashi",
    title: "POKETENASHI Safety Detection",
    context: "PT. Kayaba Indonesia",
    year: "2026",
    summary: "Detects PPE compliance and hazardous conditions in real time on the production floor.",
    tech: ["Python", "TensorFlow", "YOLO", "MySQL"],
    art: "poketenashi",
  },
  {
    slug: "leakage-tester",
    title: "Leakage Tester",
    context: "PT. Kayaba Indonesia",
    year: "2026",
    summary: "Finds leaks with a Raspberry Pi and computer vision, then reports them automatically.",
    tech: ["Python", "Raspberry Pi", "OpenCV", "MySQL"],
    art: "leakage",
  },
  {
    slug: "raffli-motor",
    title: "Raffli Motor",
    context: "Motorcycle workshop app",
    year: "2025",
    summary:
      "Inventory, sales, and service records in one mobile app, replacing manual bookkeeping. I led development end to end. Reconciliation dropped from 1 hour to under 1 minute.",
    tech: ["Flutter", "Dart", "Next.js", "Supabase", "PostgreSQL"],
    github: "https://github.com/thisgleammm/rafflimotor",
    image: { src: "/project-raffli.jpeg", width: 1920, height: 1080 },
  },
  {
    slug: "warehouse-system",
    title: "Warehouse System",
    context: "Reisen Gear",
    year: "2025",
    summary: "Inventory and warehouse management with fast stock processing and automated reports.",
    tech: ["PHP", "MariaDB", "Bootstrap"],
    art: "warehouse",
  },
  {
    slug: "digital-invoice-system",
    title: "Digital Invoice System",
    context: "Lombok NTB Pearls",
    year: "2025",
    summary: "Digital invoicing and payment tracking for a jewelry retailer in Lombok.",
    tech: ["PHP", "MariaDB", "Bootstrap"],
    art: "invoice",
  },
  {
    slug: "seacatering",
    title: "SEACATERING",
    context: "Meal delivery platform",
    year: "2025",
    summary: "Meal subscriptions with NextAuth accounts, an admin dashboard, and CSRF protection.",
    tech: ["Next.js", "NextAuth", "Prisma", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com/thisgleammm/seacatering",
    image: { src: "/project-sea.png", width: 992, height: 1280 },
  },
  {
    slug: "simpel",
    title: "SIMPEL",
    context: "STMI e-learning platform",
    year: "2024",
    summary: "STMI’s interactive management platform for e-learning: courses, tasks, and simpler administration.",
    tech: ["Laravel", "Tailwind CSS", "MySQL", "Alpine.js"],
    github: "https://github.com/thisgleammm/stmi-lms",
    image: { src: "/project-simpel.png", width: 2571, height: 2412 },
  },
  {
    slug: "beezleboy",
    title: "Beezleboy Discord Bot",
    year: "2022",
    summary: "Forwards Tweets to Discord channels automatically.",
    tech: ["JavaScript", "Node.js", "Discord.js", "Twitter API"],
    github: "https://github.com/thisgleam/BeezleboyBot",
    art: "beezleboy",
  },
  {
    slug: "discord-music-bot",
    title: "Discord Music Bot",
    year: "2021",
    summary: "Plays music from YouTube, Spotify, and SoundCloud in Discord voice channels.",
    tech: ["JavaScript", "Node.js", "Discord.js"],
    github: "https://github.com/thisgleam/thisgleam-botmusic",
    image: { src: "/project-musicbot.png", width: 641, height: 479 },
  },
];
