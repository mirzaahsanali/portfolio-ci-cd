import { Palette, Code, Smartphone, Camera, LucideIcon } from "lucide-react";
import avatar from "@/assets/avatar.jpg";
import blog1 from "@/assets/blogs/blog1.png";
import blog2 from "@/assets/blogs/blog2.png";
import blog3 from "@/assets/blogs/blog3.png";

const portfolioImageImports = import.meta.glob(
  "../assets/Portfolio Images/**/*.{png,jpg,jpeg,webp}",
  { eager: true },
) as Record<string, { default: string }>;

const placeholderImage = (title: string, width = 1200, height = 800) =>
  `https://placehold.co/${width}x${height}/111827/ffffff?text=${encodeURIComponent(
    title,
  )}`;

type AssetEntry = {
  path: string;
  url: string;
};

const imageEntries: AssetEntry[] = Object.entries(portfolioImageImports).map(
  ([path, module]) => ({
    path,
    url: module.default,
  }),
);

const imagesByFolder = imageEntries.reduce<Record<string, AssetEntry[]>>(
  (acc, entry) => {
    const relativePath = entry.path.replace(/^.*Portfolio Images[\\/]/, "");
    const segments = relativePath.split("/");
    const categoryFolder = segments[0];
    const projectFolder = segments[1];

    if (!categoryFolder || !projectFolder) return acc;
    const key = `${categoryFolder}/${projectFolder}`;
    acc[key] = acc[key] ?? [];
    acc[key].push(entry);
    return acc;
  },
  {},
);

const sortImageEntries = (entries: AssetEntry[]) =>
  [...entries].sort((a, b) => {
    const aName = a.path.split("/").pop() ?? "";
    const bName = b.path.split("/").pop() ?? "";
    const aIndex = parseInt(aName.replace(/\D/g, ""), 10) || 0;
    const bIndex = parseInt(bName.replace(/\D/g, ""), 10) || 0;
    return aIndex - bIndex;
  });

export type ProjectCategory =
  | "Web & App Development"
  | "Logo & Brand Identity"
  | "UI/UX Designs"
  | "Social Media Designs"
  | "Web Development"
  | "App Development";

const categoryFolderMap: Record<ProjectCategory, string> = {
  "Web & App Development": "Web & App Development",
  "Logo & Brand Identity": "Logo & Brand Identity",
  "UI/UX Designs": "UiUx Design",
  "Social Media Designs": "Social Media Designs",
  "Web Development": "Web & App Development",
  "App Development": "Web & App Development",
};

export interface Project {
  img: string;
  title: string;
  category: ProjectCategory;
  shortDesc: string;
  detailedDesc: string;
  techStack: string[];
  liveDemo: string | null;
  githubRepo: string | null;
  gallery: string[];
}

const getProjectGallery = (title: string, category: ProjectCategory) => {
  const folderPath = `${categoryFolderMap[category]}/${title}`;
  const entries = imagesByFolder[folderPath] ?? [];

  if (entries.length) {
    return sortImageEntries(entries).map((entry) => entry.url);
  }

  const fallbackEntries = imageEntries.filter((entry) =>
    entry.path.toLowerCase().includes(`/${title.toLowerCase()}`),
  );

  if (fallbackEntries.length) {
    return sortImageEntries(fallbackEntries).map((entry) => entry.url);
  }

  return [placeholderImage(`${folderPath}`)];
};

// ==================== PROFILE ====================
export const profile = {
  name: "Muhammad Ahsan Ali",
  title: "Full Stack MERN Developer \n & Graphic Designer",
  avatar: avatar,
  bio: [
    "I’m a MERN Developer & Graphic Designer who enjoys turning ideas into clean, functional, and visually engaging digital experiences. I focus on creating user-friendly interfaces backed by solid, scalable code, blending aesthetics with performance.",
    "From concept to deployment, I pay attention to the details that make products feel intuitive and impactful. I’m always exploring new tools and technologies to refine my craft and build solutions that not only look good but work seamlessly.",
    "Portfolio release two deployed through GitHub Actions.",
  ],
};

// ==================== CONTACTS ====================
export const contacts = {
  email: "mirzaahsan2372003@gmail.com",
  phone: "+92-303-7094963",
  birthday: "July 23, 2003",
  location: "Lahore, Pakistan",
};

// ==================== SOCIAL LINKS ====================
export interface SocialLink {
  href: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    href: "https://instagram.com/pixelfusionbypeter",
    label: "Instagram",
  },
  {
    href: "https://linkedin.com/in/mirzaahsanali",
    label: "LinkedIn",
  },
  {
    href: "https://github.com/mirzaahsanali",
    label: "Github",
  },
  {
    href: "https://fiverr.com/users/the_mirza_ahsan",
    label: "Fiverr",
  },
  {
    href: "https://dribbble.com/pixelfusionbypeter",
    label: "Dribbble",
  },
];

// ==================== SERVICES (About Page) ====================
export interface Service {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const services: Service[] = [
  { icon: Code, title: "Web and App Development", desc: "I build high-quality, scalable websites and mobile applications with a strong focus on performance, usability, and clean architecture." },
  { icon: Palette, title: "Graphic Design", desc: "I create visually compelling, high-quality designs that communicate ideas effectively and elevate brand identity." },
];

// ==================== TESTIMONIALS ====================
export interface Testimonial {
  name: string;
  country: string;
  text: string;
  avatar: string | null;
}

export const testimonials: Testimonial[] = [
  {
    name: "Goska",
    country: "🇵🇱",
    text: "Ahsan is an exceptional thumbnail designer with an incredible eye for emotion and storytelling. His thumbnails are bold, expressive, and instantly eye-catching. Every design stands out and perfectly grabs attention. Outstanding quality and creativity all around!",
    avatar: null,
  },
  {
    name: "Cindy",
    country: "🇳🇱",
    text: "Incredible dedication, attention to detail, and storytelling skills. He delivered exactly what I envisioned and went above and beyond to ensure satisfaction. Highly recommended!",
    avatar: null,
  },
  {
    name: "Lobito",
    country: "🇨🇭",
    text: "Great work and delivered exceptional quality with early delivery. Professional, reliable, and easy to work with. Would definitely recommend.",
    avatar: null,
  },
  {
    name: "Zee Organics",
    country: "🇵🇰",
    text: "Amazing experience working together. The designs were creative, high-quality, and aligned perfectly with our brand vision. Communication was smooth throughout.",
    avatar: null,
  },
  {
    name: "Joseph",
    country: "🇬🇷",
    text: "The project was completed within just two days. Very polite, clear in communication, and dedicated to delivering a perfect result. I’ll definitely collaborate again!",
    avatar: null,
  },
  {
    name: "Harris",
    country: "🇩🇪",
    text: "Everything was perfect. He understood the assignment immediately and delivered super fast. Excellent work!",
    avatar: null,
  },
  {
    name: "Colerodrigue",
    country: "🇺🇸",
    text: "Great work with exceptional quality and fast delivery. Very professional and exceeded expectations.",
    avatar: null,
  },
  {
    name: "Shawan Roy",
    country: "🇮🇳",
    text: "Great working with him. Quick delivery, strong creativity, and clearly knows what he's doing. Highly recommended!",
    avatar: null,
  },
  {
    name: "Zack Ariya",
    country: "🇬🇧",
    text: "Very helpful, explained everything clearly, and got the job done efficiently. Smooth experience overall.",
    avatar: null,
  },
];

// ==================== EDUCATION ====================
export interface TimelineEntry {
  title: string;
  period: string;
  desc?: string;
  place?: string;
}

export const education: TimelineEntry[] = [
  { title: "BSCS - Bachelor of Science in Computer Science", place: "Riphah International University, Lahore", period: "2023-Present"},
  { title: "Intermediate in Computer Science", place: "Punjab group of Colleges, Pakpattan ", period: "2020-2022" },
  { title: "Matriculation", place: "Al Fareed School System, Pakpattan", period: "2018-2020"},
];

// ==================== EXPERIENCE ====================
export const experience: TimelineEntry[] = [
  { title: "Information Technology Manager", place: "RedFox Dispatch LLC", period: "2026 — Present", desc: "Managed IT infrastructure, networking, and digital systems while designing and developing the company website, integrating APIs, maintaining hosting and deployments, creating UI/UX and branding assets, and implementing automation-focused technical solutions to improve business operations and digital presence." },
  { title: "Freelance Web Designer & Developer", place: "Upwork & Fiverr", period: "2022 — Present", desc: "Web designer and developer working with local or linkedin clients, creating modern, responsive websites with clean UI/UX and strong performance." },
  { title: "Freelance Graphic Designer", place: "Upwork & Fiverr", period: "2017 — Present", desc: "Creative graphic designer on Fiverr delivering high-quality, custom visuals with a strong focus on unique style and client satisfaction." },
];

// ==================== SKILLS ====================
export interface Skill {
  name: string;
  value: number;
}

export const skills: Skill[] = [
  { name: "Website Design & Development", value: 90 },
  { name: "UI/UX & Product Design", value: 80 },
  { name: "Brand Identity & Visual Systems", value: 95 },
  { name: "Digital & Social Media Design", value: 85 },
  { name: "Creative Direction & Art Direction", value: 75 },
];

// ==================== TECH STACK ====================
export interface TechItem {
  name: string;
  icon: string;
}

export const techStack: TechItem[] = [
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
  { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" },
  { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "CPP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
  { name: "Redux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg" },
  { name: "Capacitor", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/capacitor/capacitor-original.svg" },
  { name: "Electron", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/electron/electron-original.svg" },
  { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
  { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "Supabase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg" },
  { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
];

// ==================== TOOLS ====================
export const tools: TechItem[] = [
  { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Android Studio", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg" },
  { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "Photoshop", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-original.svg" },
  { name: "Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-original.svg" },
  { name: "Slack", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/slack/slack-original.svg" },
  { name: "Notion", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg" },
  { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg" },
  { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
  { name: "npm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg" },
];

// ==================== PROJECTS ====================
export const projects: Project[] = [
  {
    img: `${import.meta.env.BASE_URL}demo-project.svg`,
    title: "Demo Project (CI/CD Lab)",
    category: "Web Development",
    shortDesc: "A demo card added through a feature pull request for the CI/CD lab.",
    detailedDesc: "This is not a real client project. It was added on the feature/add-project branch to show that a merged pull request is deployed automatically by GitHub Actions.",
    techStack: ["GitHub Actions", "GitHub Pages", "Vite"],
    liveDemo: "https://mirzaahsanali.github.io/portfolio-ci-cd/",
    githubRepo: "https://github.com/mirzaahsanali/portfolio-ci-cd",
    gallery: [`${import.meta.env.BASE_URL}demo-project.svg`],
  },
  {
    img: getProjectGallery("Zee Organics", "Social Media Designs")[0],
    title: "Zee Organics",
    category: "Social Media Designs",
    shortDesc: "A social media campaign concept for Zee Organics, designed to engage and educate.",
    detailedDesc: "Zee Organics social visuals blend elegant product imagery with messaging that highlights sustainability and premium skincare benefits.",
    techStack: ["Figma", "Photoshop", "Social Media Design"],
    liveDemo: "https://www.instagram.com/buyzeeorganics/",
    githubRepo: null,
    gallery: getProjectGallery("Zee Organics", "Social Media Designs"),
  },
  {
    img: getProjectGallery("Influverse", "Logo & Brand Identity")[0],
    title: "Influverse",
    category: "Logo & Brand Identity",
    shortDesc: "A connected brand identity and social media visual system for an influencer platform.",
    detailedDesc: "Influverse features a clean, versatile logo and a bold social media style guide that works across channels. The project balances brand recognition with strong digital presentation.",
    techStack: ["Figma", "Brand Strategy", "Social Media Design"],
    liveDemo: "https://www.influverse.de",
    githubRepo: null,
    gallery: getProjectGallery("Influverse", "Logo & Brand Identity"),
  },
  {
    img: getProjectGallery("DSLeads", "Logo & Brand Identity")[0],
    title: "DSLeads",
    category: "Logo & Brand Identity",
    shortDesc: "A lead-generation brand identity crafted for a modern B2B audience.",
    detailedDesc: "DSLeads is a bold identity project that delivers a professional tone through strong typography and refined mark design. The visuals are optimized for digital marketing and agency communications.",
    techStack: ["Figma", "Brand Design", "Illustrator"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("DSLeads", "Logo & Brand Identity"),
  },
  {
    img: getProjectGallery("PixelFusion", "Social Media Designs")[0],
    title: "PixelFusion",
    category: "Social Media Designs",
    shortDesc: "A social post collection with strong branding and creative layouts.",
    detailedDesc: "PixelFusion is a set of social media designs that balance bold graphics with clear messaging. The collection is made to stand out across feeds and support brand storytelling.",
    techStack: ["Figma", "Illustrator", "Social Media Design"],
    liveDemo: "https://www.instagram.com/pixelfusionbypeter/",
    githubRepo: null,
    gallery: getProjectGallery("PixelFusion", "Social Media Designs"),
  },
  {
    img: getProjectGallery("PostIt", "Web & App Development")[0],
    title: "PostIt",
    category: "Web Development",
    shortDesc: "A social media experience for sharing posts, exploring feeds, and staying connected.",
    detailedDesc: "PostIt is a social content platform that emphasizes simple sharing, engaging feeds, and intuitive interaction patterns. The app is designed to feel familiar yet polished, with responsive layouts and clean visuals.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Express.js", "Node.js", "MongoDB"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("PostIt", "Web & App Development"),
  },
  {
    img: getProjectGallery("HeatSink", "Web & App Development")[0],
    title: "Heat Sink",
    category: "Web Development",
    shortDesc: "A bold restaurant brand website designed to capture high energy and appetite appeal.",
    detailedDesc: "Heat Sink is a fast food concept website that uses bold visuals and strong typography to reflect a dynamic dining experience. The design balances vibrant styling with a user-friendly layout for menu browsing and brand storytelling.",
    techStack: ["Figma", "React", "Styled Components", "Firebase"],
    liveDemo: "https://heatsink-fastfood.vercel.app",
    githubRepo: null,
    gallery: getProjectGallery("HeatSink", "Web & App Development"),
  },
  {
    img: getProjectGallery("Sharkrex", "UI/UX Designs")[0],
    title: "Sharkrex",
    category: "UI/UX Designs",
    shortDesc: "A sharp branding and UI concept for a startup or fintech product.",
    detailedDesc: "Sharkrex combines dramatic visuals with streamlined interface design to create an energetic digital experience. The project is built to feel modern and bold.",
    techStack: ["Figma", "Branding", "UI Design"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("Sharkrex", "UI/UX Designs"),
  },
  {
    img: getProjectGallery("Influverse", "Social Media Designs")[0],
    title: "Influverse",
    category: "Social Media Designs",
    shortDesc: "A social media campaign identity for Influverse, built to boost visibility.",
    detailedDesc: "Influverse social assets focus on influencer community branding with consistent typography, color, and format for digital campaigns.",
    techStack: ["Figma", "Illustrator", "Social Media Design"],
    liveDemo: "https://www.instagram.com/influverse_official/",
    githubRepo: null,
    gallery: getProjectGallery("Influverse", "Social Media Designs"),
  },
  {
    img: getProjectGallery("Kinetic Lahore", "Web & App Development")[0],
    title: "Kinetic Lahore",
    category: "Web Development",
    shortDesc: "A high-impact gym website designed to motivate members and convert visitors.",
    detailedDesc: "Kinetic Lahore is built to highlight fitness services, trainers, and membership benefits with energetic branding and conversion-focused design. The layout keeps key information easy to find while promoting sign-ups.",
    techStack: ["React", "TypeScript", "Redux", "Firebase"],
    liveDemo: "https://kinetic-lahore.vercel.app",
    githubRepo: null,
    gallery: getProjectGallery("Kinetic Lahore", "Web & App Development"),
  },
  {
    img: getProjectGallery("UniRide", "UI/UX Designs")[0],
    title: "UniRide",
    category: "UI/UX Designs",
    shortDesc: "A transportation booking UI crafted for students and daily commuters.",
    detailedDesc: "UniRide presents a smooth booking flow and easy route discovery for campus and city travel. The design emphasizes simple navigation and clear ride options.",
    techStack: ["Figma", "UX Design", "Responsive Design"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("UniRide", "UI/UX Designs"),
  },
  {
    img: getProjectGallery("Cloud Notes", "Web & App Development")[0],
    title: "Cloud Notes",
    category: "Web Development",
    shortDesc: "A modern cloud-based note-taking app built for seamless access, organization, and productivity.",
    detailedDesc: "Cloud Notes is a sleek note-taking application focused on simplicity, speed, and secure cloud sync. It enables users to create, edit, and organize notes effortlessly across devices while maintaining a clean and distraction-free interface.",
    techStack: ["React", "JavaScript", "Tailwind CSS", "Express.js", "Node.js", "MongoDB"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("Cloud Notes", "Web & App Development"),
  },
  {
    img: getProjectGallery("HostellMe", "Web & App Development")[0],
    title: "HostellMe",
    category: "Web & App Development",
    shortDesc: "A student accommodation discovery platform with polished branding and usability.",
    detailedDesc: "HostellMe makes student housing search intuitive through clean listings, easy filtering, and responsive interactions. The product is designed to support both web and branding use cases across the same identity.",
    techStack: ["React", "TypeScript", "CSS Modules", "Figma"],
    liveDemo: "https://hostellme.com",
    githubRepo: null,
    gallery: getProjectGallery("HostellMe", "Web & App Development"),
  },
  {
    img: getProjectGallery("HostellMe", "Social Media Designs")[0],
    title: "HostellMe",
    category: "Social Media Designs",
    shortDesc: "A social media design system for HostellMe, focused on brand consistency and engagement.",
    detailedDesc: "HostellMe's social media visuals are designed to support recruitment and accommodation marketing with cohesive brand styling across posts and stories.",
    techStack: ["Figma", "Illustrator", "Social Media Design"],
    liveDemo: "https://www.instagram.com/hostellme/",
    githubRepo: null,
    gallery: getProjectGallery("HostellMe", "Social Media Designs"),
  },
  {
    img: getProjectGallery("LuminaDerma", "Web & App Development")[0],
    title: "Lumina Derma",
    category: "Web Development",
    shortDesc: "A premium skincare website built to promote trust, treatments, and appointments.",
    detailedDesc: "Lumina Derma is crafted to reflect clinical elegance and modern wellness branding. The responsive design showcases treatments, services, and patient-focused messaging in a polished layout.",
    techStack: ["React", "Tailwind CSS", "Node.js", "Framer Motion"],
    liveDemo: "https://luminaderma.vercel.app",
    githubRepo: null,
    gallery: getProjectGallery("LuminaDerma", "Web & App Development"),
  },
  {
    img: getProjectGallery("Zee Organics", "Web & App Development")[0],
    title: "Zee Organics",
    category: "Web Development",
    shortDesc: "A luxury organic skincare brand experience spanning web, identity, and social visuals.",
    detailedDesc: "Zee Organics blends premium branding with a clean, elegant e-commerce presentation. The project supports a cohesive visual system across digital touchpoints.",
    techStack: ["Figma", "React", "Tailwind CSS", "Brand Strategy"],
    liveDemo: "https://buyzeeorganics.vercel.app/",
    githubRepo: null,
    gallery: getProjectGallery("Zee Organics", "Web & App Development"),
  },
  {
    img: getProjectGallery("Pizza Daily", "UI/UX Designs")[0],
    title: "Pizza App",
    category: "UI/UX Designs",
    shortDesc: "A food-ordering UX concept built for fast ordering and strong product presentation.",
    detailedDesc: "Pizza App focuses on visual hierarchy, quick actions, and mouthwatering restaurant imagery. The interface is tailored for fast browsing and smooth checkout flow.",
    techStack: ["Figma", "UX Design", "Interaction Design"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("Pizza Daily", "UI/UX Designs"),
  },
  {
    img: getProjectGallery("Zee Organics", "Logo & Brand Identity")[0],
    title: "Zee Organics",
    category: "Logo & Brand Identity",
    shortDesc: "A brand identity package for Zee Organics with a clean, natural visual system.",
    detailedDesc: "Zee Organics' brand identity work centers on natural luxury, with packaging, logo, and brand assets tailored to premium organic skincare.",
    techStack: ["Figma", "Illustrator", "Brand Design"],
    liveDemo: "https://www.instagram.com/buyzeeorganics/",
    githubRepo: null,
    gallery: getProjectGallery("Zee Organics", "Logo & Brand Identity"),
  },
  {
    img: getProjectGallery("BiteDash", "UI/UX Designs")[0],
    title: "BiteDash",
    category: "UI/UX Designs",
    shortDesc: "A food delivery interface focused on fast discovery and order flow.",
    detailedDesc: "BiteDash features a modern restaurant browsing experience with clear menus and rapid checkout interactions. The UI is optimized for mobile convenience and visual appeal.",
    techStack: ["Figma", "UX Design", "Mobile Interfaces"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("BiteDash", "UI/UX Designs"),
  },
  {
    img: getProjectGallery("Codera", "Logo & Brand Identity")[0],
    title: "Codera",
    category: "Logo & Brand Identity",
    shortDesc: "A tech identity system designed to feel modern, professional, and memorable.",
    detailedDesc: "Codera is a branding project that emphasizes clarity, strong typography, and symbolic mark design. The visual system is built for both digital and print applications.",
    techStack: ["Figma", "Illustrator", "Brand Design"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("Codera", "Logo & Brand Identity"),
  },
  {
    img: getProjectGallery("Zeesh", "Web & App Development")[0],
    title: "Zeesh",
    category: "Web Development",
    shortDesc: "A fashion e-commerce concept for a modern Pakistani clothing brand.",
    detailedDesc: "Zeesh uses bold imagery, clean product layouts, and cultural styling to create a premium shopping experience. The design highlights collection storytelling and effortless navigation.",
    techStack: ["React", "CSS", "E-commerce Design"],
    liveDemo: "https://buyzeesh.vercel.app",
    githubRepo: null,
    gallery: getProjectGallery("Zeesh", "Web & App Development"),
  },
  {
    img: getProjectGallery("CoffeeGo", "UI/UX Designs")[0],
    title: "CoffeeGo",
    category: "UI/UX Designs",
    shortDesc: "A coffee ordering interface with clean card layouts and easy workflow.",
    detailedDesc: "CoffeeGo delivers a crisp mobile-first experience for browsing coffee menus, customizing drinks, and placing orders. The design is focused on comfort and quick decision-making.",
    techStack: ["Figma", "UX Design", "Mobile Design"],
    liveDemo: null,
    githubRepo: null,
    gallery: getProjectGallery("CoffeeGo", "UI/UX Designs"),
  },
  {
    img: getProjectGallery("Canva Clone", "Web Development")[0],
    title: "Canva Clone",
    category: "Web Development",
    shortDesc: "A simplified web-based design tool inspired by Canva, built for creating graphics and layouts.",
    detailedDesc: "Canva Clone is a web application that mimics the core features of Canva, allowing users to create custom graphics and layouts with ease.",
    techStack: ["React", "Next.js", "JavaScript", "CSS", "HTML"],
    liveDemo: "https://xanva.vercel.app",
    githubRepo: "https://github.com/mirzaahsanali/XANVA---Canva-clone",
    gallery: getProjectGallery("Canva Clone", "Web Development"),
  },
  {
    img: getProjectGallery("SpinDecide", "Web & App Development")[0],
    title: "SpinDecide",
    category: "Web & App Development",
    shortDesc: "A fast decision-making tool with a simple, playful interface.",
    detailedDesc: "SpinDecide helps users choose between options quickly with an intuitive randomization experience. The app is built for clarity and instant interaction.",
    techStack: ["React", "JavaScript", "CSS", "UX Design"],
    liveDemo: "https://spindecide.vercel.app",
    githubRepo: null,
    gallery: getProjectGallery("SpinDecide", "Web & App Development"),
  },
];

export const portfolioFilters = [
  "All",
  "Web & App Development",
  "Logo & Brand Identity",
  "UI/UX Designs",
  "Social Media Designs",
];

// ==================== BLOG POSTS ====================
export interface BlogPost {
  img: string;
  title: string;
  desc: string;
  date: string;
  category: string;
  link: string;
}

export const blogPosts: BlogPost[] = [
  {
    img: blog1, title: "More Than Aesthetic: My Approach to Problem-Solving Through Design", desc: "A graphic designer focused on solving real business problems through strategic branding, visual identity, and purposeful design systems.", date: "May 1, 2026", category: "Design",
    link: "https://medium.com/@mirzaahsan2372003/more-than-aesthetic-my-approach-to-problem-solving-through-design-ae433f09d902",
  },
  {
    img: blog2, title: "Why Most Brands Fail Visually and How Good Design Fixes It", desc: "Exploring the common visual pitfalls in branding and how strategic design can make a difference.", date: "May 22, 2026", category: "Design",
    link: "https://medium.com/@mirzaahsan2372003/why-most-brands-fail-visually-and-how-good-design-fixes-it-c69298f94785",
  },
  {
    img: blog3, title: "Why Most Web Applications Feel Slow (And How Developers Can Fix It)", desc: "Exploring the common performance issues in web development and how strategic optimization can improve user experience.", date: "May 22, 2026", category: "Development",
    link: "https://medium.com/@mirzaahsan2372003/why-most-web-applications-feel-slow-and-how-developers-can-fix-it-f147e612ea9e",
  },
];

// ==================== RESUME ====================
export const resumeDownloadUrl = `${import.meta.env.BASE_URL}resume.pdf`;

// ==================== NAVIGATION ====================
// Each id matches a <section id="..."> in src/pages/Index.tsx
export const navSections = [
  { id: "about", label: "About" },
  { id: "resume", label: "Resume" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];
