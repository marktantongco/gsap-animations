"use client";

import { useEffect, useRef, useState } from "react";
import { motion as fm } from "framer-motion";
import { Play, Pause, RotateCcw, Code2 } from "lucide-react";

interface AnimationPreviewProps {
  type: "fade" | "slide" | "scale" | "rotate" | "stagger" | "timeline" | "scroll" | "bounce" | "elastic";
  variant?: "neon" | "minimal" | "brutalist" | "infographic" | "genz" | "glass" | "cyberpunk" | "swiss";
}

const variantStyles = {
  neon: {
    bg: "bg-dark-900",
    box: "bg-neon-cyan shadow-[0_0_30px_rgba(0,245,255,0.5)]",
    button: "bg-neon-cyan text-dark-900",
  },
  minimal: {
    bg: "bg-white",
    box: "bg-gray-100 shadow-lg",
    button: "bg-black text-white",
  },
  brutalist: {
    bg: "bg-yellow-400",
    box: "bg-black border-4 border-black",
    button: "bg-black text-yellow-400 border-4 border-black",
  },
  infographic: {
    bg: "bg-slate-900",
    box: "bg-gradient-to-r from-blue-500 to-purple-500",
    button: "bg-white text-slate-900",
  },
  genz: {
    bg: "bg-pink-400",
    box: "bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500",
    button: "bg-white text-pink-500",
  },
  glass: {
    bg: "bg-gradient-to-br from-purple-900 to-blue-900",
    box: "bg-white/10 backdrop-blur-lg border border-white/20",
    button: "bg-white/20 backdrop-blur text-white",
  },
  cyberpunk: {
    bg: "bg-black",
    box: "bg-gradient-to-r from-fuchsia-500 to-cyan-500 shadow-[0_0_40px_rgba(236,72,153,0.5)]",
    button: "bg-fuchsia-500 text-white",
  },
  swiss: {
    bg: "bg-red-600",
    box: "bg-white border-2 border-black",
    button: "bg-black text-white",
  },
};

export default function AnimationPreview({ type, variant = "neon" }: AnimationPreviewProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const styles = variantStyles[variant];
  const gsapRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !boxRef.current) return;

    const initGSAP = async () => {
      const gsap = (await import("gsap")).default;
      gsapRef.current = gsap;

      const box = boxRef.current;
      gsap.set(box, { clearProps: "all" });

      if (!isPlaying) return;

      switch (type) {
        case "fade":
          gsap.fromTo(box, 
            { opacity: 0 }, 
            { opacity: 1, duration: 1, repeat: -1, yoyo: true }
          );
          break;
        case "slide":
          gsap.fromTo(box,
            { x: -100, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, repeat: -1, yoyo: true }
          );
          break;
        case "scale":
          gsap.fromTo(box,
            { scale: 0 },
            { scale: 1, duration: 0.6, ease: "back.out(1.7)", repeat: -1, yoyo: true }
          );
          break;
        case "rotate":
          gsap.fromTo(box,
            { rotation: 0 },
            { rotation: 360, duration: 2, repeat: -1, yoyo: true, ease: "none" }
          );
          break;
        case "bounce":
          gsap.fromTo(box,
            { y: -100 },
            { y: 0, duration: 0.8, ease: "bounce.out", repeat: -1, yoyo: true }
          );
          break;
        case "elastic":
          gsap.fromTo(box,
            { scale: 0 },
            { scale: 1, duration: 1, ease: "elastic.out(1, 0.3)", repeat: -1, yoyo: true }
          );
          break;
        case "stagger":
          gsap.fromTo(".stagger-box",
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, repeat: -1, yoyo: true }
          );
          break;
        case "timeline":
          const tl = gsap.timeline({ repeat: -1, yoyo: true });
          tl.to(box, { x: 100, duration: 0.5 })
            .to(box, { y: -50, duration: 0.3 })
            .to(box, { x: 0, duration: 0.5 })
            .to(box, { y: 0, duration: 0.3 });
          break;
      }
    };

    initGSAP();

    return () => {
      if (gsapRef.current) {
        gsapRef.current.killTweensOf(boxRef.current);
        gsapRef.current.set(boxRef.current, { clearProps: "all" });
      }
    };
  }, [type, isPlaying]);

  const codeExamples: Record<string, string> = {
    fade: `gsap.fromTo(".box", 
  { opacity: 0 }, 
  { opacity: 1, duration: 1 }
);`,
    slide: `gsap.fromTo(".box",
  { x: -100, opacity: 0 },
  { x: 0, opacity: 1, duration: 0.8 }
);`,
    scale: `gsap.fromTo(".box",
  { scale: 0 },
  { scale: 1, duration: 0.6, ease: "back.out(1.7)" }
);`,
    rotate: `gsap.to(".box", {
  rotation: 360,
  duration: 2,
  repeat: -1,
  ease: "none"
});`,
    bounce: `gsap.fromTo(".box",
  { y: -100 },
  { y: 0, duration: 0.8, ease: "bounce.out" }
);`,
    elastic: `gsap.fromTo(".box",
  { scale: 0 },
  { scale: 1, duration: 1, ease: "elastic.out(1, 0.3)" }
);`,
    stagger: `gsap.fromTo(".items",
  { y: 50, opacity: 0 },
  { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }
);`,
    timeline: `const tl = gsap.timeline();
tl.to(".box", { x: 100, duration: 0.5 })
  .to(".box", { y: -50, duration: 0.3 })
  .to(".box", { x: 0, duration: 0.5 })
  .to(".box", { y: 0, duration: 0.3 });`,
  };

  return (
    <div className={`${styles.bg} rounded-2xl overflow-hidden`}>
      {/* Preview Area */}
      <div className="h-48 flex items-center justify-center relative p-8">
        {type === "stagger" ? (
          <div className="flex gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`stagger-box w-12 h-12 ${styles.box} rounded-lg`}
              />
            ))}
          </div>
        ) : (
          <div
            ref={boxRef}
            className={`w-20 h-20 ${styles.box} rounded-xl`}
          />
        )}
        
        {/* Play/Pause Overlay */}
        <div className="absolute bottom-2 right-2 flex gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-lg ${styles.button} opacity-80 hover:opacity-100 transition-opacity`}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setShowCode(!showCode)}
            className={`p-2 rounded-lg ${styles.button} opacity-80 hover:opacity-100 transition-opacity`}
          >
            <Code2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Code Panel */}
      {showCode && (
        <div className="bg-black/80 p-4 overflow-x-auto">
          <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap">
            {codeExamples[type]}
          </pre>
        </div>
      )}
    </div>
  );
}

// Framer Motion Version
export function FramerMotionPreview({ type, variant = "neon" }: AnimationPreviewProps) {
  const [showCode, setShowCode] = useState(false);
  const styles = variantStyles[variant];

  const variants = {
    fade: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    slide: { initial: { x: -100, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    scale: { initial: { scale: 0 }, animate: { scale: 1 } },
    rotate: { initial: { rotate: 0 }, animate: { rotate: 360 } },
    bounce: { initial: { y: -100 }, animate: { y: 0 } },
    stagger: { 
      initial: { y: 50, opacity: 0 }, 
      animate: { y: 0, opacity: 1 },
    },
  };

  const codeExamples: Record<string, string> = {
    fade: `<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
/>`,
    slide: `<motion.div
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.8 }}
/>`,
    scale: `<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ duration: 0.6, ease: "backOut" }}
/>`,
    rotate: `<motion.div
  initial={{ rotate: 0 }}
  animate={{ rotate: 360 }}
  transition={{ duration: 2, repeat: Infinity }}
/>`,
    bounce: `<motion.div
  initial={{ y: -100 }}
  animate={{ y: 0 }}
  transition={{ type: "spring", bounce: 0.5 }}
/>`,
    stagger: `<motion.div
  initial={{ y: 50, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ staggerChildren: 0.1 }}
/>`,
  };

  return (
    <div className={`${styles.bg} rounded-2xl overflow-hidden`}>
      <div className="h-48 flex items-center justify-center relative p-8">
        {type === "stagger" ? (
          <div className="flex gap-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <fm.div
                key={i}
                className={`w-12 h-12 ${styles.box} rounded-lg`}
                variants={variants.stagger as any}
                initial="initial"
                animate="animate"
                transition={{ staggerChildren: 0.1, repeat: Infinity, repeatType: "reverse" as any }}
              />
            ))}
          </div>
        ) : (
          <fm.div
            className={`w-20 h-20 ${styles.box} rounded-xl`}
            variants={variants[type as keyof typeof variants] as any}
            initial="initial"
            animate="animate"
            transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" as any }}
          />
        )}

        <div className="absolute bottom-2 right-2">
          <button
            onClick={() => setShowCode(!showCode)}
            className={`p-2 rounded-lg ${styles.button} opacity-80 hover:opacity-100 transition-opacity`}
          >
            <Code2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showCode && (
        <div className="bg-black/80 p-4 overflow-x-auto">
          <pre className="text-xs font-mono text-neon-green whitespace-pre-wrap">
            {codeExamples[type]}
          </pre>
        </div>
      )}
    </div>
  );
}
