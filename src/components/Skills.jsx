import React from "react";
import { Sparkles } from "lucide-react";
import { skills } from "../data/portfolioData";

const Skills = () => {
  // Convert your skills object into an array
  const skillCategories = Object.entries(skills); // [["frontend",[...]],["backend",[...]]]

  return (
    <section
      id="skills"
      className="py-20 px-4 bg-gradient-to-br from-gray-800/20 via-cyan-900/10 to-blue-900/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
          Skills
        </h2>
        <div className="relative">
          {skillCategories.map(([category, items], index) => (
            <div
              key={index}
              className="sticky top-20 mb-8"
              style={{ zIndex: skillCategories.length - index }}
            >
              <div
                className={`bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-gray-800/90
                backdrop-blur-lg p-8 rounded-3xl border border-cyan-400/40 shadow-cyan-400/20
                shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500
                transform hover:scale-[1.02] hover:-rotate-1`}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white bg-gradient-to-r from-cyan-400 to-blue-500">
                    <Sparkles size={22} />
                  </div>
                  <h3 className="text-2xl font-bold capitalize text-cyan-400">
                    {category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-3">
                  {items.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-xl bg-gray-700/40 text-gray-200 text-sm border border-gray-600/30 hover:border-cyan-400/50 hover:text-white transition"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Bottom line */}
                <div className="mt-6 h-1 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
