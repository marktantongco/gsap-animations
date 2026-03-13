"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, Code2, Copy, Check } from "lucide-react";

const defaultCode = `// Try editing this code!
gsap.to(".box", {
  x: 200,
  rotation: 360,
  scale: 1.5,
  duration: 2,
  ease: "elastic.out(1, 0.3)",
  repeat: -1,
  yoyo: true
});`;

const exampleCodes = [
  {
    name: "Basic Animation",
    code: `gsap.to(".box", {
  x: 150,
  duration: 1,
  ease: "power2.out"
});`,
  },
  {
    name: "Bounce",
    code: `gsap.to(".box", {
  y: -100,
  duration: 0.8,
  ease: "bounce.out",
  repeat: -1,
  yoyo: true
});`,
  },
  {
    name: "Timeline",
    code: `const tl = gsap.timeline();
tl.to(".box", { x: 100, duration: 0.5 })
  .to(".box", { y: -50, duration: 0.3 })
  .to(".box", { rotation: 180, duration: 0.5 });`,
  },
  {
    name: "Stagger",
    code: `gsap.to(".boxes .box", {
  y: -50,
  opacity: 1,
  stagger: 0.1,
  duration: 0.5,
  ease: "back.out(1.7)"
});`,
  },
  {
    name: "Spin",
    code: `gsap.to(".box", {
  rotation: 360,
  duration: 2,
  repeat: -1,
  ease: "none"
});`,
  },
  {
    name: "Pulse",
    code: `gsap.to(".box", {
  scale: 1.3,
  duration: 0.5,
  repeat: -1,
  yoyo: true,
  ease: "power1.inOut"
});`,
  },
];

export default function PlaygroundSection() {
  const [code, setCode] = useState(defaultCode);
  const [isPlaying, setIsPlaying] = useState(true);
  const [copied, setCopied] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const gsapRef = useRef<any>(null);
  const boxesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const initGSAP = async () => {
      const gsap = (await import("gsap")).default;
      gsapRef.current = gsap;

      if (isPlaying) {
        runAnimation(gsap);
      }
    };

    initGSAP();

    return () => {
      if (gsapRef.current) {
        gsapRef.current.killTweensOf(".box");
        gsapRef.current.killTweensOf(".boxes .box");
        gsapRef.current.set(".box", { clearProps: "all" });
        gsapRef.current.set(".boxes .box", { clearProps: "all" });
      }
    };
  }, [code, isPlaying]);

  const runAnimation = (gsap: any) => {
    gsap.killTweensOf(".box");
    gsap.killTweensOf(".boxes .box");
    gsap.set(".box", { clearProps: "all", x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 });
    gsap.set(".boxes .box", { clearProps: "all", x: 0, y: 50, scale: 1, rotation: 0, opacity: 0 });

    try {
      const fn = new Function("gsap", "document", code);
      fn(gsap, document);
    } catch (e) {
      console.error("Animation error:", e);
    }
  };

  const handleRun = () => {
    if (gsapRef.current && isPlaying) {
      runAnimation(gsapRef.current);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="playground" className="py-20 md:py-32 px-4 bg-dark-800/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Code2 className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-4xl font-display font-bold mb-4">Interactive Playground</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Write, edit, and preview GSAP animations in real-time
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Code Editor */}
          <div className="glass rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-bold">Code Editor</h3>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
            
            {/* Example Buttons */}
            <div className="flex flex-wrap gap-2 p-3 border-b border-white/10 bg-white/5">
              {exampleCodes.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setCode(ex.code)}
                  className="px-3 py-1 text-xs rounded-full bg-neon-cyan/10 text-neon-cyan hover:bg-neon-cyan/20 transition-colors"
                >
                  {ex.name}
                </button>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 p-4 bg-dark-950 font-mono text-sm text-neon-green resize-none focus:outline-none"
              spellCheck={false}
            />

            <div className="p-4 border-t border-white/10 flex gap-2">
              <button
                onClick={() => {
                  setCode(defaultCode);
                  handleRun();
                }}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
              <button
                onClick={handleRun}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neon-cyan text-dark-900 font-semibold hover:bg-neon-cyan/90 transition-colors"
              >
                <Play className="w-4 h-4" />
                Run
              </button>
            </div>
          </div>

          {/* Preview Area */}
          <div className="glass rounded-2xl border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-bold">Preview</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                <span className="text-sm text-white/50">{isPlaying ? "Running" : "Paused"}</span>
              </div>
            </div>

            <div className="h-96 bg-dark-950 relative overflow-hidden">
              {/* Grid Background */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,245,255,0.1) 1px, transparent 1px),
                                   linear-gradient(90deg, rgba(0,245,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}
              />

              {/* Single Box */}
              <div className="absolute top-1/2 left-10 -translate-y-1/2">
                <div
                  ref={boxRef}
                  className="w-20 h-20 bg-neon-cyan rounded-xl shadow-[0_0_30px_rgba(0,245,255,0.5)]"
                />
              </div>

              {/* Multiple Boxes for Stagger */}
              <div ref={boxesRef} className="boxes absolute top-1/2 right-10 -translate-y-1/2 flex gap-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="box w-12 h-12 bg-neon-purple rounded-lg shadow-lg"
                    style={{ opacity: 0 }}
                  />
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="p-4 border-t border-white/10 bg-white/5">
              <h4 className="text-sm font-bold mb-2">Available selectors:</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <code className="px-2 py-1 bg-dark-950 rounded">.box</code>
                <code className="px-2 py-1 bg-dark-950 rounded">.boxes .box</code>
                <span className="text-white/50">Use gsap.to(), gsap.from(), gsap.timeline()</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
