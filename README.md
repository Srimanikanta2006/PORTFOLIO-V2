# 🎨 P SRIMANIKANTA Portfolio v2.0

> An interactive 3D personal portfolio showcase built to highlight developer journey, projects, and technical skills.

Checkout the live version at **[psmkhere.vercel.app](https://psmkhere.vercel.app/)**!

---

## ✨ Highlights

* 🌌 **3D Interactive Experience**: Immersive 3D scenes created using Three.js and React Three Fiber.
* ⚡ **Next.js & React Core**: High performance, routing, and modern React design patterns.
* 🎬 **GSAP Animations**: Smooth, high-fidelity UI animations and page transition timelines.
* 🎛️ **Zustand State Management**: Lightweight, fast client state management.
* 📱 **Tailwind CSS Styling**: Responsive utility-first responsive styling framework.

---

## 🛠️ Tech Stack

* **Framework**: Next.js 15.3.9
* **Library**: React 18.3.1
* **3D Engine**: React Three Fiber (`@react-three/fiber`) & Three.js
* **3D Helpers**: `@react-three/drei`
* **Animations**: GreenSock Animation Platform (`gsap` & `@gsap/react`)
* **State Management**: Zustand
* **Styling**: Tailwind CSS
* **Formatting & Linting**: ESLint, Husky, lint-staged

---

## 🚀 Getting Started

Follow these steps to launch the Interactive 3D Portfolio on your local environment:

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) and **npm** installed.

### Installation

1. Navigate to the project directory:
   ```bash
   cd krishna-portfolio
   ```

2. Install the node packages:
   ```bash
   npm install
   ```

### Running Locally

To spin up the local development server:

```bash
npm run dev
```

* Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the application.

### Building for Production

To create an optimized production build of the Next.js app:

```bash
npm run build
npm start
```

---

## 📂 Directory Layout

```
krishna-portfolio/
 ├── app/                   # Next.js App Router directories
 │    ├── components/       # UI Components & 3D canvases
 │    │    ├── common/      # Loaders, wrappers & canvas wrappers
 │    │    ├── experience/  # Grid showcase, custom structures & projects
 │    │    ├── footer/      # Landing footer and social channels
 │    │    ├── hero/        # Interactive Hero Canvas sections
 │    │    └── models/      # 3D assets and three.js GLTF loaders
 │    ├── constants/        # static texts, routes, project data
 │    ├── stores/           # Zustand client state management hooks
 │    ├── types/            # TypeScript schemas & global types
 │    ├── globals.css       # Tailwind configuration & global styles
 │    ├── layout.tsx        # Base page skeleton
 │    └── page.tsx          # Homepage layout assembler
 ├── public/                # Static 3D models (GLTF/GLB), images, fonts
 ├── tsconfig.json          # TypeScript configurations
 ├── next.config.ts         # Next.js router configurations
 ├── tailwind.config.ts     # Tailwind theme configurations
 └── package.json           # Dependecy scripts & packages
```

---

> [!TIP]
> This application relies heavily on WebGL and WebGL2. Ensure your local browser environment has hardware acceleration enabled for optimal 3D rendering performance.
