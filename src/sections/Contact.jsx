import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-20 px-6 
      bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#1d4ed8] 
      text-white overflow-hidden"
    >

      {/* 🌌 Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">

        {/* Heading */}
        <p className="text-blue-400 mb-2">Contact</p>

        <h2 className="text-4xl font-bold mb-4">
          Let's connect
        </h2>

        {/* Contact Cards */}
        <div className="space-y-6">

          {/* Email */}
          <a
            href="mailto:swethaprakash818@gmail.com"
            className="flex items-center gap-4 bg-gray-900/60 backdrop-blur-md 
            border border-gray-700 rounded-xl p-5 
            hover:shadow-blue-500/20 hover:scale-[1.02] transition-all duration-300"
          >
            <div className="bg-blue-600/20 p-3 rounded-lg">
              <FaEnvelope className="text-blue-400 text-xl" />
            </div>

            <div className="text-left">
              <p className="text-gray-400 text-sm">Email</p>
              <p className="font-medium">swethaprakash818@gmail.com</p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+917025715262"
            className="flex items-center gap-4 bg-gray-900/60 backdrop-blur-md 
            border border-gray-700 rounded-xl p-5 
            hover:shadow-blue-500/20 hover:scale-[1.02] transition-all duration-300"
          >
            <div className="bg-blue-600/20 p-3 rounded-lg">
              <FaPhoneAlt className="text-blue-400 text-xl" />
            </div>

            <div className="text-left">
              <p className="text-gray-400 text-sm">Phone</p>
              <p className="font-medium">+91 7025715262</p>
            </div>
          </a>

          {/* Location */}
          <a
            href="https://www.google.com/maps?q=Kerala,India"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 bg-gray-900/60 backdrop-blur-md 
            border border-gray-700 rounded-xl p-5 
            hover:shadow-blue-500/20 hover:scale-[1.02] transition-all duration-300"
          >
            <div className="bg-blue-600/20 p-3 rounded-lg">
              <FaMapMarkerAlt className="text-blue-400 text-xl" />
            </div>

            <div className="text-left">
              <p className="text-gray-400 text-sm">Location</p>
              <p className="font-medium">Kerala, India</p>
            </div>
          </a>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-10">

          <a
            href="https://github.com/swetha7025"
            className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/swetha-k-531b2838b/"
            className="bg-gray-800 p-3 rounded-lg hover:bg-blue-600 transition-all duration-300"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>

    </section>
  );
};

export default Contact;