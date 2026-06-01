import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { SiCodechef } from "react-icons/si";
import { SiLeetcode } from "react-icons/si";

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative py-24 bg-white text-gray-800 text-center overflow-hidden"
    >
      <motion.div
        className="max-w-3xl mx-auto px-4 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-indigo-600 mb-4">About Me</h2>
       
      <p className="text-lg text-gray-700 leading-relaxed">
        I'm <span className="font-semibold">Kaushal</span>, a Computer Engineering student and Full-Stack Java Developer passionate about building scalable applications and exploring innovative technologies.
      </p>

      <p className="mt-4 text-md text-gray-600">
        I enjoy developing modern web applications, working with Generative AI, and turning ideas into practical solutions through clean and efficient code.
      </p>

      <p className="mt-4 text-md text-gray-600">
        Beyond development, I actively solve coding challenges on LeetCode to strengthen my problem-solving skills and deepen my understanding of Data Structures and Algorithms.
      </p>



        {/* Social Icons */}
        <div className="mt-8 flex justify-center gap-6 text-3xl">
          <a
            href="https://github.com/Kaushal1362"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 transition-transform duration-300 hover:scale-110"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/kaushal-patil-13713b294"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-transform duration-300 hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.codechef.com/users/kaushal_1362"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500 transition-transform duration-300 hover:scale-110"
          >
            <SiCodechef />
          </a>

          <a
          href="https://leetcode.com/u/kaushalpatil1362/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-yellow-500 transition-transform duration-300 hover:scale-110"
        >
          <SiLeetcode />
        </a>
        </div>

        {/* Resume Button */}
        <motion.a
          href="KaushalResume.pdf"
          download
          className="inline-block mt-8 px-6 py-3 bg-indigo-600 text-white rounded-full shadow-md hover:bg-indigo-700 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
        >
          Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
};

export default About;
