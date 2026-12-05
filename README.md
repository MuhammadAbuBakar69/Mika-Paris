# Mika Paris • Skincare — "Your Skin Breathe" Design System

An award-winning, luxury editorial skincare e-commerce website inspired by contemporary high-fashion organic beauty design (as featured in the showcase video).

---

## 🌟 Key Features & Design Sections

1. **Top Presentation Switcher**:
   - **Full Web View**: Standard full-width production e-commerce layout.
   - **Video Mockup View**: Recreates the floating 3D browser frame on the warm olive-green studio canvas (`#6D725A`), identical to the showcase video presentation.

2. **Refined Editorial Header**:
   - Minimalist `SKINCARE • MIKA PARIS` logo.
   - Floating segmented pill navigation: `Shop`, `Products`, `Facial Kits`, `About us`.
   - Utility triggers: Instant live product Search, Wishlist modal view & counter, and Slide-out Cart with dynamic badge counter.

3. **Hero Section ("Your Skin Breathe")**:
   - Grand editorial serif display headline.
   - Pill CTA button (`Shop Now`) with circular arrow button `↗` and hand-drawn organic scribble doodle accent.
   - **Interactive Bento Grid**:
     - *Pastel Blush Card*: "Best Selling Products" + quick action link.
     - *Social Proof Card*: Overlapping client avatar portraits + "Learn More".
     - *Metrics Card*: `5.2K` 5-star verified client reviews.
     - *Brand Geometry Card*: Connected organic wireframe capsule loop motif.
   - Large rounded portrait card featuring radiant glowing skin with floating action badge.

4. **Section 2: "Shop By Categories"**:
   - Centered editorial title with an animated rotating circular badge: `• NATURAL INGREDIENTS • ORGANIC BEAUTY •`.
   - Pill-grid geometric background pattern.
   - 4 category cards (*Active Face Washes*, *Bio-Active Serums*, *Scrubs & Enzyme Masks*, *SPF 30 & Body Care*) with interactive sliding carousel controls that filter and jump to the catalog.

5. **Section 3: "Take Look at New Products" & Signature Facial Kits**:
   - Two-tone split editorial headline + "See All" pill button.
   - Interactive category filter tabs: `All Collection (26)`, `Serums (8)`, `Face Wash & Cleansers (6)`, `Masks & Scrubs (6)`, `Body & SPF 30 (6)`.
   - Proportion-matched studio framing (`3:4` for Serums, `1:1` for Cleansers/Masks/Body, `10:7` for wide 4-Step and 5-Step Signature Facial Kits) displaying all 28 Mika Paris product assets in `img/`.
   - Product cards featuring:
     - Wishlist heart toggle with interactive counters.
     - "Quick View" modal dialog with uncropped studio framing, key benefits, and skin profile.
     - "Add to Cart" pill button.
     - Quick-jump category dots at the bottom.

6. **Section 4: "The Health of Your Body"**:
   - "100% Organic Products" highlight with connected capsule symbol.
   - Central circular porthole window framed by a continuous rotating typographic ring: `GET IN TOUCH • GET IN TOUCH •`.
   - Dual arched pill bottle cutouts with hand-drawn 'W' accent squiggle.

7. **Section 5: Kinetic Marquee Ribbon**:
   - Dual infinite-scrolling ribbons with alternating bold black and outline typography and capsule icons.

8. **Section 6: Luxury Editorial Dark Footer**:
   - Smooth curved transition into deep obsidian black (`#0D0D0F`).
   - Back-to-top floating pill button.
   - Mission statement, social channels, multi-column navigation links, and newsletter pill input with interactive validation.

9. **Interactive E-Commerce State**:
   - **Slide-out Cart Drawer** with quantity stepper (`+` / `-`), remove items, dynamic subtotal calculation, and a real-time **Free Shipping Progress Bar** (unlocks at $100).
   - **Native `<dialog>` Quick View Modal**.
   - **Interactive Wishlist** tracking.
   - **Search Overlay Modal**.
   - **Toast Notifications** for all user actions.

---

## 🚀 How to Run & View

You can open `index.html` directly in any modern web browser:

1. Double-click [index.html](file:///c:/Users/Muhammad%20Abu%20Bakar/Documents/mika%20paris%20main/index.html) in Windows File Explorer.
2. Or run a local HTTP server:
   ```powershell
   npx serve .
   # or
   python -m http.server 8000
   ```
   and navigate to `http://localhost:8000`.

---

## 🎨 Technology Stack
- **HTML5**: Semantic tags, Accessible `<dialog>`, SVG path text rendering.
- **CSS3**: Modern CSS Variables, CSS Grid, Flexbox, Keyframe Animations, Backdrop Filter Blur.
- **JavaScript (ES6+)**: Modular state management, dynamic DOM rendering, cart calculations.

