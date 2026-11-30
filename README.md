# SMIU Events Portal

**Sindh Madressatul Islam University – Student Events Hub**
Managed by the Student Affairs Office, Karachi.

---

## 📌 Project Overview

A complete, production-ready, multi-page static website for the SMIU Events Portal. Built using strictly **HTML5, CSS3, Bootstrap 5.3.3, Bootstrap Icons, and Vanilla JavaScript** — no backend, build tools, or frameworks required.

---

## 👨‍💻 Team Members

| Name | Roll Number | GitHub | Responsibility |
|------|-------------|--------|----------------|
| Ahmed Ali Hassan | BSE-22S-001 | [@ahmed-ali-dev](https://github.com/ahmed-ali-dev) | Lead UI/UX & Homepage / Event Details |
| Fatima Raza Khan | BSE-22S-002 | [@fatima-raza](https://github.com/fatima-raza) | Events Filtering & JavaScript Logic |
| Muhammad Bilal | BSE-22S-003 | [@m-bilal-dev](https://github.com/m-bilal-dev) | Societies, Forms & Quality Assurance |

> **Note:** Update the names, roll numbers, and GitHub usernames above (and in `contact.html`) with your actual team details before submission.

---

## 🗂️ Folder Structure

```
smiu-events-portal/
├── index.html            # Home page
├── events.html           # All events with filter/search
├── event-details.html    # Single event detail view (dynamic via ?id=)
├── societies.html        # Student societies with join modal
├── register.html         # Main event registration form
├── contact.html          # Contact info, map & team section
├── css/
│   └── style.css         # All custom styles (25+ rules beyond Bootstrap)
├── js/
│   ├── main.js           # Navbar, scroll, UI helpers
│   ├── events.js         # Event data array, rendering, filters, detail loader
│   └── forms.js          # Unified client-side form validation
└── images/
    ├── events/           # (Optional) Local event images fallback
    ├── societies/        # (Optional) Local society images fallback
    └── team/             # (Optional) Team member portraits
```

---

## 🚀 How to Run

### Option 1 – VS Code Live Server (Recommended)
1. Open the `smiu-events-portal/` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click `index.html` → **"Open with Live Server"**.
4. The site opens at `http://127.0.0.1:5500/index.html`.

### Option 2 – Direct File Open
Simply double-click `index.html` to open in your browser.
> **Note:** Some browsers restrict `file://` protocol for JS modules; Live Server is preferred.

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--navy` | `#0F2942` | Primary brand, headings, navbar, footer |
| `--accent` | `#B83A2D` | CTAs, badges, hover states, links |
| `--bg-primary` | `#FAFAFA` | Page background |
| `--bg-white` | `#FFFFFF` | Card backgrounds |
| `--slate-100` | `#F1F5F9` | Subtle section backgrounds |
| `--text-primary` | `#1E293B` | Body text |
| `--text-muted` | `#64748B` | Secondary text |
| `--border` | `#E2E8F0` | Hairline borders |

**Fonts:** `Plus Jakarta Sans` (headings) + `Inter` (body) via Google Fonts CDN.

---

## 📄 Pages & Features

| Page | File | Key Features |
|------|------|-------------|
| Home | `index.html` | Hero, carousel, upcoming events, stats, why-join |
| All Events | `events.html` | Live search, category filters, 10-event grid, schedule table |
| Event Details | `event-details.html` | Dynamic via `?id=`, accordion, registration modal |
| Societies | `societies.html` | 8 society cards, join modal with prefill |
| Register | `register.html` | 10-field form with full JS validation |
| Contact | `contact.html` | Office info, Google Map, contact form, team section |

---

## ⚙️ JavaScript Architecture

| File | Responsibilities |
|------|-----------------|
| `js/main.js` | Active nav link highlighting, smooth scroll, navbar scroll effect, society modal prefill, back-to-top button, mobile nav auto-close |
| `js/events.js` | `EVENTS_DATA` array (10 events), `renderEventsGrid()`, `initEventFilters()`, `renderEventTable()`, `loadEventDetails()` |
| `js/forms.js` | `validateField()`, `initRegisterForm()`, `initContactForm()`, `initEventDetailsModal()`, `initSocietyModal()` |

---

## 📱 Responsive Breakpoints

| Width | Layout |
|-------|--------|
| ≥ 1200px | 4-column event grid, 3-column societies, side-by-side forms |
| 768px–1199px | 2-column grids, stacked form columns |
| 360px–767px | Single column, full-width cards, stacked navbars |

---

## 🛠️ Tech Stack

- **HTML5** – Semantic markup (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3** – Custom properties, Flexbox, Grid, `clamp()`, transitions, responsive breakpoints
- **Bootstrap 5.3.3** (CDN) – Grid, components, modals, carousel, accordion, badges
- **Bootstrap Icons 1.11.3** (CDN) – Icon library
- **Vanilla JavaScript** – DOM manipulation, event handling, URL params, form validation
- **Google Fonts** – Plus Jakarta Sans + Inter (CDN)
- **Unsplash** – High-resolution event/society images (CDN URLs with `onerror` fallbacks)

---

## 📋 Submission Checklist

- [ ] Update team names, roll numbers, and GitHub usernames in `contact.html` (team section)
- [ ] Update team info in `README.md` table above
- [ ] Test all 6 pages at 360px, 768px, and 1200px viewport widths
- [ ] Verify all 10 events render on `events.html` and filter correctly
- [ ] Verify `event-details.html?id=1` through `?id=10` all load correctly
- [ ] Test all 4 forms (register, contact, event-details modal, societies modal) for validation
- [ ] Check zero horizontal overflow at 360px on all pages
- [ ] Push to GitHub and create PRs from individual branches

---

## 📞 Contact

**Student Affairs Office**
Sindh Madressatul Islam University
Aiwan-e-Tijarat Road, Karachi – 74000
📧 studentaffairs@smiu.edu.pk
📞 +92-21-99217501

---

*&copy; 2025 SMIU Events Portal — All rights reserved.*
