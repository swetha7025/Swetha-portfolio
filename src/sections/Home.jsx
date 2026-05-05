import profile from "../assets/profile.jpg";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6 
      bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#1d4ed8] text-white overflow-hidden"
    >

      {/* 🌌 Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12">

        {/* 👤 Profile Image */}
        <div className="relative group">

          {/* 🔵 Blue Glow */}
          <div className="absolute inset-0 rounded-full blur-3xl 
                          bg-gradient-to-br from-black via-blue-900/20 to-black 
                          opacity-80 group-hover:opacity-100 transition"></div>

          {/* Image */}
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden 
                          border-1 border-blue-900 
                          shadow-[0_0_25px_rgba(59,130,246,0.4)]">

            <img
              src={profile}
              alt="Swetha"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

        {/* 📝 Content */}
        <div className="text-center md:text-left max-w-xl">

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              SWETHA K
            </span>
          </h1>

          <p className="mt-4 text-blue-400 text-xl">
            MERN Stack Developer
          </p>

          <p className="mt-4 text-gray-300">
            I build scalable full-stack applications using MongoDB, Express, React, and Node.js.
            Passionate about clean UI, performance, and great user experience.
          </p>

          {/* 🔗 Social Icons */}
          <div className="mt-6 flex gap-6 justify-center md:justify-start">

            <a
              href="https://github.com/swetha7025"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/swetha-k-531b2838b/"
              target="_blank"
              rel="noreferrer"
              className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
            >
              <FaLinkedin size={20} />
            </a>

            <a
              href="mailto:swethaprakash818@gmail.com"
              className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
            >
              <FaEnvelope size={20} />
            </a>

          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-4 justify-center md:justify-start">
         <a
          href="#projects"
         className="px-6 py-2 rounded-lg 
         bg-blue-600 hover:bg-blue-700 
         shadow-lg shadow-blue-500/30 
          transition-all duration-300"
        >
          View Projects
          </a>
          <a
           href="/resume.pdf"   // 👈 place your resume in public folder
           download="Swetha_Resume.pdf"
           className="px-6 py-2 rounded-lg bg-gray-900 border border-gray-700 
           hover:border-blue-500 hover:text-blue-400 
            transition-all duration-300"
          >
            Download Resume
            </a>
          </div>

        </div>
      </div>

    </section>
  );
};

export default Home;