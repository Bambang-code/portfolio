# Bambang Herlambang — Personal Portfolio

Static portfolio website highlighting **Software Engineering, Web Services, AI, and Data Science** projects. Built with zero-dependency HTML, CSS, and JavaScript (dark/light mode, interactive project filters, and case study modals).

## Quick Preview Locally

Open `index.html` directly in your browser, or run a local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize Before Deploying

1. **Email & LinkedIn:** In `index.html`, update `data-email="your.email@example.com"` on `#copyEmailBtn` (and optionally add your LinkedIn URL next to the GitHub button).
2. **Project Links:** In `script.js`, edit the `PROJECTS` array to add live demo URLs, screenshots, or additional public repositories.

## Deploy (Free)

- **GitHub Pages (Recommended):** Push this folder to a Public repo named `Bambang-code.github.io` (after GitHub's temporary repo-creation cooldown resets) → automatically live at `https://bambang-code.github.io`.
- **Vercel / Netlify:** Drag-and-drop or connect the repo; no build command needed (publish directory: `.`).
