// src/components/Hero.js
import React, { useState, useEffect } from "react";
import { Mail, Github, ChevronDown } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const Hero = ({ scrollToSection }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Typewriter effect
  useEffect(() => {
    setIsTyping(true);
    let index = 0;
    const timer = setInterval(() => {
      setDisplayedText(personalInfo.title.slice(0, index));
      index++;
      if (index > personalInfo.title.length) {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            left: `${mousePosition.x / 10}px`,
            top: `${mousePosition.y / 10}px`,
            transform: "translate(-50%, -50%)",
          }}
        ></div>
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"
          style={{
            right: `${mousePosition.x / 15}px`,
            bottom: `${mousePosition.y / 15}px`,
            transform: "translate(50%, 50%)",
          }}
        ></div>
      </div>

      <div className="text-center z-10 max-w-4xl mx-auto px-4">
        <div className="mb-8 relative">
          <div className="w-32 h-32 mx-auto bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full flex items-center justify-center text-4xl font-bold mb-6 animate-bounce shadow-2xl shadow-blue-500/50">
            <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              MKG
            </span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          {personalInfo.name}
        </h1>

        <div className="h-16 flex items-center justify-center">
          <p className="text-2xl md:text-3xl text-gray-300">
            {displayedText}
            {isTyping && <span className="animate-pulse">|</span>}
          </p>
        </div>

        <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          {personalInfo.summary}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href={`mailto:${personalInfo.email}`}
            className="group flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30"
          >
            <Mail size={20} className="group-hover:animate-bounce" />
            Contact Me
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 border-2 border-gray-600 hover:border-purple-400 hover:text-purple-400 px-6 py-3 rounded-full transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30"
          >
            <Github size={20} className="group-hover:animate-spin" />
            GitHub
          </a>
          <a
            href="/Mahendra-Kumar-Gauda.pdf"
            download="Mahendra-Kumar-Gauda-Resume.pdf"
            className="group flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-full transition-all transform hover:scale-105 shadow-lg shadow-pink-500/30"
          >
            📄 Download Resume
          </a>
        </div>

        <ChevronDown
          size={32}
          className="mx-auto animate-bounce text-gray-400 cursor-pointer hover:text-cyan-400 transition-colors"
          onClick={() => scrollToSection("about")}
        />
      </div>
    </section>
  );
};

export default Hero;
