@import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Caveat:wght@500;700&family=Cinzel+Decorative:wght@700&family=Comfortaa:wght@400;700&family=Great+Vibes&family=Herr+Von+Muellerhoff&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400..700;1,400..700&family=Space+Grotesk:wght@400;500;600;700&family=Syncopate:wght@700&family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  --font-dreamy: "Playfair Display", serif;
  --font-summer: "Caveat", cursive;
  --font-comfortaa: "Comfortaa", cursive;
  --font-syne: "Syne", sans-serif;
  --font-syncopate: "Syncopate", sans-serif;
  --font-romantic: "Great Vibes", cursive;
  --font-wedding: "Alex Brush", cursive;
  --font-wedding-alt: "Herr Von Muellerhoff", cursive;
  --font-monogram: "Cinzel Decorative", serif;
}

.text-shadow-cinematic {
  text-shadow: 0 2px 4px rgba(0, 0, 0, 1), 0 4px 12px rgba(0, 0, 0, 0.95), 0 8px 32px rgba(0, 0, 0, 0.9);
}

.text-shadow-glow-red {
  text-shadow: 0 2px 4px rgba(0, 0, 0, 1), 0 4px 12px rgba(0, 0, 0, 0.95), 0 8px 32px rgba(0, 0, 0, 0.9);
}

.text-shadow-glow-yellow {
  text-shadow: 0 2px 4px rgba(0, 0, 0, 1), 0 4px 12px rgba(0, 0, 0, 0.95), 0 8px 32px rgba(0, 0, 0, 0.9);
}

.focus-css-1 {
  border-color: #000000 !important;
  color: #e5ce2b !important;
  background-image: none !important;
  background-clip: unset !important;
  -webkit-background-clip: unset !important;
  -webkit-text-fill-color: unset !important;
  font-family: 'Space Grotesk', sans-serif !important;
}

.focus-css-2 {
  color: #008bff !important;
  background-image: none !important;
  background-clip: unset !important;
  -webkit-background-clip: unset !important;
  -webkit-text-fill-color: unset !important;
}

.focus-css-3 {
  border-color: #000000 !important;
}

.focus-css-5 {
  color: #e60c0c !important;
  font-family: 'Space Grotesk', sans-serif !important;
  background-image: none !important;
  background-clip: unset !important;
  -webkit-background-clip: unset !important;
  -webkit-text-fill-color: unset !important;
}

.focus-css-6 {
  font-family: 'Space Grotesk', sans-serif !important;
}

.focus-css-7 {
  text-decoration-line: none !important;
  text-decoration: none !important;
}

.focus-css-10 {
  color: #ffff00 !important;
  background-image: none !important;
  background-clip: unset !important;
  -webkit-background-clip: unset !important;
  -webkit-text-fill-color: unset !important;
}

/* Custom premium cursive glowing text style with white-silver-pink gradient and dropshadow glow */
.glow-cursive-premium {
  font-family: "Caveat", cursive;
  background: linear-gradient(135deg, #ffffff 0%, #cbd5e1 55%, #f43f5e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 0 12px rgba(244, 63, 94, 0.75)) drop-shadow(0 0 3px rgba(255, 255, 255, 0.9));
}

/* Custom premium cursive glowing text style with golden-white gradient and shadow behind */
.glow-cursive-golden-white {
  font-family: "Caveat", cursive;
  background: linear-gradient(135deg, #ffffff 0%, #fef08a 40%, #eab308 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 15px rgba(234, 179, 8, 0.45));
}

/* Custom premium cursive glowing text style with red gradient and shadow behind */
.glow-cursive-red-gradient {
  font-family: "Caveat", cursive;
  background: linear-gradient(135deg, #ffffff 0%, #fca5a5 35%, #ef4444 70%, #991b1b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 15px rgba(239, 68, 68, 0.45));
}

/* Custom premium cursive glowing text style with blue gradient and shadow behind */
.glow-cursive-blue-gradient {
  font-family: "Caveat", cursive;
  background: linear-gradient(135deg, #ffffff 0%, #93c5fd 35%, #3b82f6 70%, #1e3a8a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.95)) drop-shadow(0 0 15px rgba(59, 130, 246, 0.45));
}

/* GlareHover styles */
.glare-hover {
  width: var(--gh-width);
  height: var(--gh-height);
  background: var(--gh-bg);
  border-radius: var(--gh-br);
  border: 1px solid var(--gh-border);
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.glare-hover::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    var(--gh-angle),
    hsla(0, 0%, 0%, 0) 60%,
    var(--gh-rgba) 70%,
    hsla(0, 0%, 0%, 0),
    hsla(0, 0%, 0%, 0) 100%
  );
  transition: var(--gh-duration) ease;
  background-size:
    var(--gh-size) var(--gh-size),
    100% 100%;
  background-repeat: no-repeat;
  background-position:
    -100% -100%,
    0 0;
  pointer-events: none;
}

.glare-hover:hover {
  cursor: pointer;
}

.glare-hover:hover::before {
  background-position:
    100% 100%,
    0 0;
}

.glare-hover--play-once::before {
  transition: none;
}

.glare-hover--play-once:hover::before {
  transition: var(--gh-duration) ease;
  background-position:
    100% 100%,
    0 0;
}

.shiny-text {
  display: inline-block;
}

@keyframes goldenGlowPulse {
  0% {
    box-shadow: 0 0 12px rgba(234, 179, 8, 0.15), 0 25px 60px rgba(0, 0, 0, 0.8), inset 0 0 10px rgba(234, 179, 8, 0.08);
    border-color: rgba(234, 179, 8, 0.2);
  }
  100% {
    box-shadow: 0 0 25px rgba(234, 179, 8, 0.45), 0 25px 60px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(234, 179, 8, 0.22);
    border-color: rgba(234, 179, 8, 0.5);
  }
}

.animate-glow-gold-pulse {
  animation: goldenGlowPulse 2.2s ease-in-out infinite alternate;
}





