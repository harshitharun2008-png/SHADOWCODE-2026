# TasteVille — Online Menu & Customer Feedback Website

**TasteVille** is a responsive, front-end restaurant website built with HTML5, CSS3, and vanilla JavaScript. Designed with a warm, understated dining identity (cream, espresso brown, terracotta, and muted orange), it allows guests to explore the restaurant's menu, learn about the kitchen, and submit dish reviews that appear live on the page.

---

## Features

- **Responsive Header & Hero Section**
  - Clean navigation bar with links to **Home**, **Our Menu**, **About Us**, and **Feedback**, plus a mobile menu toggle for smaller viewports.
  - Hero banner with the headline *"Good Food, Great Moments."*, a brief introduction to TasteVille, and an **Explore Our Menu** button that scrolls smoothly to the menu table.
- **Food Menu (`<table>`)**
  - Built using a semantic HTML `<table>` with columns for **Food Image**, **Food Name**, **Category**, **Description**, **Price (₹)**, and **Availability**.
  - Includes **12 dishes** across 5 categories: **Starters**, **Main Course**, **Pizza & Burgers**, **Desserts**, and **Beverages**.
  - Interactive category filter buttons above the table and a responsive stacked layout on mobile screens.
- **About Us Section**
  - Highlights TasteVille's commitment to fresh ingredients, made-to-order cooking, and friendly hospitality alongside restaurant photography.
- **Interactive Customer Feedback Form & Live DOM Rendering**
  - Inputs for **Customer Name**, **Email Address**, **Food Item** dropdown, **1–5 Star Rating**, and **Feedback Message**.
  - Client-side JavaScript validation enforcing:
    - Non-empty name with at least 3 characters
    - Valid email format
    - Selected food item and 1–5 star rating
    - Non-empty feedback message with at least 10 characters
  - Inline error messages near invalid fields, focus management, and a confirmation banner on valid submission.
  - Submitted feedback is dynamically rendered directly below the form using `document.createElement()` and `appendChild()`, displaying customer name, dish, star symbols (`★`), message, and submission date. Multiple entries stack without replacing previous ones, and the form resets cleanly after submission.
- **Footer**
  - Restaurant name, tagline, contact email, sample phone number, opening hours, and copyright details.

---

## Project Structure

```text
TasteVille/
├── index.html      # Semantic HTML5 page structure and menu table
├── style.css       # Warm palette, typography, table styling, and responsive breakpoints
├── script.js       # Mobile navigation, category filters, form validation, and DOM feedback cards
├── images/         # Restaurant and dish photography
└── README.md       # Project documentation and setup instructions
```

---

## Technologies Used

- **HTML5** — Semantic layout, accessible forms, and menu `<table>`
- **CSS3** — Custom properties, Grid/Flexbox layouts, responsive table styling, and mobile breakpoints
- **JavaScript (ES6+)** — Form validation, interactive star rating state, category filtering, and DOM manipulation (`createElement`, `appendChild`)

> Built strictly with vanilla HTML, CSS, and JavaScript — no external CSS/JS frameworks or backend required.

---

## How to Run Locally

1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/<your-username>/TasteVille.git
   cd TasteVille
   ```

2. **Open in your browser:**
   - **Option A (Direct):** Double-click `index.html` to open it in any modern web browser.
   - **Option B (Local HTTP Server — Recommended):**
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000` in your browser.

---

## Verification Checklist

- [x] Menu rendered inside a semantic HTML `<table>` with 12 dishes across 5 categories
- [x] JavaScript validation for all 5 feedback form inputs with inline error messages
- [x] Submitted reviews dynamically appended below the form via DOM manipulation
- [x] Responsive layout verified on desktop and mobile screen sizes
