# Joshua S — Cybersecurity Engineering & Systems Portfolio

Personal portfolio for **Joshua S**, a first-year B.Tech Computer Science & Cybersecurity undergraduate, built in a high-contrast Swiss Minimalist (International Typographic Style) aesthetic with Carbon Black (`#0A0A0A`), Off-White (`#F4F4F0`), and Electric Lime-Yellow (`#CCFF00`).

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Typography:** Inter + JetBrains Mono

---

## Highlights & Architecture

- **Swiss Kinetic Preloader & FLIP Morph** (`src/components/Preloader.tsx`): Registration crosshairs, `JS // 26` monogram, 3-stage boot sequence, ease-out `000%`–`100%` counter, and a `750ms cubic-bezier(0.76, 0, 0.24, 1)` geometric morph into the Hero portrait container.
- **Editorial Hero & Portrait** (`src/components/HeroBlock.tsx`): Two-column layout with staggered masked text reveals and a monochrome-to-color portrait frame (`profile.jpeg`).
- **Featured Project — CyHub** (`src/components/CyHubShowcase.tsx`): Two-column showcase detailing the two-sided cybersecurity learning platform, specialist escrow marketplace, and MSME intake workflow alongside a minimal security console preview.
- **Selected Work & Technical Spec Drawer** (`src/components/ProjectsIndex.tsx`, `src/components/ProjectDrawer.tsx`): Interactive project rows for *NetShield-IoT*, *Local AI Study & System Assistant*, and *Multi-Sensor Fire Alert & Smart Home Systems* opening a slide-over technical specification drawer.
- **Academic Timeline, Certifications & Foundations** (`src/components/AcademicAndSkills.tsx`):
  - **Education:** Karunya Institute of Technology and Sciences (B.Tech Cybersecurity), Jain Vidyalaya (Grade 12), Vallaba Vidyalaya (Grade 10) with monochrome-to-color institution badges (`karunya-logo.jpg`, `jain-logo.jpg`, `vallaba-logo.jpg`).
  - **Certifications:** Python Programming Certification (Kaggle) and Introduction to Internet of Things (Cisco Networking Academy).
  - **Technical Foundations:** C Programming, Python Scripting & Automation, SQL, TypeScript / React 19, Computer Networking Theory, Kali Linux & Windows Dual-Boot, ESP32 & Arduino IDE, Git & GitHub.
- **Direct Contact & Live IST Clock** (`src/components/FooterContact.tsx`): One-click email copy button and real-time `Asia/Kolkata` (`IST // UTC+05:30`) readout.

---

## Project Structure

```text
f:\portfolio
├── index.html
├── package.json
├── vite.config.ts
├── profile.jpeg
├── karunya-logo.jpg
├── jain-logo.jpg
├── vallaba-logo.jpg
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── index.css
    ├── data/
    │   └── portfolioData.ts
    ├── utils/
    │   └── smoothScroll.ts
    └── components/
        ├── Preloader.tsx
        ├── ScrollProgressBar.tsx
        ├── TopIndexBar.tsx
        ├── HeroBlock.tsx
        ├── CyHubShowcase.tsx
        ├── ProjectsIndex.tsx
        ├── ProjectDrawer.tsx
        ├── AcademicAndSkills.tsx
        ├── FooterContact.tsx
        ├── MaskedText.tsx
        ├── ClipWipe.tsx
        └── Reveal.tsx
```

---

## Running Locally

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```
