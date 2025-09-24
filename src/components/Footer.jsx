import React from "react";

export default function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-slate-500 border-t border-slate-700">
      <p>
        © {new Date().getFullYear()} Mahendra Kumar Gauda — Built with React &
        TailwindCSS
      </p>
      <div className="mt-3 flex justify-center gap-4">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-300"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-slate-300"
        >
          LinkedIn
        </a>
        <a
          href="mailto:findmahendrakumar@gmail.com"
          className="hover:text-slate-300"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
