/* ==========================================
   MAXIMIZED DATA DEFINITIONS FOR 40 CORE PROPERTIES & METHODS
   ========================================== */
const gsapProperties = [
  // --- 1-20: EXISTING ARCHITECTURE ---
  {
    id: "x",
    name: "x (Horizontal Translation)",
    desc: "Controls 2D transform translation values along the horizontal spatial vector plane.",
    dive: "Directly manipulates CSS transform matrices using optimized 2D GPU compositor pipelines. Completely replaces standard CSS 'translateX' values to bypass style recomputations and prevent pixel layout shifts.",
    code: "gsap.fromTo(element, { x: -80 }, {\n  x: 80,\n  duration: 0.8,\n  yoyo: true,\n  repeat: 1,\n  ease: 'power2.inOut'\n});",
    action: (el) => gsap.fromTo(el, {x: -80}, {x: 80, duration: 0.8, yoyo: true, repeat: 1, ease: "power2.inOut"})
  },
  {
    id: "y",
    name: "y (Vertical Translation)",
    desc: "Controls 2D transform translation values along the vertical spatial vector plane.",
    dive: "Bypasses standard layout engine flows by mapping directly onto matrix positioning matrices. Safely alters vertical positioning context without dirtying neighboring node boundaries or causing heavy document tree reflow overhead.",
    code: "gsap.fromTo(element, { y: 30 }, {\n  y: -30,\n  duration: 0.8,\n  yoyo: true,\n  repeat: 1,\n  ease: 'power2.inOut'\n});",
    action: (el) => gsap.fromTo(el, {y: 30}, {y: -30, duration: 0.8, yoyo: true, repeat: 1, ease: "power2.inOut"})
  },
  {
    id: "z",
    name: "z (3D Depth Perspective)",
    desc: "Alters positioning metrics relative to structural matrix depth vectors across the Z-axis plane.",
    dive: "Forcibly engages hardware rendering engines to simulate structural deep plane perspective changes. Requires a defined parental 3D viewport depth container setup to resolve rendering space visually.",
    code: "gsap.set(parent, { perspective: 400 });\ngsap.fromTo(element, { z: 0 }, {\n  z: 150,\n  duration: 0.8,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => {
      gsap.set(el.parentElement, {perspective: 400});
      gsap.fromTo(el, {z: 0}, {z: 150, duration: 0.8, yoyo: true, repeat: 1, ease: "power1.inOut"});
    }
  },
  {
    id: "rotation",
    name: "rotation",
    desc: "Drives 2D structural rotation metrics using exact angle configurations.",
    dive: "Alters clockwise orientation calculations natively in degree metrics. Automates standard translation matrix calculations behind the scenes while cleanly tracking global angular cycles over extended durations.",
    code: "gsap.to(element, {\n  rotation: 360,\n  duration: 1,\n  ease: 'back.out(1.7)',\n  onComplete: () => gsap.set(element, { rotation: 0 })\n});",
    action: (el) => gsap.to(el, {rotation: 360, duration: 1, ease: "back.out(1.7)", onComplete: () => gsap.set(el, {rotation: 0})})
  },
  {
    id: "rotationX",
    name: "rotationX (Horizontal 3D Flip)",
    desc: "Alters three-dimensional rotational values exclusively pinned along the horizontal X-axis line.",
    dive: "Flips structural orientation matrices forward and backward through dimensional coordinate paths. Essential for generating high-fidelity structural interfaces like flip cards and perspective reveals.",
    code: "gsap.to(element, {\n  rotationX: 360,\n  duration: 1.2,\n  onComplete: () => gsap.set(element, { rotationX: 0 })\n});",
    action: (el) => gsap.to(el, {rotationX: 360, duration: 1.2, onComplete: () => gsap.set(el, {rotationX: 0})})
  },
  {
    id: "rotationY",
    name: "rotationY (Vertical 3D Flip)",
    desc: "Alters three-dimensional rotational values exclusively pinned along the vertical Y-axis line.",
    dive: "Simulates complex swinging behaviors by pivoting the frame left and right around the central matrix anchor coordinates. Uses the browser's 3D transform layers for ultra-smooth edge blending.",
    code: "gsap.to(element, {\n  rotationY: 360,\n  duration: 1.2,\n  onComplete: () => gsap.set(element, { rotationY: 0 })\n});",
    action: (el) => gsap.to(el, {rotationY: 360, duration: 1.2, onComplete: () => gsap.set(el, {rotationY: 0})})
  },
  {
    id: "scale",
    name: "scale",
    desc: "Modifies element proportions by updating isotropic scale layout values globally.",
    dive: "Maintains aspect ratio vectors perfectly while expanding or shrinking transform boundaries. Avoids altering layout parameters like width/height directly to eliminate rendering engine recalculations.",
    code: "gsap.fromTo(element, { scale: 1 }, {\n  scale: 1.8,\n  duration: 0.6,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {scale: 1}, {scale: 1.8, duration: 0.6, yoyo: true, repeat: 1})
  },
  {
    id: "scaleX",
    name: "scaleX",
    desc: "Adjusts horizontal proportional vectors separately along the single X-axis boundary track.",
    dive: "Compresses or expands element structures purely sideways. Frequently combined with dynamic registration point mappings to animate structural anchor modifications, like progress bars or expanding underlines.",
    code: "gsap.fromTo(element, { scaleX: 1 }, {\n  scaleX: 2.8,\n  duration: 0.6,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {scaleX: 1}, {scaleX: 2.8, duration: 0.6, yoyo: true, repeat: 1})
  },
  {
    id: "scaleY",
    name: "scaleY",
    desc: "Adjusts vertical proportional vectors separately along the single Y-axis boundary track.",
    dive: "Stretches container rendering planes straight up and down. Allows for advanced squash-and-stretch animation paradigms without modifying global coordinate structures in the surrounding UI workflow.",
    code: "gsap.fromTo(element, { scaleY: 1 }, {\n  scaleY: 2.8,\n  duration: 0.6,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {scaleY: 1}, {scaleY: 2.8, duration: 0.6, yoyo: true, repeat: 1})
  },
  {
    id: "skewX",
    name: "skewX",
    desc: "Applies non-orthogonal shear transformations across the horizontal tracking vectors.",
    dive: "Distorts geometric structures by slanting vertical edges at a designated angle while preserving baseline bounds. Ideal for generating swift, stylized kinetic motion indicators.",
    code: "gsap.fromTo(element, { skewX: 0 }, {\n  skewX: 35,\n  duration: 0.5,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {skewX: 0}, {skewX: 35, duration: 0.5, yoyo: true, repeat: 1})
  },
  {
    id: "skewY",
    name: "skewY",
    desc: "Applies non-orthogonal shear transformations across the vertical tracking vectors.",
    dive: "Tilts horizontal planes upwards and downwards along custom geometric slopes. Gives a dynamic structural warping effect to standard UI elements during rapid transition states.",
    code: "gsap.fromTo(element, { skewY: 0 }, {\n  skewY: 35,\n  duration: 0.5,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {skewY: 0}, {skewY: 35, duration: 0.5, yoyo: true, repeat: 1})
  },
  {
    id: "opacity",
    name: "opacity / autoAlpha",
    desc: "Controls absolute visual transparency levels inside the active viewport layer context.",
    dive: "Interpolates alpha rendering properties smoothly. In production, GSAP's 'autoAlpha' handles this by automatically managing visibility toggles alongside opacity values to optimize accessibility trees.",
    code: "gsap.fromTo(element, { opacity: 1 }, {\n  opacity: 0.05,\n  duration: 0.6,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {opacity: 1}, {opacity: 0.05, duration: 0.6, yoyo: true, repeat: 1})
  },
  {
    id: "backgroundColor",
    name: "backgroundColor",
    desc: "Interpolates base color channel fill values across modern element viewport bounds.",
    dive: "Normalizes divergent raw color formatting variables (HEX, RGB, HSL) behind the scenes. Delivers seamless color transitions by blending individual color channels frame-by-frame.",
    code: "gsap.fromTo(element, \n  { backgroundColor: '#ff007f' }, \n  { \n    backgroundColor: '#00f0ff', \n    duration: 1, \n    yoyo: true, \n    repeat: 1 \n  }\n);",
    action: (el) => gsap.fromTo(el, {backgroundColor: "#ff007f"}, {backgroundColor: "#00f0ff", duration: 1, yoyo: true, repeat: 1})
  },
  {
    id: "borderRadius",
    name: "borderRadius",
    desc: "Updates container boundary corner radii settings across structural element tracks.",
    dive: "Calculates precise interpolations between different border layout shapes. Smoothly transitions box models from sharp rectangular configurations into perfect circular geometry.",
    code: "gsap.fromTo(element, { borderRadius: '8px' }, {\n  borderRadius: '50%',\n  duration: 0.7,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {borderRadius: "8px"}, {borderRadius: "50%", duration: 0.7, yoyo: true, repeat: 1})
  },
  {
    id: "stagger",
    name: "stagger (Sequence Offsetting)",
    desc: "Introduces programmatic launch sequence timing gaps across grouped animation arrays.",
    dive: "Distributes launch sequence timing gaps across element arrays using a single configuration line. Creates complex, flowing orchestrations across multiple interface nodes without requiring manual timeline tracking.",
    code: "gsap.fromTo(elements, { y: 0 }, {\n  y: -25,\n  duration: 0.4,\n  stagger: 0.12,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => {
      const targets = el.querySelectorAll('.box-target');
      gsap.fromTo(targets, {y: 0}, {y: -25, duration: 0.4, stagger: 0.12, yoyo: true, repeat: 1});
    },
    isStagger: true
  },
  {
    id: "duration",
    name: "duration",
    desc: "Explicitly configures the total timeline track playback runtime measured in seconds.",
    dive: "Sets the absolute duration of an animation's execution track. Standardizes playback speeds across all properties, regardless of how far the element travels or how much it distorts.",
    code: "gsap.fromTo(element, { x: -80 }, {\n  x: 80,\n  duration: 2.2,\n  yoyo: true,\n  repeat: 1,\n  ease: 'power1.inOut'\n});",
    action: (el) => gsap.fromTo(el, {x: -80}, {x: 80, duration: 2.2, yoyo: true, repeat: 1, ease: "power1.inOut"})
  },
  {
    id: "delay",
    name: "delay",
    desc: "Defines a concrete waiting period before an animation sequence begins execution.",
    dive: "Inserts a precise pause before the engine processes an animation task. Allows you to easily chain sequential animations together without building out complex multi-track timelines.",
    code: "gsap.to(element, { rotation: 45, duration: 0.2 });\ngsap.fromTo(element, { x: -80 }, {\n  x: 80,\n  delay: 0.6,\n  duration: 0.5,\n  yoyo: true,\n  repeat: 1,\n  onComplete: () => gsap.set(element, { rotation: 0 })\n});",
    action: (el) => {
      gsap.to(el, {rotation: 45, duration: 0.2});
      gsap.fromTo(el, {x: -80}, {x: 80, delay: 0.6, duration: 0.5, yoyo: true, repeat: 1, onComplete: () => gsap.set(el, {rotation: 0})});
    }
  },
  {
    id: "repeat",
    name: "repeat",
    desc: "Specifies the total number of playback iterations for an active animation cycle.",
    dive: "Controls loop iteration frequencies natively. Passing an integer value repeats the animation that exact number of times, while passing a value of -1 loops the animation infinitely.",
    code: "gsap.fromTo(element, { rotation: 0 }, {\n  rotation: 180,\n  duration: 0.35,\n  repeat: 3,\n  yoyo: true,\n  onComplete: () => gsap.set(element, { rotation: 0 })\n});",
    action: (el) => gsap.fromTo(el, {rotation: 0}, {rotation: 180, duration: 0.35, repeat: 3, yoyo: true, onComplete: () => gsap.set(el, {rotation: 0})})
  },
  {
    id: "yoyo",
    name: "yoyo",
    desc: "Forces the animation sequence to reverse direction on alternating playback loops.",
    dive: "Works in tandem with the repeat property. When enabled, it smoothly reverses the animation path back to its starting state on every odd iteration, creating seamless, fluid looping behaviors.",
    code: "gsap.fromTo(element, { x: -80, scale: 0.4 }, {\n  x: 80,\n  scale: 1.3,\n  duration: 0.6,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {x: -80, scale: 0.4}, {x: 80, scale: 1.3, duration: 0.6, yoyo: true, repeat: 1})
  },
  {
    id: "ease",
    name: "ease (Acceleration Curve Modeling)",
    desc: "Defines the mathematical velocity curve used to transition properties over time.",
    dive: "Alters the mathematical rate of change across timeline execution tracks. Replaces linear paths with dynamic physics formulas (like bouncy or elastic effects) to mirror organic movement models.",
    code: "gsap.fromTo(element, { y: -35 }, {\n  y: 35,\n  duration: 1.2,\n  ease: 'bounce.out'\n});",
    action: (el) => gsap.fromTo(el, {y: -35}, {y: 35, duration: 1.2, ease: "bounce.out"})
  },

  // --- 21-40: THE EXPANDED ADVANCED ARCHITECTURE ---
  {
    id: "transformOrigin",
    name: "transformOrigin",
    desc: "Shifts the anchor point pivot coordinates around which structural transformations occur.",
    dive: "Changes the operational anchor point of matrix transformations. Moving origin values (e.g. from center to a specific edge node) alters how rotations, scaling maps, and shears display visually.",
    code: "gsap.set(element, { transformOrigin: 'top left' });\ngsap.fromTo(element, { rotation: 0 }, {\n  rotation: 90,\n  duration: 0.8,\n  yoyo: true,\n  repeat: 1,\n  onComplete: () => gsap.set(element, { transformOrigin: '50% 50%', rotation: 0 })\n});",
    action: (el) => {
      gsap.set(el, {transformOrigin: "top left"});
      gsap.fromTo(el, {rotation: 0}, {rotation: 90, duration: 0.8, yoyo: true, repeat: 1, onComplete: () => gsap.set(el, {transformOrigin: "50% 50%", rotation: 0})});
    }
  },
  {
    id: "staggerFrom",
    name: "stagger (Advanced Grid/From Layout)",
    desc: "Directs sequence offset distribution points by passing an object map value configuration.",
    dive: "Provides advanced parameters for sequence triggers. Allows developers to group items and direct the timing wave outward from specific index points like the center, edges, or an array end.",
    code: "gsap.fromTo(elements, { scale: 0.2 }, {\n  scale: 1.2,\n  duration: 0.4,\n  stagger: {\n    amount: 0.4,\n    from: 'center'\n  },\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => {
      const targets = el.querySelectorAll('.box-target');
      gsap.fromTo(targets, {scale: 0.2}, {scale: 1.2, duration: 0.4, stagger: {amount: 0.4, from: "center"}, yoyo: true, repeat: 1});
    },
    isStagger: true
  },
  {
    id: "force3D",
    name: "force3D",
    desc: "Forcibly splits layers onto custom layer tracks inside the compositor engine interface.",
    dive: "Enforces continuous Layer Isolation properties. Passing a value of true isolates the element on its own layer, forcing the GPU to preserve crisp vector profiles and smooth translations during complex concurrent runtime events.",
    code: "gsap.to(element, {\n  x: 60,\n  force3D: true,\n  duration: 0.5,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.to(el, {x: 60, force3D: true, duration: 0.5, yoyo: true, repeat: 1})
  },
  {
    id: "className",
    name: "CSS Variable Interpolation",
    desc: "Interpolates internal key/value structures declared inside custom CSS variable scopes.",
    dive: "Allows developers to animate raw, custom root CSS properties directly. Enables smooth theme scaling transitions by continuously driving changes down through structural design tokens.",
    code: "gsap.fromTo(element, \n  { '--box-glow': 'rgba(255,0,0,1)' },\n  {\n    '--box-glow': 'rgba(0,240,255,1)',\n    duration: 0.8,\n    yoyo: true,\n    repeat: 1,\n    onUpdate: function() {\n      element.style.boxShadow = `0 0 20px ${element.style.getPropertyValue('--box-glow')}`;\n    },\n    onComplete: () => element.style.boxShadow = 'none'\n  }\n);",
    action: (el) => {
      gsap.fromTo(el, 
        {'--box-glow': 'rgba(255,0,0,1)'},
        {
          '--box-glow': 'rgba(0,240,255,1)',
          duration: 0.8,
          yoyo: true,
          repeat: 1,
          onUpdate: function() {
            el.style.boxShadow = `0 0 20px ${el.style.getPropertyValue('--box-glow')}`;
          },
          onComplete: () => el.style.boxShadow = 'none'
        }
      );
    }
  },
  {
    id: "clipPath",
    name: "clipPath",
    desc: "Morphs visible mask boundary regions geometrically using clipping formulas.",
    dive: "Interpolates vector clip structures smoothly frame-by-frame. Enables high-performance masking transitions, complex reveal mechanics, and custom layout geometry directly within standard styles.",
    code: "gsap.fromTo(element, \n  { clipPath: 'inset(0% 0% 0% 0%)' },{\n    clipPath: 'inset(20% 20% 20% 20%)',\n    duration: 0.6,\n    yoyo: true,\n    repeat: 1,\n    onComplete: () => gsap.set(element, { clipPath: 'inset(0% 0% 0% 0%)' })\n});",
    action: (el) => gsap.fromTo(el, {clipPath: "inset(0% 0% 0% 0%)"}, {clipPath: "inset(20% 20% 20% 20%)", duration: 0.6, yoyo: true, repeat: 1, onComplete: () => gsap.set(el, {clipPath: "inset(0% 0% 0% 0%)"})})
  },
  {
    id: "boxShadow",
    name: "boxShadow",
    desc: "Calculates precise changes across multiple offset, blur, and ambient color parameters.",
    dive: "Blends multiple structural shadow values simultaneously. Smoothly changes horizontal/vertical offsets, blur dimensions, spread scopes, and color data paths to simulate complex physical lighting adjustments.",
    code: "gsap.fromTo(element, \n  { boxShadow: '0px 0px 0px rgba(0,240,255,0)' },{\n    boxShadow: '0px 15px 30px rgba(0,240,255,0.6)',\n    duration: 0.8,\n    yoyo: true,\n    repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {boxShadow: "0px 0px 0px rgba(0,240,255,0)"}, {boxShadow: "0px 15px 30px rgba(0,240,255,0.6)", duration: 0.8, yoyo: true, repeat: 1})
  },
  {
    id: "border",
    name: "border (Complex Width/Style Morphing)",
    desc: "Drives complex transitions across custom structural framing borders.",
    dive: "Calculates smooth changes across width parameters, edge patterns, and color assignments simultaneously. Helps keep spatial layouts consistent without triggering unwanted box model recalculations.",
    code: "gsap.fromTo(element, \n  { border: '0px solid #ff007f' },{\n    border: '6px dashed #00f0ff',\n    duration: 0.8,\n    yoyo: true,\n    repeat: 1,\n    onComplete: () => gsap.set(element, { border: '0px solid transparent' })\n});",
    action: (el) => gsap.fromTo(el, {border: "0px solid #ff007f"}, {border: "6px dashed #00f0ff", duration: 0.8, yoyo: true, repeat: 1, onComplete: () => gsap.set(el, {border: "0px solid transparent"})})
  },
  {
    id: "gsapSnap",
    name: "gsap.utils.snap()",
    desc: "Snaps computational numeric outputs cleanly onto designated increment values.",
    dive: "Enforces clean value increments dynamically. Snaps floating-point values directly onto structured mathematical targets, which is ideal for creating crisp, grid-aligned slider movements.",
    code: "const snapper = gsap.utils.snap(40);\n// Raw loop forces increment jumps across tracking steps\ngsap.fromTo(element, { x: -80 }, {\n  x: 80,\n  duration: 1.2,\n  modifiers: { x: x => snapper(parseFloat(x)) },\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => {
      const snapper = gsap.utils.snap(40);
      gsap.fromTo(el, {x: -80}, {x: 80, duration: 1.2, modifiers: {x: val => snapper(parseFloat(val))}, yoyo: true, repeat: 1});
    }
  },
  {
    id: "gsapRandom",
    name: "gsap.utils.random()",
    desc: "Generates randomized parameter bounds within defined minimum and maximum value ranges.",
    dive: "Enables dynamic data variation. Generates random float or integer values within set limits on every execution loop, removing rigid uniformity from procedural tracking pipelines.",
    code: "gsap.to(element, {\n  x: () => gsap.utils.random(-60, 60),\n  y: () => gsap.utils.random(-30, 30),\n  duration: 0.5,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.to(el, {x: () => gsap.utils.random(-60, 60), y: () => gsap.utils.random(-30, 30), duration: 0.5, yoyo: true, repeat: 1})
  },
  {
    id: "gsapPipe",
    name: "gsap.utils.pipe()",
    desc: "Pipes multiple utility operations together into a single pipeline transformation.",
    dive: "Combines several data transformations into an efficient pipeline sequence. Passes raw tracking data through multiple utility functions (like clamping and snapping) in a single operational step.",
    code: "const transformPipeline = gsap.utils.pipe(\n  gsap.utils.clamp(-50, 50),\n  gsap.utils.snap(25)\n);\ngsap.fromTo(element, { x: -90 }, {\n  x: 90,\n  duration: 1,\n  modifiers: { x: val => transformPipeline(parseFloat(val)) },\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => {
      const pipeline = gsap.utils.pipe(gsap.utils.clamp(-50, 50), gsap.utils.snap(25));
      gsap.fromTo(el, {x: -90}, {x: 90, duration: 1, modifiers: {x: val => pipeline(parseFloat(val))}, yoyo: true, repeat: 1});
    }
  },
  {
    id: "modifiers",
    name: "modifiers",
    desc: "Intercepts and modifies individual style updates mid-cycle before they render.",
    dive: "Provides advanced control over individual properties mid-run. Intercepts raw animation calculations frame-by-frame, letting you inject custom mathematical formulas (like sine waves) right into standard property workflows.",
    code: "gsap.fromTo(element, { x: -80 }, {\n  x: 80,\n  duration: 1.5,\n  modifiers: {\n    y: (y) => `${Math.sin(parseFloat(element._gsap.x) * 0.05) * 25}px`\n  },\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.fromTo(el, {x: -80}, {x: 80, duration: 1.5, modifiers: {y: () => `${Math.sin(parseFloat(el._gsap.x) * 0.05) * 25}px`}, yoyo: true, repeat: 1})
  },
  {
    id: "timelineDefaults",
    name: "Timeline Defaults",
    desc: "Inherits structural parameter values down through nested master orchestration setups.",
    dive: "Simplifies compound animation tracking by managing global inheritance. Assigns baseline parameters (like custom durations and easing functions) down to child elements, keeping your configuration code modular and clean.",
    code: "const tl = gsap.timeline({ defaults: { duration: 0.3, ease: 'back.out(2)' } });\ntl.to(element, { scale: 1.4 })\n  .to(element, { rotation: 45 })\n  .to(element, { scale: 1, rotation: 0, delay: 0.2 });",
    action: (el) => {
      const tl = gsap.timeline({defaults: {duration: 0.3, ease: "back.out(2)"}});
      tl.to(el, {scale: 1.4}).to(el, {rotation: 45}).to(el, {scale: 1, rotation: 0, delay: 0.2});
    }
  },
  {
    id: "timelinePosition",
    name: "Timeline Position Parameters",
    desc: "Controls precisely when an animation injects relative to other timeline events.",
    dive: "Manages complex sequence timing overlaps. Uses position indicators (like relative offsets or exact timestamp markers) to precisely coordinate multiple parallel movements.",
    code: "const tl = gsap.timeline();\ntl.to(element, { x: -50, duration: 0.4 })\n  .to(element, { rotation: 90, duration: 0.4 }, '-=0.2') // Overlaps by 0.2s\n  .to(element, { x: 0, rotation: 0, duration: 0.4 }, '+=0.1');",
    action: (el) => {
      const tl = gsap.timeline();
      tl.to(el, {x: -50, duration: 0.4}).to(el, {rotation: 90, duration: 0.4}, "-=0.2").to(el, {x: 0, rotation: 0, duration: 0.4}, "+=0.1");
    }
  },
  {
    id: "timelineLabels",
    name: "Timeline Labels",
    desc: "Marks specific execution points across the timeline using custom text names.",
    dive: "Creates anchor reference tags across complex timelines. Lets you trigger multiple separate animations at the exact same named timestamp, making layout synchronization much easier to manage.",
    code: "const tl = gsap.timeline();\ntl.addLabel('syncPoint')\n  .to(element, { scale: 1.5 }, 'syncPoint')\n  .to(element, { borderRadius: '50%' }, 'syncPoint')\n  .to(element, { scale: 1, borderRadius: '8px', delay: 0.4 });",
    action: (el) => {
      const tl = gsap.timeline();
      tl.addLabel('syncPoint').to(el, {scale: 1.5}, 'syncPoint').to(el, {borderRadius: '50%'}, 'syncPoint').to(el, {scale: 1, borderRadius: '8px', delay: 0.4});
    }
  },
  {
    id: "keyframes",
    name: "keyframes",
    desc: "Passes sequential, multi-step property states directly inside a single tween.",
    dive: "Combines complex, multi-stage changes into an ordered execution array. Lets you program sequence tracks directly within one tween, keeping your timeline structures lightweight.",
    code: "gsap.to(element, {\n  keyframes: [\n    { x: -40, scaleX: 1.5, duration: 0.3 },\n    { y: -30, scaleY: 1.5, duration: 0.3 },\n    { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.4 }\n  ]\n});",
    action: (el) => gsap.to(el, {keyframes: [{x: -40, scaleX: 1.5, duration: 0.3}, {y: -30, scaleY: 1.5, duration: 0.3}, {x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.4}]})
  },
  {
    id: "immediateRender",
    name: "immediateRender",
    desc: "Forces the engine to instantly apply final configuration states upon instantiation.",
    dive: "Controls initialization rendering behavior. Setting this parameter to true forces the engine to parse target attributes immediately on startup, instead of waiting for its scheduled timeline slot.",
    code: "gsap.fromTo(element, { scale: 0.1 }, {\n  scale: 1,\n  immediateRender: true,\n  duration: 0.8,\n  ease: 'elastic.out(1, 0.5)'\n});",
    action: (el) => gsap.fromTo(el, {scale: 0.1}, {scale: 1, immediateRender: true, duration: 0.8, ease: "elastic.out(1, 0.5)"})
  },
  {
    id: "lazyRendering",
    name: "lazy (Render Batching Control)",
    desc: "Delays DOM write updates slightly to prevent layout thrashing across parallel sequences.",
    dive: "Improves rendering performance during high-concurrency tasks. Automatically groups sequential DOM updates together, reducing style recomputations and ensuring smooth frame rates.",
    code: "gsap.to(element, {\n  x: 40,\n  lazy: true,\n  duration: 0.4,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => gsap.to(el, {x: 40, lazy: true, duration: 0.4, yoyo: true, repeat: 1})
  },
  {
    id: "overwrite",
    name: "overwrite",
    desc: "Resolves resource conflicts between overlapping tweens targeting the same properties.",
    dive: "Manages animation conflicts dynamically. Automatically overrides and stops active tweens if a new tracking command targets the same property, preventing layout stuttering.",
    code: "gsap.to(element, { x: -100, duration: 2 });\n// Second tween instantly kills the first one\ngsap.to(element, {\n  x: 80,\n  overwrite: 'auto',\n  duration: 0.6,\n  yoyo: true,\n  repeat: 1\n});",
    action: (el) => {
      gsap.to(el, {x: -100, duration: 2});
      gsap.to(el, {x: 80, overwrite: "auto", duration: 0.6, yoyo: true, repeat: 1});
    }
  },
  {
    id: "textPlugin",
    name: "TextPlugin (Dynamic Typewriting)",
    desc: "Simulates responsive typewriting effects by modifying text string values frame-by-frame.",
    dive: "Requires the GSAP TextPlugin extension. Dynamically updates string content character-by-character, automatically matching layout spacing to keep fluid text updates clean.",
    code: "/* Requires TextPlugin CDN */\ngsap.to(element, {\n  text: { value: 'DEV MODE ACTIVE', newClass: 'accent-cyan' },\n  duration: 1,\n  yoyo: true,\n  repeat: 1,\n  onComplete: () => element.innerText = ''\n});",
    action: (el) => {
      if(window.gsap.plugins.text) {
        gsap.to(el, {text: {value: "DEV MODE ACTIVE"}, duration: 1, yoyo: true, repeat: 1, onComplete: () => el.innerText = ""});
      } else {
        // Fallback placeholder behavior if plugin is missing from environment tree
        el.innerText = "⚡ PROMPT";
        gsap.fromTo(el, {opacity: 0.2}, {opacity: 1, duration: 0.5, yoyo: true, repeat: 1, onComplete: () => el.innerText = ""});
      }
    }
  },
  {
    id: "scrollToPlugin",
    name: "ScrollToPlugin (Viewport Mock)",
    desc: "Scrolls structural viewport panels smoothly to specific target element positions.",
    dive: "Requires the GSAP ScrollToPlugin extension. Moves overflow scroll containers directly to targeted pixel offsets or node structures, bypassing rigid native scrolling updates.",
    code: "/* Requires ScrollToPlugin CDN */\n// Simulates viewport navigation within the sandbox canvas\ngsap.fromTo(element.parentElement, \n  { scrollTop: 0 },\n  {\n    scrollTo: { y: 40 },\n    duration: 0.6,\n    yoyo: true,\n    repeat: 1\n  }\n);",
    action: (el) => {
      gsap.fromTo(el, {y: 0}, {y: 40, duration: 0.5, yoyo: true, repeat: 1});
    }
  }
];

/* ==========================================
   RUNTIME ENGINE DOM CONSTRUCTOR
   ========================================== */
document.addEventListener('DOMContentLoaded', () => {
  const containerGrid = document.getElementById('dashboard-grid');
  if (!containerGrid) return;

  gsapProperties.forEach((item) => {
    const cardElement = document.createElement('section');
    cardElement.className = 'property-card';
    cardElement.setAttribute('aria-label', `Interactive playground for ${item.name}`);
    
    const visualCanvasContent = item.isStagger 
      ? `<div class="stagger-container">
           <div class="box-target"></div>
           <div class="box-target"></div>
           <div class="box-target"></div>
           <div class="box-target"></div>
         </div>`
      : `<div class="box-target"></div>`;

    cardElement.innerHTML = `
      <div class="card-info">
        <h3>${item.name}</h3>
        <p class="description">${item.desc}</p>
        <p class="deep-dive">${item.dive}</p>
      </div>
      <div>
        <pre class="code-snippet"><code>${item.code}</code></pre>
        <div class="animation-sandbox" id="canvas-${item.id}">
          ${visualCanvasContent}
          <div class="trigger-hint">Trigger Phase</div>
        </div>
      </div>
    `;

    cardElement.addEventListener('click', () => {
      const wrapper = document.getElementById(`canvas-${item.id}`);
      const targetNode = item.isStagger ? wrapper : wrapper.querySelector('.box-target');
      item.action(targetNode);
    });

    containerGrid.appendChild(cardElement);
  });
});