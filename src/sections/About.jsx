const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 px-6 
      bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#1d4ed8] 
      text-white overflow-hidden"
    >

      {/* 🌌 Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* 👇 Content Wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto">

        {/* 🔲 Glass Box */}
        <div className="bg-gray-900/60 backdrop-blur-md 
                        border border-gray-700 rounded-2xl p-10 
                        shadow-xl hover:shadow-blue-500/10 transition-all duration-300">

          {/* Title */}
          <h2 className="text-3xl font-bold text-blue-400 mb-6 text-center md:text-left">
            About Me
          </h2>

          {/* Content */}
          <p className="text-gray-300 leading-7">
            I am a dedicated MERN Stack Developer with a strong foundation in building full-stack web applications.
            I have hands-on experience in designing responsive user interfaces and developing scalable backend systems.
          </p>

          <p className="text-gray-300 mt-4 leading-7">
            I enjoy working with modern technologies like React, Node.js, and MongoDB to create efficient and dynamic applications.
            I am also familiar with TypeScript, which helps me write clean and maintainable code.
          </p>

          <p className="text-gray-300 mt-4 leading-7">
            I am passionate about learning new technologies and improving my development skills every day.
          </p>

        </div>

      </div>

    </section>
  );
};

export default About;