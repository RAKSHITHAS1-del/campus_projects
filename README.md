# Student Projects Website (HTML + CSS + JS)

A lightweight, modern, and responsive template to list and sell final-year projects to degree students.
No frameworks required; runs with plain HTML/CSS/JS. Works from any static host (Vercel, Netlify, GitHub Pages).

## Features
- Home page with hero, search CTA, popular domains, highlights.
- Projects page with live search, category filter, and price sorting (client-side).
- Project detail page pulls data by `?id=...` query string.
- About and Contact pages.
- Sticky header, mobile menu, dark mode toggle, smooth animations.
- Pure JS data source (`data/projects.js`) so it runs from `file://` without a server.

## Quick Start
1. Unzip and open `index.html` in your browser.
2. To edit projects, open `data/projects.js` and modify `window.PROJECTS`.
3. For local development with live reload, use VS Code + Live Server (optional).

## File Structure
- index.html
- projects.html
- project.html
- about.html
- contact.html
- styles.css
- script.js
- data/projects.js
