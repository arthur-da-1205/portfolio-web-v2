import type { ImageMetadata } from "astro";
import archviz from "@assets/all_archviz.png";
import fika from "@assets/all_fika.png";
import itqan from "@assets/all_itqan.png";
import julo from "@assets/all_julo.png";
import opero from "@assets/all_opero.png";
import linimitra from "@assets/linimitra.png";
import liniseller from "@assets/liniseller1.png";
import linistore from "@assets/linistore.png";
import sobatTani from "@assets/sobat_tani.png";
import alkautsarLogo from "@assets/clients/alkautsar.png";
import azarineLogo from "@assets/clients/azarine.png";
import fikaLogo from "@assets/clients/fika.svg";
import hamparanLogo from "@assets/clients/hamparan.png";
import juloLogo from "@assets/clients/julo.png";
import sdmudabaLogo from "@assets/clients/sdmudaba.png";

export const contact = {
  email: "mailto:arthur.darwanto@gmail.com",
  whatsapp:
    "https://api.whatsapp.com/send/?phone=6281913581675&text=Hi%20Arthur,%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.",
  github: "https://github.com/arthur-da-1205",
  linkedin: "https://linkedin.com/in/arthur-darwanto",
  instagram: "https://www.instagram.com/arthurdarwanto",
  cv: "https://drive.google.com/file/d/1PUfJ86RgjYb0_knn8Be-ZBhduwZAfSS1/view?usp=sharing",
  form: "https://formspree.io/f/xqvzpzyd",
};

export const about = {
  intro:
    "I'm a Full-stack Developer with over 5 years of experience building end-to-end digital solutions. My journey spans across backend systems, modern web applications, and mobile development—delivering robust, scalable solutions that solve real-world problems.",
  strengths: [
    {
      name: "Backend Expertise",
      detail:
        "Specialized in Node.js, Express.js, and NestJS with strong database design skills using PostgreSQL and MySQL. I build scalable, maintainable backend systems that handle complex business logic efficiently.",
    },
    {
      name: "Frontend Excellence",
      detail:
        "Expert in React.js, Next.js, and modern web frameworks. I create intuitive, performant user interfaces with attention to responsive design and user experience best practices.",
    },
    {
      name: "TypeScript & Best Practices",
      detail:
        "Proficient in TypeScript ecosystem across the entire stack. I emphasize clean code, testing, and architectural patterns to ensure maintainability and long-term code quality.",
    },
  ],
  highlights: [
    { number: "5+", label: "Years of Experience" },
    { number: "15+", label: "Projects Completed" },
    { number: "8+", label: "Clients Served" },
  ],
};

export const skills = [
  { area: "Backend", names: ["NodeJS/Express/NestJS", "REST API/GraphQL"] },
  {
    area: "Frontend",
    names: [
      "JavaScript/TypeScript",
      "ReactJS/NextJS",
      "Tailwind CSS",
      "CSS/SASS/LESS",
    ],
  },
  { area: "Database", names: ["PostgreSQL", "MySQL"] },
];

export type Experience = {
  period: string;
  title: string;
  company: string;
  companyUrl?: string;
  description?: string;
  links?: { text: string; href: string }[];
};

export const experiences: Experience[] = [
  {
    period: "September 2026 ― Present",
    title: "Fullstack Developer",
    company: "SuperInk Pte Ltd, Singapore",
    description:
      "Handle internal applications and custom applications for clients, across frontend and backend. Also handle maintenance and bug fixing for the company's SaaS products, such as EventFirst and GrowEduc.",
    links: [
      { text: "EventFirst", href: "https://eventfirst.app" },
      { text: "GrowEduc", href: "https://groweduc.org" },
    ],
  },
  {
    period: "March 2025 ― May 2026",
    title: "Software Developer",
    company: "Abersoft Technologies",
    companyUrl: "https://abersoft.se/",
    description:
      "Collaborated with backend team to develop the Julo web application (https://julo.se). Built Dashboard App for Admin to manage all in Fika App and CS support. Handled both frontend and backend development. (abersoft.se / abersoft.id)",
  },
  {
    period: "August 2022 ― February 2025",
    title: "Frontend Developer",
    company: "PT Solusi Sinergi Digital Tbk (SURGE)",
    companyUrl: "https://www.surge.co.id/",
    description:
      "Build some digital product with React, NestJS and TypeScript. Work with team and mostly in Frontend.",
  },
  {
    period: "May 2021 ― Present",
    title: "Software Developer (Freelancer)",
    company: "Human Creative Solution (HaCS)",
    companyUrl: "https://www.humancreativesolution.id/",
    description:
      "Build web app, web portfolio, mobile app as the client requests. Help client to solve their problem with digital solutions.",
  },
  {
    period: "October 2019 ― May 2021",
    title: "IT Developer",
    company: "PT. Tokoh Indonesia Muda Eksekutif (TIME)",
    companyUrl: "https://thinkindonesia.co.id",
    description:
      "Contributed to build internal software and maintenance them. Help team to process and maintenance digital ads easily.",
  },
  {
    period: "June 2018 ― September 2019",
    title: "Expert (Contract)",
    company:
      "4th Commission of Representatives of the Republic of Indonesia (DPR-RI)",
    companyUrl: "https://www.dpr.go.id/",
    description:
      "Contribute to process and present data to make decision for some case in agricultural field.",
  },
  {
    period: "October 2016 ― July 2017",
    title: "Technical Consultant",
    company: "PT. Omega Teknologi Indonesia (Omega Software)",
    companyUrl: "http://dev.omegasoft.co.id/",
    description:
      "Training client how to use the apps. Maintenance it, and fixing some bug and problem for client.",
  },
];

export type Project = {
  name: string;
  description: string;
  image: ImageMetadata;
  tags: string[];
  links: { text: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Itqan",
    description:
      "My own product: an Islamic daily planner. Itqan helps you arrange your day around prayer times, with tasks, daily plans, and appointments in one app.",
    image: itqan,
    tags: ["Elixir", "Phoenix", "React", "Vite", "PWA"],
    links: [{ text: "Itqan", href: "https://itqanapp.cloud" }],
  },
  {
    name: "ArchViz AI",
    description:
      "AI-powered architecture visualization tool. Turn design ideas into polished architectural concepts. Describe an interior, facade, room mood, or spatial concept. ArchViz AI generates visual references you can review, refine, and save into a persistent project gallery.",
    image: archviz,
    tags: ["Next.js", "Typescript", "Tailwind CSS", "Shadcn UI", "REST API", "SQLite", "Pollinations.ai"],
    links: [],
  },
  {
    name: "Opero",
    description:
      "Retail Operation Platform",
    image: opero,
    tags: ["React", "Typescript", "Tailwind CSS", "Shadcn UI", "GraphQL", "Apollo", "NestJS", "Prisma", "React Query"],
    links: [],
  },
  {
    name: "Julo",
    description:
      "Easy booking of bicycle service. Find professional bike repair shops near you",
    image: julo,
    tags: ["Next.js", "Typescript", "Tailwind CSS", "Shadcn UI", "REST API", "NestJS", "Prisma", "React Query"],
    links: [{ text: "Julo", href: "https://julo.se" }],
  },
  {
    name: "Fika",
    description:
      "Fika is a Social Membership Club for people who’d rather meet in real life. We organise your first meeting — you just show up.",
    image: fika,
    tags: ["Next.js", "Typescript", "Tailwind CSS"],
    links: [{ text: "Fika Connects", href: "https://fikaconnects.com" }],
  },
  {
    name: "Lini Store",
    description:
      "E-commerce with social commerce concept (group buying). B2C Platform for display product from UMKM/SME.",
    image: linistore,
    tags: ["React", "Typescript", "Vite", "Ant Design", "Tailwind CSS", "GraphQL", "Less"],
    links: [{ text: "Lini Store", href: "https://linistore.id" }],
  },
  {
    name: "Lini Mitra",
    description:
      "Freelance Canvasser App is a versatile tool designed to streamline the canvassing process for freelance workers.",
    image: linimitra,
    tags: ["React", "Typescript", "Vite", "Chakra UI", "SCSS", "GraphQL", "PWA", "Capacitor by Ionic"],
    links: [{ text: "Lini Mitra Web", href: "https://mitra.linistore.id" }, { text: "Play Store", href: "https://play.google.com/store/apps/details?id=id.lini.mitra" }],
  },
  {
    name: "Lini Seller",
    description:
      "Seller Center for UMKM/SME to manage their product and order. The product will be displayed in Lini Store and Lini Mitra",
    image: liniseller,
    tags: ["Angular", "Typescript", "Ant Design", "SCSS", "GraphQL", "PWA", "Capacitor by Ionic"],
    links: [{ text: "Lini Seller", href: "https://seller.linistore.id" }, { text: "Play Store", href: "https://drive.google.com/file/d/1K0zdrp0ZRBmgHRAhDiao-tDJnyKEgJZw/view?usp=share_link" }],
  },
  {
    name: "Sobat Tani App",
    description:
      "An application that helps farmers to meet their garden needs. Farmers can also consult with agronomists to get the best harvest results.",
    image: sobatTani,
    tags: ["React", "Typescript", "Chakra UI", "SCSS", "Restful API", "PWA", "Capacitor by Ionic"],
    links: [],
  },
];

export const clients = [
  { name: "Julo", logo: juloLogo.src, class: "dark:brightness-0 dark:invert" },
  { name: "Fika Group", logo: fikaLogo.src, class: "brightness-0 dark:invert" },
  {
    name: "Al-Kautsar Islamic Boarding School",
    logo: alkautsarLogo.src,
    class: "dark:brightness-0 dark:invert",
  },
  {
    name: "Hamparan",
    logo: hamparanLogo.src,
    class: "scale-[2.4] lg:origin-left lg:-ml-6 dark:brightness-0 dark:invert",
  },
  { name: "SD Muhammadiyah 2 Socah Bangkalan", logo: sdmudabaLogo.src, class: "" },
  { name: "Azarine", logo: azarineLogo.src, class: "dark:invert" },
];
