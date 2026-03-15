# GSAP Animations — Complete Reference Guide

<div align="center">

![GSAP](https://img.shields.io/badge/GSAP-3.14+-brightgreen?style=for-the-badge&logo=javascript)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Vercel](https://img.shields.io/badge/Vercel-Ready-black?style=for-the-badge&logo=vercel)

**Complete GSAP (GreenSock Animation Platform) reference with interactive playground, Framer Motion comparisons, and design variants**

[Live Demo](https://gsap-animations.vercel.app) · [GitHub](https://github.com/marktantongco/gsap-animations) · [Documentation](#installation)

</div>

---

## Table of Contents

1. [Features](#-features)
2. [Installation](#-installation)
3. [Quick Start](#-quick-start)
4. [Core Methods](#-core-methods)
5. [Easing Functions](#-easing-functions)
6. [Timelines](#-timelines)
7. [ScrollTrigger](#-scrolltrigger)
8. [Animation Types](#-animation-types)
9. [Properties](#-properties)
10. [Callbacks](#-callbacks)
11. [Plugins](#-plugins)
12. [Best Practices](#-best-practices)
13. [GSAP vs Framer Motion](#-gsap-vs-framer-motion)
14. [Design Variants](#-design-variants)
15. [Deployment](#-deployment)
16. [Project Structure](#-project-structure)
17. [Contributing](#-contributing)
18. [License](#-license)

---

## ✨ Features

### 🎯 Complete GSAP Reference
- **Core Methods** — `gsap.to()`, `gsap.from()`, `gsap.fromTo()`, `gsap.set()`
- **Easing Functions** — 30+ easing options with visual examples
- **Timelines** — Sequential animations with labels, offsets, and controls
- **ScrollTrigger** — Scroll-based animations, parallax, pinning
- **Plugins** — Draggable, MotionPath, TextPlugin, and more

### 🎨 Design Variants
- **Neon Cyber** — Dark backgrounds with glowing neon accents
- **Gen Z** — Bold, colorful, playful gradients
- **Minimal** — Clean, sophisticated, whitespace-heavy
- **Brutalist** — Raw, high contrast, architectural
- **Glassmorphism** — Translucent blur effects

### 🔄 Interactive Playground
- Live code editor
- Real-time animation preview
- Copy-to-clipboard functionality
- Play/Pause/Replay controls

### 📚 Comprehensive Documentation
- Code examples for every method
- Best practices guide
- Performance tips
- Comparison with Framer Motion

---

## 📦 Installation

### NPM (Recommended)

```bash
npm install gsap
```

### With React

```bash
npm install gsap @gsap/react
```

### CDN

```html
<!-- Core -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>

<!-- Plugins -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/Draggable.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/MotionPathPlugin.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/TextPlugin.min.js"></script>
```

---

## 🚀 Quick Start

### Basic Setup

```javascript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Animate an element
gsap.to(".box", {
  x: 100,
  rotation: 360,
  duration: 1,
  ease: "power2.out"
});
```

### With React

```tsx
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function AnimatedComponent() {
  useGSAP(() => {
    gsap.to(".box", { x: 200, duration: 1 });
  });

  return <div className="box">Animate me</div>;
}
```

---

## 🎯 Core Methods

### gsap.to() — Animate to destination

```javascript
gsap.to(".box", {
  x: 100,
  y: 50,
  rotation: 360,
  scale: 1.5,
  opacity: 0.5,
  duration: 1,
  ease: "power2.out"
});
```

### gsap.from() — Animate from start

```javascript
gsap.from(".box", {
  opacity: 0,
  y: -50,
  duration: 1
});
```

### gsap.fromTo() — Define both start and end

```javascript
gsap.fromTo(".box",
  { opacity: 0, x: -100 },
  { opacity: 1, x: 0, duration: 1 }
);
```

### gsap.set() — Instant (no animation)

```javascript
gsap.set(".box", { x: 100, opacity: 0.5 });
```

---

## 🎢 Easing Functions

### Common Easing

| Ease | Use Case |
|------|----------|
| `power2.out` | Smooth, natural (DEFAULT) |
| `back.out(1.7)` | Overshoot effect |
| `elastic.out(1, 0.3)` | Springy bounce |
| `bounce.out` | Ball bounce |
| `power1.inOut` | Slow at both ends |
| `none` | Linear (for rotation) |

### Visual Examples

```javascript
// Smooth
ease: "power2.out"

// Overshoot
ease: "back.out(1.7)"

// Springy bounce
ease: "elastic.out(1, 0.3)"

// Ball bounce
ease: "bounce.out"

// Slow at both ends
ease: "power1.inOut"

// Linear (constant speed)
ease: "none"
```

---

## 📽️ Timelines

### Basic Timeline

```javascript
const tl = gsap.timeline();

tl.to(".box1", { x: 100, duration: 1 })
  .to(".box2", { y: 100, duration: 0.5 })
  .to(".box3", { rotation: 360, duration: 1 });
```

### Position Parameters

```javascript
tl.to(".a", { x: 100 })
  .to(".b", { y: 50 }, "<")           // Start with previous
  .to(".c", { rotation: 180 }, ">")  // Start after previous
  .to(".d", { scale: 2 }, "+=0.5")    // 0.5s gap
  .addLabel("middle")
  .to(".e", { opacity: 0 }, "middle"); // At label
```

### Timeline Controls

```javascript
const tl = gsap.timeline({ paused: true });

tl.play();       // Start
tl.pause();      // Pause
tl.resume();     // Resume
tl.reverse();    // Play backwards
tl.restart();    // Start over
tl.seek(1.5);    // Jump to time
tl.progress(0.5); // Jump to 50%
tl.timeScale(2); // 2x speed
tl.kill();       // Destroy
```

---

## 📜 ScrollTrigger

### Basic Usage

```javascript
gsap.registerPlugin(ScrollTrigger);

gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".box",
    start: "top 80%",
    end: "bottom 20%",
    scrub: true,
    toggleActions: "play pause resume reset"
  }
});
```

### Full Configuration

```javascript
scrollTrigger: {
  trigger: ".element",      // Element that triggers
  start: "top 80%",        // Start position
  end: "bottom 20%",       // End position
  scrub: true,             // Link to scroll (true or seconds)
  pin: true,               // Pin element
  pinSpacing: true,        // Add spacing
  anticipatePin: 1,        // Anticipation
  markers: true,           // Debug markers
  invalidateOnRefresh: true, // Recalculate on resize
  onEnter: () => {},       // Callbacks
  onLeave: () => {},
  onEnterBack: () => {},
  onLeaveBack: () => {},
}
```

### Toggle Actions

| Value | Description |
|-------|-------------|
| `play` | Play animation |
| `pause` | Pause animation |
| `resume` | Resume animation |
| `reverse` | Play backwards |
| `reset` | Reset to start |
| `complete` | Jump to end |

### Common Patterns

```javascript
// Scrub animation (linked to scroll position)
gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".box",
    scrub: 1  // 1 second lag
  }
});

// Pin element during scroll
gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".container",
    start: "top top",
    end: "+=500",
    pin: true,
    scrub: true
  }
});

// Parallax effect
gsap.to(".parallax", {
  y: -100,
  scrollTrigger: {
    trigger: ".parallax",
    scrub: true
  }
});
```

---

## 🎨 Animation Types

### Fade

```javascript
// Fade out
gsap.to(".box", { opacity: 0, duration: 1 });

// Fade in
gsap.to(".box", { opacity: 1, duration: 1 });
```

### Slide

```javascript
// Right
gsap.to(".box", { x: 100, duration: 1 });

// Left
gsap.to(".box", { x: -100, duration: 1 });

// Down
gsap.to(".box", { y: 100, duration: 1 });

// Up
gsap.to(".box", { y: -100, duration: 1 });
```

### Scale

```javascript
// Grow
gsap.to(".box", { scale: 1.5, duration: 0.6, ease: "back.out(1.7)" });

// Shrink
gsap.to(".box", { scale: 0, duration: 0.5 });

// Pulse
gsap.to(".box", { scale: 2, repeat: -1, yoyo: true });
```

### Rotate

```javascript
// Spin
gsap.to(".box", { rotation: 360, duration: 2, repeat: -1, ease: "none" });
```

### Stagger

```javascript
// Animate list items one by one
gsap.to(".items", {
  y: 0,
  opacity: 1,
  stagger: 0.1,
  duration: 0.5
});
```

---

## 📋 Properties

### Transform Properties

| Property | Description |
|----------|-------------|
| `x`, `y` | Position (translate) |
| `scale`, `scaleX`, `scaleY` | Scale |
| `rotation`, `rotationX`, `rotationY` | Rotation (degrees) |
| `skewX`, `skewY` | Skew (degrees) |
| `transformOrigin` | Pivot point (e.g., "center center") |

### Appearance Properties

| Property | Description |
|----------|-------------|
| `opacity` | Transparency (0-1) |
| `autoAlpha` | Opacity + visibility |
| `backgroundColor` | Background color |
| `color` | Text color |
| `borderRadius` | Corner radius |
| `boxShadow` | Shadow |
| `filter` | CSS filters (blur, brightness, etc.) |

### Control Properties

| Property | Description |
|----------|-------------|
| `duration` | Length in seconds |
| `delay` | Wait before start |
| `ease` | Timing function |
| `repeat` | Iterations (-1 = infinite) |
| `yoyo` | Reverse on repeat |
| `stagger` | Offset between targets |
| `overwrite` | Conflict resolution |

---

## 🔔 Callbacks

```javascript
gsap.to(".box", {
  x: 100,
  onStart: () => console.log("Animation started"),
  onUpdate: () => console.log("Updating..."),
  onComplete: () => console.log("Done!"),
  onRepeat: () => console.log("Repeating..."),
  onReverseComplete: () => console.log("Reversed")
});
```

---

## 🔌 Plugins

### Free Plugins

| Plugin | Description |
|--------|-------------|
| **ScrollTrigger** | Scroll-based animations |
| **Draggable** | Drag interactions |
| **MotionPath** | Animate along SVG paths |
| **TextPlugin** | Text animations |
| **Observer** | Touch/mouse/Scroll observer |
| **ScrollToPlugin** | Smooth scroll to element |

### Club GSAP (Premium)

| Plugin | Description |
|--------|-------------|
| **Flip** | Layout transitions |
| **ScrollSmoother** | Smooth scrolling |
| **SplitText** | Text splitting |
| **DrawSVGPlugin** | SVG stroke drawing |
| **MorphSVGPlugin** | Shape morphing |

### Plugin Registration

```javascript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(ScrollTrigger, Draggable, MotionPathPlugin);
```

---

## ⭐ Best Practices

### Performance

1. **Use transforms** — `x`, `y`, `scale`, `rotation` instead of `left`, `top`, `width`, `height`

2. **Use autoAlpha** — Combines `opacity` with `visibility` for better performance

3. **Batch with stagger** — Use `stagger` instead of loops

```javascript
// Good
gsap.to(".items", { opacity: 1, stagger: 0.1 });

// Bad
items.forEach(item => gsap.to(item, { opacity: 1 }));
```

4. **Use will-change** — Add to heavily animated elements

```javascript
gsap.set(".animated", { willChange: "transform" });
```

### React Integration

5. **Use gsap.context()** — Essential for cleanup

```javascript
useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.to(".box", { x: 200 });
  });
  return () => ctx.revert();
}, []);
```

6. **Use @gsap/react** — The modern way

```tsx
import { useGSAP } from "@gsap/react";

useGSAP(() => {
  gsap.to(".box", { x: 200 });
});
```

### Development

7. **Remove markers** — Always remove in production

```javascript
scrollTrigger: {
  markers: false // Never leave true in production
}
```

8. **Use overwrite** — Prevent conflicts

```javascript
gsap.to(".box", { x: 100, overwrite: "auto" });
```

9. **Respect reduced motion**

```javascript
// Check for user preference
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
```

---

## ⚖️ GSAP vs Framer Motion

### When to Use GSAP

- ✅ Complex scroll animations
- ✅ Advanced timelines
- ✅ ScrollTrigger needed
- ✅ Vanilla JavaScript
- ✅ Maximum performance
- ✅ Complex choreographed sequences
- ✅ SVG animations

### When to Use Framer Motion

- ✅ React applications
- ✅ Simple UI interactions
- ✅ Layout animations (AnimatePresence)
- ✅ Gesture handling (drag, tap)
- ✅ Rapid prototyping
- ✅ Shared element transitions

### Quick Comparison

| Feature | GSAP | Framer Motion |
|---------|------|---------------|
| ScrollTrigger | ✅ Native | ⚠️ Limited |
| Timelines | ✅ Advanced | ✅ Basic |
| Performance | ✅ Excellent | ✅ Good |
| React Integration | ✅ Good | ✅ Excellent |
| Learning Curve | ⚠️ Steeper | ✅ Easy |
| Free/Paid | Mostly Free | Free |

---

## 🎭 Design Variants

### 1. Neon Cyber

```css
/* Colors */
--bg: #050508;
--accent: #00f5ff;
--secondary: #bf00ff;
--tertiary: #ff006e;

/* Features */
- Dark background
- Glowing neon accents
- Glassmorphism effects
- Scanline overlays
```

### 2. Gen Z

```css
/* Colors */
--bg: linear-gradient(135deg, #1a1a2e, #16213e);
--accent: #ff006e;
--secondary: #00f5ff;
--tertiary: #bf00ff;

/* Features */
- Vibrant gradients
- Bold typography
- Playful animations
- Expressive styling
```

### 3. Minimal

```css
/* Colors */
--bg: #ffffff;
--accent: #000000;
--text: #1a1a1a;

/* Features */
- Lots of whitespace
- Clean typography
- Subtle shadows
- Sophisticated feel
```

### 4. Brutalist

```css
/* Colors */
--bg: #F5F5F0;
--accent: #FFDE00;
--text: #0D0D0D;

/* Features */
- Bold typography
- High contrast
- Hard shadows
- Thick borders
```

### 5. Glassmorphism

```css
/* Colors */
--bg: linear-gradient(135deg, #667eea, #764ba2);
--glass: rgba(255, 255, 255, 0.1);

/* Features */
- Translucent blur
- Gradient backgrounds
- Frosted glass effect
- Modern aesthetic
```

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Build for Production

```bash
npm run build
npm start
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📁 Project Structure

```
gsap-animations/
├── src/
│   ├── app/
│   │   ├── globals.css        # Global styles + design system
│   │   ├── layout.tsx        # Root layout + SEO
│   │   └── page.tsx          # Main page
│   ├── components/
│   │   └── sections/
│   │       ├── Navbar.tsx
│   │       ├── HeroSection.tsx
│   │       ├── InstallationSection.tsx
│   │       ├── CoreMethodsSection.tsx
│   │       ├── PropertiesSection.tsx
│   │       ├── EasingSection.tsx
│   │       ├── TimelineSection.tsx
│   │       ├── ScrollTriggerSection.tsx
│   │       ├── PluginsSection.tsx
│   │       ├── UtilitiesSection.tsx
│   │       ├── CallbacksSection.tsx
│   │       ├── PatternsSection.tsx
│   │       ├── BestPracticesSection.tsx
│   │       ├── ComparisonSection.tsx
│   │       ├── DesignVariantsSection.tsx
│   │       ├── PlaygroundSection.tsx
│   │       └── Footer.tsx
│   └── lib/
│       └── utils.ts           # Utility functions
├── public/
│   ├── favicon.ico
│   └── og-image.png
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── package.json
├── skill.md                   # GSAP Animations Skill
└── README.md                  # This file
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x | React framework |
| React | 18.x | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Styling |
| GSAP | 3.14.x | Animations |
| Framer Motion | 11.x | UI animations (comparison) |
| Lucide React | 0.416.x | Icons |

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- [GSAP](https://greensock.com/) — The animation platform
- [GreenSock](https://greensock.com/) — The team behind GSAP
- [Next.js](https://nextjs.org/) — React framework
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [Framer Motion](https://www.framer.com/motion/) — Animation reference

---

## 📚 Resources

### Official Documentation
- [GSAP Docs](https://gsap.com/docs)
- [ScrollTrigger Docs](https://gsap.com/docs/ScrollTrigger)
- [Club GSAP](https://greensock.com/club)

### Learning
- [GSAP Tutorials](https://greensock.com/learn)
- [ScrollTrigger Examples](https://greensock.com/scrolltrigger/)

### Community
- [GSAP Forums](https://greensock.com/forums/)
- [CodePen Collection](https://codepen.io/collection/AdYzwJ)

---

## 📊 Repository Stats

![GitHub stars](https://img.shields.io/github/stars/marktantongco/gsap-animations)
![GitHub forks](https://img.shields.io/github/forks/marktantongco/gsap-animations)
![GitHub issues](https://img.shields.io/github/issues/marktantongco/gsap-animations)
![GitHub license](https://img.shields.io/github/license/marktantongco/gsap-animations)

---

<div align="center">

**Built with 💜 using GSAP + Next.js + Tailwind CSS**

[Back to top](#gsap-animations--complete-reference-guide)

*Last Updated: March 2026*

</div>
