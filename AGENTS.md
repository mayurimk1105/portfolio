# Agent Instructions

This repository contains the personal portfolio of Mayuri Kulkarni.

## Development Guidelines
- **Package Manager:** Use `pnpm` exclusively.
- **Node.js:** Managed via `mise` (v22.15).
- **Commits:** Follow conventional commits (e.g., `feat:`, `fix:`, `chore:`).
- **Styling:** Use Tailwind CSS v4 with the Vite plugin.
- **Components:** Maintain a clean, minimal design with functional components in TypeScript.

## Deployment
- Deployment is automated via GitHub Actions to GitHub Pages.
- The `base` path in `vite.config.ts` should match the repository name if it's not a custom domain.

## Testing / Verification
- **Browser Verification:** Always use Chrome DevTools MCP tools (`new_page`, `take_screenshot`, `emulate`, etc.) to visually verify code changes in the browser, ensuring correct rendering and responsiveness across both desktop and mobile views.
