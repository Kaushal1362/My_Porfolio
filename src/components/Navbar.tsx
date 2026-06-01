import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md fixed top-0 w-full z-50">
      <h1 className="text-xl font-bold text-indigo-600">Kaushal's portfolio</h1>
      <ul className="flex space-x-6 text-sm font-medium text-gray-800">
        <li><a href="#intro" className="hover:text-indigo-600">Intro</a></li>
        <li><a href="#about" className="hover:text-indigo-600">About</a></li>
        <li><a href="#projects" className="hover:text-indigo-600">Projects</a></li>
        <li><a href="#skills" className="hover:text-indigo-600">Skills</a></li>
        <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
