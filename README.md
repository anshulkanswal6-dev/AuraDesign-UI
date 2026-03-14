# AuraDesign AI - Frontend

AuraDesign AI is a premium AI-powered website design optimization toolkit. This repository contains the frontend implementation built with React, Three.js, and Framer Motion.

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### 1. Prerequisites

Ensure you have **Node.js** (v18 or higher) and **npm** installed on your system.

### 2. Fork and Clone

1. **Fork** this repository to your own GitHub account.
2. Clone your forked repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/AuraDesign-AI.git
   cd AuraDesign-AI
   ```

### 3. Install Dependencies

Run the following command to install all necessary packages. We use the `--legacy-peer-deps` flag to ensure compatibility between React 19 and certain UI components.

```bash
npm install --legacy-peer-deps
```

If you need to install the specific core libraries manually:

```bash
# UI and Animations
npm install framer-motion lucide-react react-icons class-variance-authority clsx tailwind-merge --legacy-peer-deps

# 3D Components
npm install three @react-three/fiber @react-three/drei --legacy-peer-deps

# Radix UI Primities
npm install @radix-ui/react-dialog @radix-ui/react-tooltip @radix-ui/react-slot --legacy-peer-deps
```

### 4. Run the Development Server

Start the local development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 🛠️ Tech Stack & Dependencies

### Core Framework

- **React (v19)** - Frontend library
- **Vite (v8)** - Fast build tool and dev server
- **TypeScript** - Static typing

### Styling & UI

- **Tailwind CSS (v4)** - Utility-first CSS framework
- **Framer Motion** - Production-ready animations
- **Lucide React & React Icons** - Icon libraries
- **Radix UI** - Primitive UI components (Dialog, Slot, Tooltip)

### 3D Visuals

- **Three.js** - 3D engine
- **React Three Fiber** - React renderer for Three.js
- **React Three Drei** - Useful helpers for Three.js

---

## 🔧 GitHub Workflow for Collaborators

If you are forking this repo to add features:

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "Describe your feature"
   ```
2. **Push to your fork**:
   ```bash
   git push origin main
   ```
3. **Open a Pull Request** on the original repository.

---

## 📂 Project Structure

- `src/components/` - Reusable UI components (Hero, Navbar, About, etc.)
- `src/pages/` - Main page layouts
- `src/styles/` - Global CSS and Tailwind configurations
- `public/` - Static assets (Logos, Images)

## 🤝 Connecting the Backend

If you are the backend developer:

- The main interaction point for the AI is currently in `src/components/Hero.tsx`.
- You can integrate your API endpoints into the "Try Now" button handler or create a new service layer in `src/services/`.
- Ensure CORS is handled on the backend to allow requests from `http://localhost:5173`.

## 📜 License

Private - All Rights Reserved.
