/* Scenario Motion Loops（scenario.com/explorations/motion-loops）對照：同一系列（@ai_yunon_ai 背景／図形 40 選）的 Canvas 12 秒無縫循環版，可下載單檔 HTML 做影片背景。只連結、不收錄程式碼（頁面未標示授權）。 */
const SCENARIO_BASE = 'https://www.scenario.com/explorations/motion-loops/';
const SCENARIO = {
"B09": {
"slug": "bg.perspective-floor",
"n": 1,
"name": "Perspective Floor",
"file": "code/bg-01-perspective-floor.html"
},
"B23": {
"slug": "bg.grid-tunnel",
"n": 2,
"name": "Grid Tunnel",
"file": "code/bg-02-grid-tunnel.html"
},
"B20": {
"slug": "bg.wave-mesh",
"n": 3,
"name": "Wave Ridges",
"file": "code/bg-03-wave-ridges.html"
},
"B10": {
"slug": "bg.infinite-zoom",
"n": 5,
"name": "Infinite Zoom",
"file": "code/bg-05-infinite-zoom.html"
},
"B13": {
"slug": "bg.iso-cubes",
"n": 7,
"name": "Isometric Cubes",
"file": "code/bg-07-isometric-cubes.html"
},
"B17": {
"slug": "bg.speed-lines",
"n": 9,
"name": "Speed Lines",
"file": "code/bg-09-speed-lines.html"
},
"B19": {
"slug": "bg.line-burst",
"n": 11,
"name": "Line Burst",
"file": "code/bg-11-line-burst.html"
},
"B22": {
"slug": "bg.stripe-twist",
"n": 13,
"name": "Stripe Twist",
"file": "code/bg-13-stripe-twist.html"
},
"B24": {
"slug": "bg.moire",
"n": 14,
"name": "Moiré",
"file": "code/bg-14-moire.html"
},
"B02": {
"slug": "bg.halftone-wave",
"n": 17,
"name": "Halftone Wave",
"file": "code/bg-17-halftone-wave.html"
},
"B01": {
"slug": "bg.halftone-bloom",
"n": 18,
"name": "Halftone Bloom",
"file": "code/bg-18-halftone-bloom.html"
},
"B05": {
"slug": "bg.phyllotaxis",
"n": 20,
"name": "Phyllotaxis",
"file": "code/bg-20-phyllotaxis.html"
},
"B06": {
"slug": "bg.orbit-dots",
"n": 24,
"name": "Orbit Dots",
"file": "code/bg-24-orbit-dots.html"
},
"B35": {
"slug": "bg.bauhaus-grid",
"n": 25,
"name": "Bauhaus Grid",
"file": "code/bg-25-bauhaus-grid.html"
},
"B15": {
"slug": "bg.truchet-flow",
"n": 26,
"name": "Truchet Flow",
"file": "code/bg-26-truchet-flow.html"
},
"B25": {
"slug": "bg.circle-pop",
"n": 27,
"name": "Circle Pop",
"file": "code/bg-27-circle-pop.html"
},
"B26": {
"slug": "bg.floating-shapes",
"n": 28,
"name": "Floating Shapes",
"file": "code/bg-28-floating-shapes.html"
},
"B29": {
"slug": "bg.kaleidoscope",
"n": 29,
"name": "Kaleidoscope",
"file": "code/bg-29-kaleidoscope.html"
},
"B27": {
"slug": "bg.shape-tunnel",
"n": 30,
"name": "Shape Tunnel",
"file": "code/bg-30-shape-tunnel.html"
},
"B30": {
"slug": "bg.confetti-fall",
"n": 31,
"name": "Confetti Fall",
"file": "code/bg-31-confetti-fall.html"
},
"B32": {
"slug": "bg.pinwheels",
"n": 32,
"name": "Pinwheels",
"file": "code/bg-32-pinwheels.html"
},
"B34": {
"slug": "bg.breathing-circle",
"n": 33,
"name": "Breathing Circle",
"file": "code/bg-33-breathing-circle.html"
},
"B33": {
"slug": "bg.split-panels",
"n": 34,
"name": "Split Panels",
"file": "code/bg-34-split-panels.html"
},
"B36": {
"slug": "bg.arc-rotation",
"n": 35,
"name": "Arc Rotation",
"file": "code/bg-35-arc-rotation.html"
},
"B37": {
"slug": "bg.sliding-stripes",
"n": 36,
"name": "Sliding Stripes",
"file": "code/bg-36-sliding-stripes.html"
},
"B40": {
"slug": "bg.nested-squares",
"n": 37,
"name": "Nested Squares",
"file": "code/bg-37-nested-squares.html"
},
"B31": {
"slug": "bg.soft-orbs",
"n": 38,
"name": "Soft Orbs",
"file": "code/bg-38-soft-orbs.html"
},
"B39": {
"slug": "bg.single-wave",
"n": 39,
"name": "Single Wave",
"file": "code/bg-39-single-wave.html"
},
"S11": {
"slug": "sh.circle-to-square",
"n": 1,
"name": "Circle to Square",
"file": "code/sh-01-circle-to-square.html"
},
"S09": {
"slug": "sh.shape-cycle",
"n": 2,
"name": "Shape Cycle",
"file": "code/sh-02-shape-cycle.html"
},
"S12": {
"slug": "sh.split-merge",
"n": 4,
"name": "Split & Merge",
"file": "code/sh-04-split-and-merge.html"
},
"S13": {
"slug": "sh.paper-fold",
"n": 5,
"name": "Paper Fold",
"file": "code/sh-05-paper-fold.html"
},
"S14": {
"slug": "sh.flip-tiles",
"n": 8,
"name": "Flip Tiles",
"file": "code/sh-08-flip-tiles.html"
},
"S03": {
"slug": "sh.bounce-drop",
"n": 9,
"name": "Bounce Drop",
"file": "code/sh-09-bounce-drop.html"
},
"S05": {
"slug": "sh.squash-stretch",
"n": 10,
"name": "Squash & Stretch",
"file": "code/sh-10-squash-and-stretch.html"
},
"S06": {
"slug": "sh.elastic-pop",
"n": 11,
"name": "Elastic Pop",
"file": "code/sh-11-elastic-pop.html"
},
"S08": {
"slug": "sh.pendulum",
"n": 12,
"name": "Newton's Cradle",
"file": "code/sh-12-newtons-cradle.html"
},
"S07": {
"slug": "sh.jelly-wobble",
"n": 13,
"name": "Jelly Wobble",
"file": "code/sh-13-jelly-wobble.html"
},
"S04": {
"slug": "sh.slide-through",
"n": 15,
"name": "Slide Through",
"file": "code/sh-15-slide-through.html"
},
"S20": {
"slug": "sh.confetti-burst",
"n": 17,
"name": "Confetti Burst",
"file": "code/sh-17-confetti-burst.html"
},
"S17": {
"slug": "sh.shape-explosion",
"n": 18,
"name": "Shape Explosion",
"file": "code/sh-18-shape-explosion.html"
},
"S19": {
"slug": "sh.bubble-pop",
"n": 20,
"name": "Bubble Pop",
"file": "code/sh-20-bubble-pop.html"
},
"S22": {
"slug": "sh.radial-fan",
"n": 22,
"name": "Radial Fan",
"file": "code/sh-22-radial-fan.html"
},
"S24": {
"slug": "sh.particle-orbit",
"n": 23,
"name": "Particle Orbit",
"file": "code/sh-23-particle-orbit.html"
},
"S23": {
"slug": "sh.spiral-out",
"n": 24,
"name": "Spiral Out",
"file": "code/sh-24-spiral-out.html"
},
"S31": {
"slug": "sh.domino-fall",
"n": 25,
"name": "Domino Fall",
"file": "code/sh-25-domino-fall.html"
},
"S29": {
"slug": "sh.wave-dots",
"n": 26,
"name": "Wave Dots",
"file": "code/sh-26-wave-dots.html"
},
"S30": {
"slug": "sh.grid-cascade",
"n": 27,
"name": "Grid Cascade",
"file": "code/sh-27-grid-cascade.html"
},
"S25": {
"slug": "sh.shape-parade",
"n": 29,
"name": "Shape Parade",
"file": "code/sh-29-shape-parade.html"
},
"S27": {
"slug": "sh.stack-up",
"n": 30,
"name": "Stack Up",
"file": "code/sh-30-stack-up.html"
},
"S32": {
"slug": "sh.stair-hop",
"n": 31,
"name": "Stair Hop",
"file": "code/sh-31-stair-hop.html"
},
"S33": {
"slug": "sh.squiggle-draw",
"n": 33,
"name": "Squiggle Draw",
"file": "code/sh-33-squiggle-draw.html"
},
"S34": {
"slug": "sh.circle-draw",
"n": 34,
"name": "Circle Draw",
"file": "code/sh-34-circle-draw.html"
},
"S40": {
"slug": "sh.check-draw",
"n": 35,
"name": "Check Draw",
"file": "code/sh-35-check-draw.html"
},
"S37": {
"slug": "sh.path-follow",
"n": 39,
"name": "Path Follow",
"file": "code/sh-39-path-follow.html"
},
"S38": {
"slug": "sh.spirograph",
"n": 38,
"name": "Spirograph",
"file": "code/sh-38-spirograph.html"
}
};
ENTRIES.forEach(e => { if (SCENARIO[e.id]) e.scenario = SCENARIO[e.id]; });
