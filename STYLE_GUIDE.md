# Style Guide: "Light & Airy"

This guide defines the visual language for the **Celebrate AnyDay** Light & Airy theme.

## 1. Core Principles
*   **Cleanliness:** White space is active. No clutter.
*   **Softness:** Shadows are diffused (large blur, low opacity). Borders are subtle.
*   **Vibrancy:** Access colors are bright and joyful but used sparingly against the white.

## 2. Color Palette

### Base
*   **Background:** `#FFFFFF` (White)
*   **Surface (Cards):** `#FFFFFF` with slight transparency `rgba(255,255,255, 0.8)` + Backdrop Blur.
*   **Text Main:** `#1A1A1A` (Soft Black)
*   **Text Muted:** `#6B7280` (Gray-500)

### Accents (The "Joy" Factors)
*   **Primary (Brand):** `hsl(250, 95%, 65%)` (Soft Electric Purple)
*   **Secondary (Warmth):** `hsl(32, 95%, 60%)` (Golden Orange)
*   **Tertiary (Fresh):** `hsl(160, 80%, 40%)` (Minty Teal)

## 3. Typography

### Headings: *Clash Display* (or *Outfit* depending on availability)
Bold, stylish, slightly playful.
*   `font-display`
*   **H1:** 64px / Tight tracking / -2% ls
*   **H2:** 48px / Tight tracking / -1% ls

### Body: *Plus Jakarta Sans*
Clean, geometric, highly legible.
*   `font-sans`
*   **Body:** 16px / 160% line-height

## 4. Effects

### Shadows
*   **Floating:** `0 20px 40px -15px rgba(120, 100, 255, 0.15)` (Purple tinted shadow)
*   **Card:** `0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)`

### Glassmorphism
*   `backdrop-filter: blur(12px)`
*   `background: rgba(255, 255, 255, 0.7)`
*   `border: 1px solid rgba(255, 255, 255, 0.5)`

## 5. Components

### Buttons
*   **Primary:** Full gradient bg (Purple -> Pink), white text, rounded-full.
*   **Secondary:** White bg, gray border, dark text, rounded-full, hover: soft gray bg.
