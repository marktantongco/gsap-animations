# GSAP Animations Skill

name: GSAP Animations
description: Complete GSAP (GreenSock Animation Platform) reference with Framer Motion comparisons, design variants, and animation previews. Use when implementing web animations, scroll-based animations, or choosing between GSAP and Framer Motion.

## Triggers

- "GSAP animation"
- "web animation"
- "scrolltrigger"
- "framer motion vs gsap"
- "animation library"
- "javascript animation"
- "scroll animation"
- "timeline animation"
- "motion graphics"
- "interactive animations"
- "page load animation"
- "hover animation"
- "transition effects"

## Installation

### CDN
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
```

### NPM
```bash
npm install gsap
```

```javascript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
```

## Core Methods

### gsap.to() - Animate to destination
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

### gsap.from() - Animate from start
```javascript
gsap.from(".box", {
  opacity: 0,
  y: -50,
  duration: 1
});
```

### gsap.fromTo() - Define both
```javascript
gsap.fromTo(".box",
  { opacity: 0, x: -100 },
  { opacity: 1, x: 0, duration: 1 }
);
```

### gsap.set() - Instant (no animation)
```javascript
gsap.set(".box", { x: 100, opacity: 0.5 });
```

## Easing Functions

| Ease | Use Case |
|------|----------|
| `power2.out` | Smooth, natural (DEFAULT) |
| `back.out(1.7)` | Overshoot effect |
| `elastic.out(1, 0.3)` | Springy bounce |
| `bounce.out` | Ball bounce |
| `power1.inOut` | Slow at both ends |

## Timeline

```javascript
const tl = gsap.timeline();

tl.to(".a", { x: 100, duration: 1 })
  .to(".b", { y: 50 }, "<")           // Start with previous
  .to(".c", { rotation: 360 }, "+=0.5") // 0.5s gap
  .addLabel("middle")
  .to(".d", { scale: 2 }, "middle");  // At label
```

## ScrollTrigger

```javascript
gsap.to(".box", {
  x: 500,
  scrollTrigger: {
    trigger: ".box",
    start: "top 80%",
    end: "bottom 20%",
    scrub: true,
    pin: true,
    toggleActions: "play pause resume reset"
  }
});
```

## Animation Types

### Fade
```javascript
gsap.to(".box", { opacity: 0, duration: 1 });
gsap.to(".box", { opacity: 1, duration: 1 });
```

### Slide
```javascript
gsap.to(".box", { x: 100, duration: 1 });     // right
gsap.to(".box", { x: -100, duration: 1 });   // left
gsap.to(".box", { y: 100, duration: 1 });     // down
gsap.to(".box", { y: -100, duration: 1 });    // up
```

### Scale
```javascript
gsap.to(".box", { scale: 1.5, duration: 0.6, ease: "back.out(1.7)" });
gsap.to(".box", { scale: 0, duration: 0.5 });
gsap.to(".box", { scale: 2, repeat: -1, yoyo: true });
```

### Rotate
```javascript
gsap.to(".box", { rotation: 360, duration: 2, repeat: -1, ease: "none" });
```

### Stagger
```javascript
gsap.to(".items", {
  y: 0,
  opacity: 1,
  stagger: 0.1,
  duration: 0.5
});
```

## Properties

### Transform
- `x`, `y` - Position
- `scale`, `scaleX`, `scaleY` - Scale
- `rotation`, `rotationX`, `rotationY` - Rotation
- `skewX`, `skewY` - Skew
- `transformOrigin` - Pivot point

### Appearance
- `opacity`, `autoAlpha` - Transparency
- `backgroundColor`, `color` - Colors
- `borderRadius` - Corner radius
- `boxShadow` - Shadow
- `filter` - CSS filters

### Control
- `duration` - Length in seconds
- `delay` - Wait before start
- `ease` - Timing function
- `repeat` - Iterations (-1 = infinite)
- `yoyo` - Reverse on repeat
- `stagger` - Offset between targets

## Callbacks

```javascript
gsap.to(".box", {
  x: 100,
  onStart: () => console.log("started"),
  onUpdate: () => console.log("updating"),
  onComplete: () => console.log("done"),
  onRepeat: () => console.log("repeat"),
  onReverseComplete: () => console.log("reversed")
});
```

## Special Values

```javascript
x: "+=100"              // Relative: add 100
x: "random(-100, 100)"  // Random value
x: "50%"                // Percentage
rotation: "random([0, 90, 180, 270])" // Random from array
```

## Plugins

| Plugin | Description | Free/Club |
|--------|-------------|-----------|
| ScrollTrigger | Scroll-based animations | Free |
| Draggable | Drag interactions | Free |
| MotionPath | Animate along paths | Free |
| TextPlugin | Text animations | Free |
| Flip | Layout transitions | Club |
| ScrollSmoother | Smooth scrolling | Club |
| SplitText | Text splitting | Club |

## Best Practices

1. Use transforms (x, y, scale, rotation) instead of position properties
2. Use autoAlpha instead of opacity + visibility
3. Register plugins before using
4. Use gsap.context() for React cleanup
5. Remove markers in production
6. Use overwrite: "auto" to prevent conflicts
7. Use stagger for multiple elements
8. Respect prefers-reduced-motion

## GSAP vs Framer Motion

### When to use GSAP
- Complex scroll animations
- Advanced timelines
- ScrollTrigger needed
- Vanilla JavaScript
- Maximum performance

### When to use Framer Motion
- React applications
- Simple UI interactions
- Layout animations
- Gesture handling
- Rapid prototyping

## Design Variants

### Neon Cyber
- Dark background with glowing neon accents
- Colors: cyan (#00f5ff), purple (#bf00ff), pink (#ff006e)

### Gen Z
- Bold, colorful, playful
- Gradients: pink, purple, cyan
- Expressive typography

### Minimal
- Clean, lots of whitespace
- Black and white
- Sophisticated typography

### Brutalist
- Bold, raw, high contrast
- Yellow/black
- Architectural

### Glassmorphism
- Translucent blur effects
- Gradient backgrounds
- Modern, ethereal

## Quick Reference

```javascript
// Import
import gsap from "gsap";

// Basic animation
gsap.to(".element", { duration: 1, x: 100 });

// Timeline
const tl = gsap.timeline();
tl.to(".a", { x: 100 }).to(".b", { y: 50 });

// ScrollTrigger
gsap.to(".element", {
  x: 500,
  scrollTrigger: {
    trigger: ".element",
    scrub: true
  }
});

// Stagger
gsap.to(".items", { y: 0, stagger: 0.1 });

// From animation
gsap.from(".element", { opacity: 0, y: -50 });
```

## Related

- Framer Motion
- Anime.js
- Web Animations API
- CSS Transitions
- ScrollMagic
- Motion One

## Resources

- Official Docs: https://gsap.com/docs
- ScrollTrigger: https://gsap.com/docs/ScrollTrigger
- Club GSAP: https://greensock.com/club
- Tutorials: https://greensock.com/learn
