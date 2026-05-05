import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import lunaloom from "../assets/lunaloom.png";

const projects = [
  {
    title: "LunaLoom",
    image: lunaloom,
    description:
      "A production-ready eCommerce platform for bed accessories with clean UI and optimized UX.",
    tech: ["Bootstrap", "Node.js", "Express", "MongoDB"],
    live: "https://lunaloomshop.shop/home",
    github: "https://github.com/swetha7025/LunaLoom--e-commerce.git",
  },
  {
    title: "My Portfolio",
    image: "/projects/portfolio.png",
    description:
      "A modern portfolio showcasing my skills using React and Tailwind.",
    tech: ["React", "Tailwind", "Node.js"],
    live: "#",
    github: "#",
  },
  {
    title: "KNR Filmcity",
    image: "/projects/movie.png",
    description:
      "Movie booking web app with intuitive UI.",
    tech: ["React", "Tailwind"],
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-20 px-6 
      bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#1d4ed8] 
      text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* Title */}
        <h2 className="text-4xl font-bold text-center mb-16 
        bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Projects
        </h2>

        {/* Timeline */}
        <div className="relative border-l-2 border-blue-500 space-y-12">

          {projects.map((project, index) => (
            <div key={index} className="relative pl-10">

              {/* Dot */}
              <div className="absolute -left-2 top-2 w-4 h-4 bg-blue-500 rounded-full"></div>

              {/* Card */}
              <div className="bg-gray-900/60 backdrop-blur-md border border-gray-700 
              rounded-xl p-6 hover:shadow-blue-500/20 transition">

                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-3">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 text-sm">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 hover:text-blue-400"
                  >
                    Live <FaExternalLinkAlt />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 hover:text-blue-400"
                  >
                    Code <FaGithub />
                  </a>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;