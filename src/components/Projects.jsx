import React from "react";
import { Folder } from "lucide-react";
import { projects } from "../data/portfolioData";

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 px-4 bg-gradient-to-br from-gray-800/20 via-blue-900/10 to-purple-900/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-pink-500/5"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Projects
        </h2>
        <div className="relative">
          {projects.map((proj, index) => (
            <div
              key={index}
              className="sticky top-20 mb-8"
              style={{ zIndex: projects.length - index }}
            >
              <div
                className={`bg-gradient-to-br from-gray-800/90 via-gray-900/90 to-gray-800/90
                backdrop-blur-lg p-8 rounded-3xl border border-pink-400/40 shadow-pink-400/20
                shadow-2xl hover:shadow-pink-500/20 transition-all duration-500
                transform hover:scale-[1.02] hover:rotate-1`}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white bg-gradient-to-r from-pink-400 to-purple-500">
                    <Folder size={22} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-pink-400">
                      {proj.title}
                    </h3>
                    <p className="text-sm text-gray-400">{proj.tech}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-200 leading-relaxed mb-4">
                  {proj.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {proj.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3 rounded-xl bg-gray-700/30 backdrop-blur-sm 
                                hover:bg-gray-700/50 transition-all duration-300 border border-gray-600/20
                                hover:border-gray-500/40 hover:translate-x-2"
                    >
                      <span className="w-2 h-2 rounded-full mt-2 bg-pink-400 flex-shrink-0"></span>
                      <span className="text-gray-200">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom line */}
                <div className="mt-6 h-1 rounded-full bg-gradient-to-r from-pink-400 to-purple-500"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
