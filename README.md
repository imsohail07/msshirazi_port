# MS | Data Engineering & AI Portfolio

An interactive, high-performance web portfolio designed to showcase advanced projects in Machine Learning, Data Engineering, and Full-Stack Development. Engineered with a component-driven architecture, the application prioritizes rendering speed, responsive structural integrity, and professional-grade 3D visualizations.

## Technical Architecture

- **Core Framework**: React 19 (via Vite)
- **Styling Framework**: Tailwind CSS 4.2
- **Animation Engines**: Framer Motion & GSAP (ScrollTrigger)
- **3D Rendering**: Three.js (`@react-three/fiber` & `@react-three/drei`)
- **Service Integrations**: EmailJS for asynchronous contact form telemetry

## Core Components

- **3D Data Helix**: A custom programmatic generation of a double-helix geometry, featuring emissive node materials and dynamic floating text labels to visually represent code as the fundamental building block of intelligence.
- **Bento Constraints**: Projects and achievements are structured using dynamic grid logic, ensuring structural boundaries are maintained effectively across varying viewport resolutions.
- **Continuous Marquee System**: Hardware-accelerated structural carousels presenting technical proficiencies with subtle linear edge masking.

## Local Environment Setup

To initialize the development server locally, verify Node.js is installed and execute the following:

```bash
# Install application dependencies
npm install

# Instanciate local development environment
npm run dev
```

The application will default to mounting on `http://localhost:5173`.

## Production Build Processing

To generate an optimized, minified bundle for remote deployment:

```bash
npm run build
```

This procedure ensures assets are appropriately chunked for static delivery mechanisms.

---

*Engineered by Mohammed Sohail Shirazi.*
