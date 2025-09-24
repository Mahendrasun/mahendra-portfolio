import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const EXPERIENCES = [
  {
    company: "Exchange4Media",
    role: "Full Stack Developer",
    period: "Jul 2023 - Present",
    bullets: [
      "Developed scalable backend apps using Node.js, Express and Laravel",
      "Built RESTful APIs and microservices for high-traffic flows",
      "Integrated Google Cloud Speech-to-Text & TTS, optimized MySQL",
    ],
  },
  {
    company: "Republic TV",
    role: "Full Stack Developer",
    period: "Mar 2022 - Jul 2023",
    bullets: [
      "Built high-traffic news portal using React & Next.js",
      "Implemented AMP pages for mobile performance",
      "Handled SEO, social sharing, and content pipelines",
    ],
  },
  {
    company: "Sun Digital Group",
    role: "Full Stack Developer",
    period: "Dec 2019 - Mar 2022",
    bullets: [
      "Built Laravel-based backend systems and APIs",
      "Optimized MySQL and developed CMS modules",
      "Developed POS and e-commerce features",
    ],
  },
];

function Card({ exp, index, total }) {
  const ref = useRef(null);

  // track scroll progress for this card
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  // animate stacking effect
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity, scale }}
      className="sticky top-24 max-w-3xl mx-auto mb-[120px] p-6 rounded-2xl bg-slate-800/70 border border-slate-700 backdrop-blur-md shadow-xl"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-semibold">{exp.company}</h3>
          <p className="text-sm text-slate-400">
            {exp.role} · {exp.period}
          </p>
        </div>
        <span className="text-xs text-slate-400">
          {index + 1} of {total}
        </span>
      </div>
      <ul className="mt-3 ml-5 list-disc text-slate-300 text-sm space-y-1">
        {exp.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section className="py-40 px-6 relative">
      <h2 className="text-3xl font-bold mb-20 text-center">Experience</h2>
      <div className="space-y-[120px]">
        {EXPERIENCES.map((exp, idx) => (
          <Card key={idx} exp={exp} index={idx} total={EXPERIENCES.length} />
        ))}
      </div>
    </section>
  );
}
