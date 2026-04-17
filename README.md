# Oyindamola's Profile Card

A semantic, accessible, and responsive profile card built with HTML, CSS, and vanilla JavaScript. 


## Features

- Fully semantic HTML5 (`<article>`, `<figure>`, `<nav>`, `<section>`, `<header>`)
- WCAG AA accessible — meaningful alt text, `aria-labelledby`, `aria-live`, visible focus styles
- Responsive layout — mobile-first, stacks vertically on small screens, side-by-side on tablet and above
- Live epoch time in milliseconds, updates every second
- All required `data-testid` attributes for automated testing
- Keyboard navigable — all links reachable via Tab with visible focus rings

## Tech Stack

- HTML5
- CSS3 (Flexbox + Grid, no frameworks)
- Vanilla JavaScript

## Project Structure
profile-card/
├── index.html      # Markup and structure
├── style.css       # All styles, mobile-first
├── index.js        # Epoch time logic
├── avatar.jpg      # Profile photo
└── README.md

## Running Locally

No build tools or dependencies needed.

1. Clone the repo:
```bash
   git clone https://github.com/sollylovessolly/profile-card-hng-stage-1b.git
   cd profile-card-hng-stage-1b
```

2. Open `index.html` directly in your browser, or use a local server for best results:
```bash
   # With VS Code — install Live Server extension, then click "Go Live"
   
   # Or with Python
   python -m http.server 3000
   # Then open http://localhost:3000
```

## Data Testids

All required testids are present on their correct elements:

| `data-testid` | Element |
|---|---|
| `test-profile-card` | `<article>` — root card container |
| `test-user-name` | `<h2>` — profile name |
| `test-user-bio` | `<p>` — short biography |
| `test-user-time` | `<span>` — live epoch time in ms |
| `test-user-avatar` | `<img>` — profile photo |
| `test-user-social-links` | `<nav>` — social links container |
| `test-user-social-twitter` | `<a>` — Twitter link |
| `test-user-social-linkedin` | `<a>` — LinkedIn link |
| `test-user-social-github` | `<a>` — GitHub link |
| `test-user-hobbies` | `<ul>` — hobbies list |
| `test-user-dislikes` | `<ul>` — dislikes list |

## Accessibility

- Avatar has descriptive `alt` text
- Sections use `aria-labelledby` tied to their headings
- Epoch time element has `aria-live="polite"` for screen reader announcements
- All interactive elements are keyboard focusable with visible `:focus-visible` styles
- Heading hierarchy: hidden `<h1>` page title → `<h2>` name → `<h3>` section headings
- Color contrast meets WCAG AA (4.5:1 minimum for body text)

## Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| < 580px | Single column, avatar centered |
| ≥ 580px | Two columns — avatar left, content right |
| ≥ 900px | Wider padding and spacing |

## Author

**Oyindamola** — Frontend Developer, Lagos Nigeria   
· [LinkedIn](https://linkedin.com/in/oyindamola-solarin-b348ab3b6/) · [GitHub](https://github.com/sollylovessolly)
