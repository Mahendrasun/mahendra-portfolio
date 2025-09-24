// src/components/Experience.js
import React from "react";
import { Calendar } from "lucide-react";
import { experience } from "../data/portfolioData";

const Experience = () => {
  const getCardStyles = (index) => {
    const styles = [
      {
        gradient: "from-gray-800/90 via-gray-900/90 to-gray-800/90",
        border: "border-cyan-400/40 shadow-cyan-400/20",
        numberBg: "bg-gradient-to-r from-cyan-400 to-blue-500",
        titleColor: "text-cyan-400",
        periodBg: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
        dotColor: "bg-cyan-400 group-hover:w-3 group-hover:h-3",
        bottomGradient: "bg-gradient-to-r from-cyan-400 to-blue-500",
      },
      {
        gradient: "from-gray-800/90 via-gray-900/90 to-gray-800/90",
        border: "border-blue-400/40 shadow-blue-400/20",
        numberBg: "bg-gradient-to-r from-blue-400 to-purple-500",
        titleColor: "text-blue-400",
        periodBg: "bg-blue-500/20 text-blue-300 border-blue-500/30",
        dotColor: "bg-blue-400 group-hover:w-3 group-hover:h-3",
        bottomGradient: "bg-gradient-to-r from-blue-400 to-purple-500",
      },
      {
        gradient: "from-gray-800/90 via-gray-900/90 to-gray-800/90",
        border: "border-purple-400/40 shadow-purple-400/20",
        numberBg: "bg-gradient-to-r from-purple-400 to-pink-500",
        titleColor: "text-purple-400",
        periodBg: "bg-purple-500/20 text-purple-300 border-purple-500/30",
        dotColor: "bg-purple-400 group-hover:w-3 group-hover:h-3",
        bottomGradient: "bg-gradient-to-r from-purple-400 to-pink-500",
      },
    ];
    return styles[index] || styles[0];
  };

  const getOverlayGradient = (index) => {
    const overlays = [
      "bg-gradient-to-r from-cyan-400 to-blue-500",
      "bg-gradient-to-r from-blue-400 to-purple-500",
      "bg-gradient-to-r from-purple-400 to-pink-500",
    ];
    return overlays[index] || overlays[0];
  };

  return (
    <section
      id="experience"
      className="py-20 px-4 bg-gradient-to-br from-gray-800/20 via-purple-900/10 to-blue-900/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5"></div>
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
          Professional Experience
        </h2>
        <div className="relative">
          {experience.map((job, index) => {
            const cardStyles = getCardStyles(index);
            return (
              <div
                key={index}
                className="sticky top-20 mb-8"
                style={{ zIndex: experience.length - index }}
              >
                <div
                  className={`
                  bg-gradient-to-br ${cardStyles.gradient}
                  backdrop-blur-lg p-8 rounded-3xl border ${cardStyles.border}
                  shadow-2xl hover:shadow-cyan-500/20 transition-all duration-500
                  transform hover:scale-[1.02] hover:rotate-1
                `}
                >
                  {/* Card Header with Gradient Overlay */}
                  <div className="relative mb-6">
                    <div
                      className={`
                      absolute inset-0 rounded-2xl opacity-20 ${getOverlayGradient(
                        index
                      )}
                    `}
                    ></div>
                    <div className="relative flex flex-col md:flex-row md:items-center md:justify-between p-6">
                      <div className="flex items-center gap-4">
                        <div
                          className={`
                          w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg text-white
                          ${cardStyles.numberBg}
                        `}
                        >
                          {index + 1}
                        </div>
                        <div>
                          <h3
                            className={`text-2xl font-bold mb-1 ${cardStyles.titleColor}`}
                          >
                            {job.role}
                          </h3>
                          <h4 className="text-xl text-white/90 font-semibold">
                            {job.company}
                          </h4>
                        </div>
                      </div>
                      <div
                        className={`
                        flex items-center gap-2 mt-4 md:mt-0 px-4 py-2 rounded-full text-sm font-medium
                        border ${cardStyles.periodBg}
                      `}
                      >
                        <Calendar size={16} />
                        <span>{job.period}</span>
                      </div>
                    </div>
                  </div>

                  {/* Achievements List with Enhanced Styling */}
                  <div className="space-y-4">
                    {job.achievements.map((achievement, idx) => (
                      <div
                        key={idx}
                        className="group flex items-start gap-4 p-4 rounded-xl bg-gray-700/30 backdrop-blur-sm 
                                 hover:bg-gray-700/50 transition-all duration-300 border border-gray-600/20
                                 hover:border-gray-500/40 hover:transform hover:translateX-2"
                      >
                        <div
                          className={`
                          w-2 h-2 rounded-full mt-2 flex-shrink-0 transition-all duration-300
                          ${cardStyles.dotColor}
                        `}
                        ></div>
                        <span className="text-gray-200 leading-relaxed group-hover:text-white transition-colors">
                          {achievement}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Gradient Line */}
                  <div
                    className={`mt-6 h-1 rounded-full ${cardStyles.bottomGradient}`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
