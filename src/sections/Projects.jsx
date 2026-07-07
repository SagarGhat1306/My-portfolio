import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "Forever - E Commerce Web Application",
    description:
    " A sleek, high-performance shopping platform featuring curated fashion collections, seamless multi-currency checkout, and personalized style recommendations for the modern trendsetter.",
    image: "/projects/project1.png",
    tags: ["React.js", "MongoDB", "Redis", "Tailwind", "AWS" , "Express" , "CI/CD"],
    link: "https://vrihaacreation-frontend.vercel.app/",
    github: "https://github.com/SagarGhat1306/vrihaacreation_final",
  },
  {
    title: "Grocery - AI-Powered E - Commerce Web App",
    description:
      "An intelligent grocery ecosystem featuring automated restocking, real-time price tracking, and AI-driven meal planning for a frictionless, data-powered shopping experience.",
    image: "/projects/project2.png",
    tags: ["React.js", "MongoDB", "Redis", "Tailwind", "AWS","Docker","Express","CI/CD"],
    link: "https://grocery-frontend-beta-seven.vercel.app/",
    github: "https://github.com/SagarGhat1306/Ai-Powerd-Grocery-Web-Application",
  },
  {
    title: "AI PDF CHAT",
    description:"AI-powered document analysis platform that enables users to upload PDFs and other documents, chat with them using Retrieval-Augmented Generation (RAG), and receive accurate, context-aware answers. Features include document summarization, semantic search, key information extraction, and AI-generated reports.",
    image: "/projects/project6.png",
    tags: ["React", "Tailwind" , "MongoDB" , "RAG" , "Node.js" ],
    link: "https://github.com/SagarGhat1306/AI-PDF-CHAT",
    github: "https://github.com/SagarGhat1306/AI-PDF-CHAT",
  },
  {
    title: "Porfolio",
    description:
      "A visually immersive developer portfolio featuring fluid scroll animations, interactive 3D components, and seamless page transitions powered by Framer Motion for a high-impact user experience.",
    image: "/projects/project3.png",
    tags: ["React", "Tailwind"],
    link: "https://vinayak-portfolio-navy.vercel.app/",
    github: "https://github.com/SagarGhat1306/Vinayak_portfolio",
  },

  {
    title: "Finance Dashboard",
    description:
      "A high-performance financial dashboard featuring real-time asset tracking, interactive spending heatmaps, and automated budget forecasting with a sleek, motion-enhanced interface.",
    image: "/projects/project4.png",
    tags: ["React.js", "Tailwind", "MongoDB", "Redis"],
    link: "https://finance-dahshboard.vercel.app/",
    github: "https://github.com/SagarGhat1306/FinanceDahshboard",
  },
  {
    title: "Peppermint Website",
    description:
      "A scalable, end-to-end web solution featuring dynamic content management, secure JWT authentication, and optimized PostgreSQL data handling delivered through a responsive, high-performance React interface.",
    image: "/projects/project5.png",
    tags: ["React.js", "Express.js", "MongoDB", "Redis", "AWS"],
    link: "https://peppermint.co.in/",
    github: "#",
  },
  {
    title: "Intimasia Website",
    description:
      "A scalable, end-to-end web solution featuring dynamic content management, secure JWT authentication, and optimized MongoDB data handling delivered through a responsive, high-performance React interface.",
    image: "/projects/project7.png",
    tags: ["React.js", "Express.js", "MongoDB", "Redis", "AWS"],
    link: "https://www.intimasia.in/home",
    github: "#",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}  target="_blank"
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
