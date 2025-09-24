import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Contact</h2>
      <motion.div
        className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700 backdrop-blur-md shadow-xl"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-slate-300 mb-4">
          Interested in working together? Let’s connect!
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="mailto:findmahendrakumar@gmail.com"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold shadow-lg"
          >
            Email Me
          </a>
          <a
            href="tel:+917045800729"
            className="px-6 py-3 rounded-xl border border-slate-500 hover:bg-slate-700"
          >
            Call: +91 70458 00729
          </a>
        </div>
      </motion.div>
    </section>
  );
}
