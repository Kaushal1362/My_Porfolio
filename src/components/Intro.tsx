import React from "react";
import { motion } from "framer-motion";

const Intro: React.FC = () => {
  return (
    <section
      id="intro"
      className="relative pt-24 pb-32 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-100 text-gray-800 text-center overflow-hidden"
    >
      {/* Background Decoration - Blurred Circle */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-300 rounded-full blur-3xl opacity-30 z-0 animate-pulse" />
      <div className="absolute bottom-[-120px] right-[-100px] w-[300px] h-[300px] bg-pink-300 rounded-full blur-3xl opacity-30 z-0 animate-pulse" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Profile Image */}
        <motion.img
          src="me.jpg"
          alt="Kaushal Profile"
          className="w-40 h-40 mx-auto rounded-full border-4 border-white shadow-2xl mb-6 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
        />

        {/* Name */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-4 text-indigo-700"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Hi, I'm Kaushal 👋
        </motion.h2>

        {/* Tagline */}
        <motion.p
          className="text-lg md:text-xl text-gray-700 mb-6"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
         Computer Engineering Student | Full-Stack Java Developer | Tech Explorer
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href="#about"
          className="inline-block px-8 py-3 mt-4 text-lg font-semibold text-white bg-indigo-500 rounded-full shadow-lg hover:bg-indigo-600 transition-all duration-300 hover:shadow-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          Learn More
        </motion.a>
      </div>
    </section>
  );
};

export default Intro;
