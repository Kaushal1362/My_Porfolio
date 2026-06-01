
import React from "react";
import { motion } from "framer-motion";
import { FaReact, FaJava, FaPython, FaCuttlefish } from "react-icons/fa";
import { SiTailwindcss, SiSpring, SiMysql, SiDjango } from "react-icons/si";

type Skill = {
  name: string;
  icon: React.ReactNode;
};

const skills: Skill[] = [
  { name: "Java", icon: <FaJava className="text-red-600" /> },
  { name: "Spring", icon: <SiSpring className="text-green-600" /> },
  { name: "React", icon: <FaReact className="text-cyan-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-500" /> },
  { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
  { name: "Python", icon: <FaPython className="text-yellow-500" /> },
  { name: "Django", icon: <SiDjango className="text-green-800" /> },
  { name: "C", icon: <FaCuttlefish className="text-indigo-600" /> },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 text-gray-800"
    >
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-indigo-600">
          Skills & Technologies
        </h2>

        <p className="text-gray-600 mt-3 text-lg">
          Technologies I use to build modern applications and intelligent systems 🚀
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 px-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.08,
              rotate: 2,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
            }}
            className="group bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-lg hover:shadow-2xl border border-white/30 text-center cursor-pointer"
          >
            <div className="flex justify-center mb-4">
              <div className="text-5xl transition-transform duration-300 group-hover:scale-125">
                {skill.icon}
              </div>
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              {skill.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

