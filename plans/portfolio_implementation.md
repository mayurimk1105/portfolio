# Implementation Plan: Personal Portfolio Website

This plan outlines the steps to build a minimal, efficient portfolio website for **Mayuri Kulkarni** using React, TypeScript, and Tailwind CSS, with automated deployment via GitHub Actions.

## Objective
Create a clean, single-page portfolio featuring a hero section with a profile photo, name, professional title, and social links.

## Key Files & Context
- `src/App.tsx`: Main application entry point.
- `src/components/Hero.tsx`: Main hero component.
- `src/index.css`: Tailwind CSS entry point.
- `vite.config.ts`: Project configuration.
- `.github/workflows/deploy.yml`: GitHub Actions workflow for deployment.

## Implementation Steps

### 1. Repository Setup
- Create `AGENTS.md` in the root directory with instructions for the agent.
- Create a `plans/` directory in the root and move this implementation plan there.

### 2. Project Initialization
- Initialize a new Vite project with React and TypeScript: `pnpm create vite . --template react-ts`.
- Install core dependencies: `pnpm add react react-dom lucide-react`.
- Install Tailwind CSS v4 and its Vite plugin: `pnpm add tailwindcss @tailwindcss/vite`.

### 3. Tailwind CSS Configuration
- Configure `vite.config.ts` to include the `@tailwindcss/vite` plugin.
- Add `@import "tailwindcss";` to `src/App.css` (or `index.css`).

### 4. Component Development
- **Hero Component (`src/components/Hero.tsx`):**
    - Small profile photo (using `https://github.com/mayurimk1105.png`).
    - Name: "Mayuri Kulkarni" (Large, bold).
    - Sub-hero: "Assistant Manager at VOIS" (Subtle color).
    - Social Links: LinkedIn and GitHub (using `lucide-react` icons).
- **App Component (`src/App.tsx`):**
    - Layout container with minimal padding and background.
    - Integration of the Hero component.

### 5. Deployment Setup (GitHub Actions)
- Update `vite.config.ts` to include the `base` path (e.g., `/portfolio/`).
- Create `.github/workflows/deploy.yml` with a standard Vite deployment workflow.
- Add instructions for enabling GitHub Pages in the repository settings.

### 6. Version Control
- Use conventional commits for all changes:
    - `feat: repository setup with AGENTS.md and plans directory`
    - `feat: initialize project with Vite, React, and Tailwind CSS`
    - `feat: implement hero section with social links`
    - `feat: add github actions for automated deployment`

## Verification & Testing
- Run locally using `pnpm dev` to verify design and links.
- Run `pnpm build` to ensure the production build succeeds.
- Verify that social links open in new tabs.

## GitHub Pages Setup Instructions
1. Push the code to a GitHub repository named `portfolio`.
2. Go to repository **Settings** > **Pages**.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.
4. The deployment will trigger automatically on every push to the `main` branch.
