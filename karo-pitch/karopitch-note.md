# Karo Pitch Landing Page Demo - Design Note

## Approach & AI Tools Used
This demo landing page was designed and generated using **Antigravity (Google DeepMind's Advanced Agentic Coding Assistant)**. 

The process involved:
1. **Requirements Analysis**: Parsing the assignment brief to understand the target audience (Bharat founders, MSMEs, D2C) and the platform's core mission.
2. **Design System & Architecture**: Building a React + Vite application with a custom, premium CSS design system. I opted against using off-the-shelf templates to ensure maximum control over the "investor-focused" aesthetic.
3. **Component Generation**: Systematically creating modular React components (Hero, About, How It Works, Categories, Investors, Startups) utilizing modern glassmorphism, gradient accents, and subtle CSS animations.
4. **Iterative Refinement**: Polishing the typography (Google Inter font) and ensuring responsive grid layouts for mobile compatibility.

## Design Decisions
- **Color Palette**: A very deep, rich dark mode (`#050505`) was chosen to convey a premium, exclusive, "closed-room investor pitch" vibe. Accent gradients using Indigo and Pink bring a modern tech edge.
- **Glassmorphism**: Used strategically on cards and navigation to create depth without cluttering the visual hierarchy.
- **Micro-Animations**: Added subtle hover lift effects and fade-in-up entrance animations to make the page feel dynamic and alive, which is crucial for modern startup landing pages.
- **Content Hierarchy**: The page flows logically from a strong value proposition (Hero) -> Mission (About) -> Mechanism (How It Works) -> Audience (Who Can Apply) -> Validation (Investors & Startups) -> Action (Footer CTA).

## Running the Application
To view the site locally:
1. Ensure Node.js is installed.
2. Navigate to the `karo-pitch` directory.
3. Run `npm install` followed by `npm run dev`.
4. Open the provided `localhost` URL in your browser.
