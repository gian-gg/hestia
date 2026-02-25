# Hestia Brand Guidelines

Hestia is a modern, transparent community aid platform. Our brand identity reflects warmth, energy, and unwavering trust.

## 1. Visual Aesthetics

Hestia's design language moves away from the clinical look of traditional donation platforms. Instead, it leans into a **vibrant, warm, and highly tactile** aesthetic. It feels alive and responsive, emphasizing the "momentum" of community action.

Key visual elements include:

- **Soft ambient glows:** Large, slow-moving radial gradients in the background give the platform a warm, atmospheric pulse.
- **Tactile textures:** A strategic use of SVG fractal noise (grain) overlaid on backgrounds and primary elements to add a grounded, physical feel.
- **Glassmorphism:** Use of bordered, semi-transparent backgrounds with background blur (e.g., `bg-background/85`, `backdrop-blur-sm`) to create depth and hierarchy without losing the ambient warmth behind it.

## 2. Color Palette

The core palette focuses on fiery, energetic tones offset by clean, stark neutrals for high readability and trust.

### Primary Gradient (The "Momentum" Gradient)

Used for the Hestia logo reveal, main CTA buttons, and key headlines to draw the eye and simulate energy.

- **Coral:** `#FF8C42`
- **Crimson:** `#FF3E3E`
- **Pink:** `#FF6B9D`
- _CSS Implementation:_ `linear-gradient(90deg, #FF8C42 0%, #FF3E3E 25%, #FF6B9D 50%, #FF8C42 75%, #FF3E3E 100%)`

### Trust Accents

- **Emerald:** `#10b981` — Used sparingly to denote verified actions, "Live" status, or 100% completion metrics.

### Ambient Background Glows

Used as large `radial-gradient` circles to bathe the page in subtle color.

- Warm Red: `rgba(255,122,122,0.24)`
- Orange: `rgba(255,186,120,0.22)`
- Soft Purple: `rgba(148,124,255,0.2)`
- Mint: `rgba(114,226,173,0.2)`

## 3. Typography

- **Primary Font:** `Poppins`
- **Weights used:** 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)
- **Styling:** Headings are typically bold (`font-bold`) with very tight tracking (`tracking-[-0.02em]`) and tight line height (`leading-[0.92]`) for a punchy, modern editorial feel. Small labels (caps) use wide tracking (`tracking-[0.16em]` or `tracking-wider`).

## 4. Logo & Animation

- **The Brand Name:** "Hestia"
- **The Mark:** A simple, solid primary-colored square (`h-2 w-2` or `h-3 w-3`) next to the text.
- **The Reveal:** Both the pre-loader and the navbar logo utilize a **liquid gradient sweep**. The text itself acts as a mask (`bg-clip-text text-transparent`) over an animated linear background gradient that loops continuously.

## 5. Voice & Tone

- **Keywords:** Transparent, Verified, Community, Real-time, Impact.
- **Tone:** Clear, inspiring, and direct. We don't speak in overly emotional appeals; we speak in terms of verifiable impact and shared momentum.
- **Examples:**
  - _Instead of:_ "Please donate to help those in need."
  - _Say:_ "Track every peso from donor to family — verified, transparent, and delivered in real time across your community."
