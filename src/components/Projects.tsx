import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

type Project = {
  title: string;
  description: string;
  image: string;
  techStack:string;
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  
{
  title: "CivicLearn: Local Government Awareness Portal",
  description: "A citizen engagement platform where local government authorities can share notices, updates, and public initiatives, while citizens can interact through comments and reactions to promote transparency and community participation.",
  image: "civiclearn.jpg",
  techStack: "Java, Spring, Spring MVC, Hibernate",
  github: "https://github.com/your-username/civiclearn",
  demo: "https://your-weather-app.vercel.app/",
},

{
  title: "Parent-College Communication Portal",
  description: "A communication platform that bridges the gap between colleges and parents by providing attendance records, notices, event updates, and feedback management in a centralized system.",
  image: "parentlink.png",
  techStack: "Java, Advanced Java",
  github: "https://github.com/your-username/parentlink",
  demo: "https://your-weather-app.vercel.app/",
},

{
  title: "Multi-Agent AI Research System",
  description: "An AI-powered research assistant that gathers real-time information from multiple web sources using autonomous agents and generates interactive, structured reports with user feedback integration.",
  image: "researchagent.png",
  techStack: "LangChain, Mistral AI, Tavily API",
  github: "https://github.com/your-username/multi-agent-ai",
  demo: "https://your-weather-app.vercel.app/",
},

{
  title: "Event Handler",
  description: "An event management platform that connects users with service providers such as photographers, DJs, caterers, and decorators, enabling seamless booking and event planning.",
  image: "eventhandler.png",
  techStack: "Java, Spring MVC, Hibernate",
  github: "https://github.com/your-username/event-handler",
  demo: "https://your-weather-app.vercel.app/",
},

{
  title: "Disaster Ready India",
  description: "A disaster preparedness platform that utilizes real-time weather data to simulate emergency scenarios and educate users on effective response strategies during natural disasters.",
  image: "disaster.png",
  techStack: "Python, Django",
  github: "https://github.com/your-username/disaster-ready-india",
  demo: "https://your-weather-app.vercel.app/",
},


];

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-white via-gray-200 to-white"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-indigo-600">Projects</h2>
        <p className="text-gray-600 mt-2">Here are some of the things I’ve built 💻</p>
      </div>

      <div className="grid gap-10 px-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="group bg-white rounded-2xl overflow-hidden shadow-md transition-all transform hover:scale-105"
            whileHover={{
              scale: 1.05,
              backgroundColor: "#E0F7FA", // Light cyan background on hover
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)", // Slightly more shadow on hover
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5 text-left">
              <h3 className="text-xl font-semibold text-indigo-700">{project.title}</h3>
              <p className="text-gray-600 mt-2 text-sm">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.techStack.split(", ").map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

<div className="flex gap-4 mt-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-indigo-600 text-sm hover:underline"
                  >
                    <Github size={16} /> GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-indigo-600 text-sm hover:underline"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
