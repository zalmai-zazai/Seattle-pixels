import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SwipeCarousel from "@/components/ui/SwipeCarousel";

const projectsData = [
  {
    title: "Pro Plumbing",
    description:
      "We developed a professional website for a plumbing business using (React, Tailwind CSS, and Framer Motion). The platform allows customers to easily request plumbing services, view available solutions, and contact certified plumbers — delivering a reliable and user-friendly experience that reflects the company’s commitment to quality and fast service.",
    img: "plumbing.png",
    link: "https://pro-plumbing.netlify.app/",
    technologies: ["React", "Tailwind Css", "Motion"],
    category: "Professional Website",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Cutting Edge",
    description:
      "We developed a modern website for a barber shop using ( React, Tailwind Css and motion). The platform allows customers to easily book appointments, explore available styles and services, and connect with professional barbers — delivering a smooth and stylish online experience that reflects the shop’s premium quality.",
    img: "barbershop.png",
    link: "https://cutting-edgee.netlify.app/",
    technologies: ["React", "Node.js", "Tailwind Css", "Motion"],
    category: "Sleek Style Website",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Food Delivery App",
    description:
      "We built a Food Delivery App for a restaurant using the MERN stack (MongoDB, Express, React, and Node.js). The app provides a seamless experience for customers to browse the menu, place orders, and track deliveries, enhancing the restaurant's overall service efficiency.",
    img: "delivery.png",
    link: "https://food-del-smoky-beta.vercel.app/",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    category: "Web Application",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Sudsy Car Wash",
    description:
      "We designed and developed a sleek, modern website for Sudsy Car Wash, focusing on user-friendly navigation and seamless booking functionality. The design reflects the quality of their services and is fully responsive, ensuring customers can easily access it from any device.",
    img: "sudsy.png",
    link: "https://sudsaycarwash.netlify.app/",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive"],
    category: "Business Website",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Blog Website",
    description:
      "We developed a feature-rich blog website with a robust backend connected to MongoDB. The website offers user authentication via GitHub and an integrated user management system through Firebase Auth, allowing users to securely sign in and interact with the platform.",
    img: "Blog.png",
    link: "https://next14-starter-one-kappa.vercel.app/",
    technologies: ["Next.js", "Firebase", "MongoDB", "Auth"],
    category: "Full Stack",
    gradient: "from-orange-500 to-amber-500",
  },
  {
    title: "My Food Restaurant",
    description:
      "We crafted a clean, visually appealing website for My Food Restaurant, designed to showcase their menu and services. The site offers smooth navigation, allowing customers to explore dishes and place orders effortlessly across all devices.",
    img: "resturant.png",
    link: "https://myfoodresturant.netlify.app/",
    technologies: ["React", "CSS3", "Responsive", "UI/UX"],
    category: "Restaurant Website",
    gradient: "from-green-500 to-emerald-500",
  },
];

function ProjectCard({ project }) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl active:scale-[0.98]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-base-200">
        <img
          src={`/${project.img}`}
          alt={`${project.title} website`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-80" />
        <span className="absolute left-3 top-3 rounded-full bg-base-100/90 px-3 py-1 text-xs font-semibold text-base-content backdrop-blur">
          {project.category}
        </span>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-content shadow-lg transition-transform duration-300 group-hover:scale-105">
          View live
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
          </svg>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold text-base-content transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-base-content/70">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {project.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-base-200 px-2.5 py-1 text-xs font-medium text-base-content/70">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

function Projects() {
  return (
    <section id="work" className="scroll-mt-20 bg-base-100 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow">Our work</span>
          <h2 className="section-title">Real websites for real businesses</h2>
          <p className="mt-4 text-lg text-base-content/70">
            <span className="lg:hidden">Swipe to explore. </span>Tap any project to open the live site.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-10">
          <SwipeCarousel label="Portfolio projects">
            {projectsData.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </SwipeCarousel>
        </Reveal>

        <Reveal className="mt-10 text-center">
          <Link href="/contact-us" className="btn btn-primary btn-lg rounded-2xl px-8 shadow-lg shadow-primary/30 shine active:scale-95">
            I want a site like this
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export default Projects;
