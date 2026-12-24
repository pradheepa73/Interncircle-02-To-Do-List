
<div align="center">

# tasks. — 3D Study & Work Planner

**A colorful, responsive to-do list for school, college and working professionals — with Science, Social, Maths, Coding and Work categories, live progress tracking, localStorage persistence, confetti celebrations and pure CSS 3D effects.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=GitHub%20Pages&logoColor=white)](https://pages.github.com/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-ff7350?style=for-the-badge)](https://pradheepa73.github.io/Interncircle-02-To-Do-List/)
[![License](https://img.shields.io/badge/License-MIT-34d399?style=for-the-badge)](LICENSE)
[![Accessibility](https://img.shields.io/badge/WCAG-AA_Compliant-22d3ee?style=for-the-badge)](https://www.w3.org/WAI/WCAG2AA-Conformance)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Live Demo](#live-demo)
- [Features](#features)
- [Subjects & Audience Modes](#subjects--audience-modes)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Design Decisions](#design-decisions)
- [Error Handling & Data Safety](#error-handling--data-safety)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Roadmap](#roadmap)
- [Author](#author)
- [License](#license)

---

## Overview

**tasks.** is an interactive to-do list built as **InternCircle Fullstack Web Development — Project 02**.

Unlike a basic to-do list, it is designed around **real study and work workflows**:

- Organise tasks under **5 subject categories**: Science, Social, Maths, Coding and Work
- Switch between **School / College / Work** modes (changes the tone and input placeholder)
- Filter by **status** (All / Active / Completed) and by **subject**
- Track completion with a **live progress ring**, **stats strip**, and **subject breakdown bars**
- Celebrate completed tasks with a **canvas confetti burst**
- Save everything in **localStorage** so tasks, selected subject, and mode survive reloads

All UI is built with **semantic HTML5, modern CSS and vanilla JavaScript** — no frameworks, no build step, no dependencies.

---

## Live Demo

> **https://pradheepa73.github.io/Interncircle-02-To-Do-List/**

Hosted on **GitHub Pages**.

---

## Features

<table>
<tr>
<td width="50%">

### Task Management
- Add tasks with Enter or the Add button
- Complete / uncomplete with a 3D coin-flip checkbox
- Delete individual tasks
- Clear all completed tasks
- Filter by status: All · Active · Completed
- Filter by subject chips (with live counts)
- Separate empty messages for each filter

</td>
<td width="50%">

### Live Insights
- SVG **progress ring** with gradient stroke
- **"X of Y done"** detail line
- **Stats strip** showing task counts per subject
- **By subject** horizontal bars in the sidebar
- Daily rotating **tip card**
- Live **footer task counter**

</td>
</tr>
<tr>
<td width="50%">

### Visual & 3D Effects
- Multi-colour ambient 3D scene:
  - 4 animated cubes (violet, coral, cyan, amber)
  - 2 spinning diamonds
  - 3D pyramid
  - Tilted rings, floating orbs, glass shards
  - Perspective floor + wall grids
- Pointer parallax across the 3D scene
- 3D tilt on task cards, composer and sidebar cards
- Tilted 3D progress ring
- Extruded hero typography

</td>
<td width="50%">

### Playful Micro-interactions
- Canvas **confetti burst** on every completion
- Confetti when clearing completed tasks
- Spring/bounce animations on buttons, pills and cards
- Animated 3D empty-state illustration
- 3D coin-flip check animation
- Glowing subject-coloured focus states

</td>
</tr>
<tr>
<td width="50%">

### Persistence
- Tasks saved to `localStorage` (`interncircle02.tasks`)
- Last selected subject saved (`interncircle02.category`)
- Last selected audience mode saved (`interncircle02.stage`)
- Safe load: validates every task object before using it

</td>
<td width="50%">

### Accessibility & Safety
- Semantic landmarks and real `<button>` elements
- `aria-pressed` on filter / subject / mode toggles
- `aria-live="polite"` status and counters
- Visible `:focus-visible` outlines
- Full `prefers-reduced-motion` support
- User text rendered with `textContent` only (XSS-safe)

</td>
</tr>
</table>

---

## Subjects & Audience Modes

| Subject | Accent Colour | Icon |
| :--- | :--- | :--- |
| **Science** | Teal `#1de9cd` | Atom |
| **Social** | Gold `#ffd11a` | Globe |
| **Maths** | Sky `#2ccaff` | Sigma |
| **Coding** | Violet `#c29aff` | Code brackets |
| **Work** | Rose `#ff5c92` | Briefcase |

**Audience modes** (top-right switcher):

| Mode | Tagline | Placeholder |
| :--- | :--- | :--- |
| **School** | Homework, revision and reminders... | `e.g. Revise chapter 5` |
| **College** | Assignments, labs and deadlines... | `e.g. Submit lab report` |
| **Work** | Tasks, follow-ups and reminders... | `e.g. Send weekly status update` |

---

## Tech Stack

| Layer | Technology | Notes |
| :---: | :--- | :--- |
| **Markup** | HTML5 (semantic) | `header`, `main`, `aside`, `section`, `form`, `footer` |
| **Styling** | CSS3 | Custom properties, Grid, Flexbox, 3D transforms, `@keyframes` |
| **Scripting** | Vanilla JS (ES2020) | DOM creation, `localStorage`, Canvas 2D, pointer events |
| **Graphics** | Inline SVG + Canvas | Subject icons, progress ring, empty-state art, confetti |
| **Fonts** | Google Fonts | Fraunces, Inter, JetBrains Mono |
| **Hosting** | GitHub Pages | Static site |

**Zero dependencies.** No frameworks, no npm, no bundler.

---

## Project Structure

```text
Interncircle-02-To-Do-List/
|-- index.html      # Page structure and SVG icons
|-- style.css       # Design system, subject themes, 3D scene, responsive rules
|-- app.js          # State, localStorage, rendering, confetti, parallax, tilt
|-- README.md
`-- LICENSE
```

---

## Getting Started

### Run locally

```bash
# 1. Clone the repo
git clone https://github.com/pradheepa73/Interncircle-02-To-Do-List.git
cd Interncircle-02-To-Do-List

# 2. Open index.html in a browser
# Option A: double-click index.html
# Option B: VS Code -> right-click index.html -> Open with Live Server
```

No install step, no build, no API keys.

---

## Design Decisions

### 1. Subject-driven colour tokens

Every category sets CSS custom properties (`--c`, `--c-soft`, `--c-glow`, `--c-deep`) on `[data-cat="..."]`. The composer focus ring, Add button, task stripe, checkbox, subject pill, stat pill, filter chip, breakdown bar, and confetti burst all inherit the active subject colour automatically — no per-category CSS duplication.

### 2. Safe `localStorage` loading

Tasks are parsed inside `try/catch` and validated field-by-field (`id: number`, `text: string`, `done: boolean`). Unknown or missing categories fall back to `"work"`. Corrupted or partial data can never crash the app.

### 3. Local 3D contexts (performance-safe)

Instead of putting `perspective` and `preserve-3d` on a single full-screen fixed layer (which can cause GPU blanking on Windows), each 3D object uses its own local `perspective()` inside its animation, while `.ambient` is isolated with `contain: layout paint`. Pointer parallax uses lightweight `translate3d` on `--px` / `--py`.

### 4. Progressive enhancement

- Without JS: form and page still render cleanly
- With `prefers-reduced-motion: reduce`: all animations and 3D transforms are disabled
- On touch devices: card tilt is skipped, delete buttons are always visible
- Canvas confetti is skipped entirely in reduced-motion mode

---

## Error Handling & Data Safety

- **Empty input** -> trimmed and ignored
- **Corrupt `localStorage`** -> `try/catch` + schema validation; falls back to `[]`
- **Storage full / disabled** -> `localStorage.setItem` wrapped in `try/catch`
- **Invalid filter state** -> if the active subject filter has no remaining tasks, it resets to `"all"`
- **XSS protection** -> all user-supplied text is rendered with `textContent`, never `innerHTML`

---

## Accessibility

| Criterion | Implementation |
| :--- | :--- |
| Semantic HTML | `header`, `main`, `aside`, `section`, `footer` |
| Keyboard navigation | All controls are native `<button>` / `<input>` |
| Toggle state | `aria-pressed` on filters, subjects and audience modes |
| Live regions | `role="status"` + `aria-live="polite"` on empty messages and counters |
| Focus visibility | `:focus-visible` outlines |
| Motion preferences | `prefers-reduced-motion` disables animation + parallax + confetti |
| Colour contrast | Text >= 4.5:1 on dark surfaces |
| Touch targets | Buttons >= 36–44px |

---

## Browser Support

| Browser | Version | Status |
| :--- | :---: | :---: |
| Chrome | 90+ | Tested |
| Edge | 90+ | Tested |
| Firefox | 88+ | Tested |
| Safari | 14+ | Tested |
| Mobile Chrome / Safari | modern | Tested |

Older browsers without `backdrop-filter` or 3D transforms still get a fully usable flat interface.

---

## Roadmap

- [x] Add / complete / delete tasks
- [x] All · Active · Completed filters
- [x] Subject categories (Science, Social, Maths, Coding, Work)
- [x] School / College / Work modes
- [x] Progress ring + subject breakdown + stats strip
- [x] `localStorage` persistence with schema validation
- [x] 3D ambient scene, pointer parallax, card tilt
- [x] Confetti on task completion
- [x] `prefers-reduced-motion` support
- [ ] Optional: edit task text inline
- [ ] Optional: drag to reorder
- [ ] Optional: export / import JSON backup

---

## Author

**Pradheepa M**  
B.Sc. Computer Science with Cybersecurity  
InternCircle Fullstack Web Development — Project 02

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/pradheepa-m-051728372)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/pradheepa73)
[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:pradheepa378@gmail.com)

---

## License

Open source under the [MIT License](LICENSE).

---

<div align="center">

**If you found this useful, consider giving it a star!**

</div>
```
