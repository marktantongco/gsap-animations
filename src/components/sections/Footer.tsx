"use client";

import { Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg">
              GSAP<span className="text-neon-cyan">Animations</span>
            </span>
          </div>
          
          <div className="text-white/50 text-sm">
            Based on{" "}
            <a 
              href="https://github.com/xerxes-on/gsap-animation-skill" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-cyan hover:underline"
            >
              gsap-animation-skill
            </a>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/xerxes-on/gsap-animation-skill" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 text-center text-white/30 text-sm">
          Built with Next.js + Tailwind CSS + Framer Motion
        </div>
      </div>
    </footer>
  );
}
