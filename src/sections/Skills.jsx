import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";

import { SiMongodb, SiTypescript, SiPostgresql } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
  { name: "GitHub", icon: <FaGithub className="text-white" /> },
];

const Skills = () => {
  const firstRow = skills.slice(0, 5);
  const secondRow = skills.slice(5, 9);

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-20 px-4 sm:px-6 
      bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#1d4ed8] 
      text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 sm:mb-12 
        bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Core Skills
        </h2>

        <div className="flex flex-col items-center gap-6 sm:gap-8">

          {/* Top Row */}
          <div className="flex justify-center gap-3 sm:gap-5 md:gap-6 flex-nowrap">
            {firstRow.map((skill, i) => (
              <div
                key={i}
                className="flex-shrink-0 
                w-[60px] sm:w-[80px] md:w-[110px] lg:w-[130px]
                bg-gray-900/60 backdrop-blur-md 
                p-3 sm:p-4 md:p-5 rounded-xl text-center 
                border border-gray-700 
                hover:scale-105 hover:shadow-blue-500/30 
                transition-all duration-300"
              >
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-1 sm:mb-2">
                  {skill.icon}
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm font-medium">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row */}
          <div className="flex justify-center gap-3 sm:gap-5 md:gap-6 flex-nowrap">
            {secondRow.map((skill, i) => (
              <div
                key={i}
                className="flex-shrink-0 
                w-[60px] sm:w-[80px] md:w-[110px] lg:w-[130px]
                bg-gray-900/60 backdrop-blur-md 
                p-3 sm:p-4 md:p-5 rounded-xl text-center 
                border border-gray-700 
                hover:scale-105 hover:shadow-blue-500/30 
                transition-all duration-300"
              >
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-1 sm:mb-2">
                  {skill.icon}
                </div>
                <p className="text-[10px] sm:text-xs md:text-sm font-medium">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;