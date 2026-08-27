<div align="center">

# ⚡ E-Zone Electronics - Modern E-Commerce Web Application

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Design-Responsive-brightgreen?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

**A sleek, responsive, and feature-rich E-Commerce frontend web application built with Vanilla HTML5, Modern CSS3, and JavaScript (ES6+).**

[Live Demo](#-live-demo--preview) • [Key Features](#-key-features) • [Project Structure](#-project-structure) • [Installation & Setup](#-getting-started) • [Screenshots & Pages](#-pages--features-walkthrough)

</div>

---

## 🌟 Highlights

- 🎨 **Modern Visual Aesthetics**: Glassmorphism, smooth micro-animations, vibrant gradients, and curated typography (`Plus Jakarta Sans` & `Outfit`).
- 🛒 **Interactive Slide-Out Cart Drawer**: Full state management with real-time quantity counters, instant subtotal calculation, and `localStorage` persistence.
- ❤️ **Interactive Wishlist**: Save favorite items with animated heart toggles and persistent memory across sessions.
- ⚡ **Live Search & Dynamic Category Filters**: Instant product search across names and descriptions, real-time category chips, price range filtering slider, and sorting (Price, Rating, Featured).
- 🔍 **Product Quick View Modal**: Full product preview popup showing specifications, ratings, discounts, and direct checkout buttons without leaving the page.
- 💳 **Simulated Checkout Flow**: Complete checkout modal with shipping address inputs, payment method selection (Card, UPI, COD), and celebratory order confirmation popup.
- 📱 **100% Responsive Design**: Fluid grid layouts that adapt seamlessly across Mobile phones, Tablets, Laptops, and 4K Displays.
- 🛡️ **Zero Dependencies**: 100% Vanilla JavaScript and CSS — lightning-fast load times with zero build steps required.

---

## 📱 Pages & Features Walkthrough

| Page | URL / File | Key Capabilities |
| :--- | :--- | :--- |
| **🏠 Homepage** | [`index.html`](index.html) | Hero showcase, value proposition chips, top categories grid, handpicked trending products, limited-time countdown deal timer, and newsletter signup. |
| **🛍️ All Products** | [`product.html`](product.html) | Interactive product catalog with sidebar filters (Categories, Price Slider), sort dropdown, live results counter, quick view modal, and responsive layout. |
| **📱 Smartphones** | [`smartphone.html`](smartphone.html) | Dedicated showcase for Apple iPhone 16 Pro, Samsung Galaxy S24 Ultra, Realme, iQOO, and POCO with specs and instant cart buttons. |
| **❄️ Refrigerators** | [`refrigerator.html`](refrigerator.html) | Showcase for Haier, Whirlpool, and LG smart inverter, direct-cool, and side-by-side refrigerators. |
| **🌀 Ceiling Fans** | [`fan.html`](fan.html) | Showcase for Crompton, Philips, and Bajaj high-speed and BLDC energy saving fans. |
| **💨 Air Coolers** | [`cooler.html`](cooler.html) | Showcase for Voltas, Novo, and Bajaj heavy-duty desert and tower coolers. |
| **💬 Contact Support** | [`contact.html`](contact.html) | Interactive contact form with toast feedback, office info cards, and expandable FAQ accordion. |
| **👤 Authentication** | [`login.html`](login.html) | Interactive tab switcher for Login and Register, password visibility toggle, remember me options, and social login simulation. |

---

## 📂 Project Structure

```text
E-commerce Website Development/
│
├── index.html              # Landing Page & Featured Deals
├── product.html            # Dynamic Product Catalog & Filtering
├── smartphone.html         # Smartphones Category Showcase
├── refrigerator.html       # Refrigerators Category Showcase
├── fan.html                # Ceiling Fans Showcase
├── cooler.html             # Desert & Tower Coolers Showcase
├── contact.html            # Contact Form & FAQ Accordion
├── login.html              # Login & Register Auth Form
│
├── css/
│   ├── style.css           # Global Design System, Navbar, Hero, Cart Drawer & Toast CSS
│   ├── product.css         # Product Grid, Filter Sidebar & Toolbar CSS
│   ├── contact.css         # Contact Page & Accordion CSS
│   └── auth.css            # Authentication Card & Form Switcher CSS
│
├── js/
│   ├── products-data.js    # Centralized Product Database & Helper Formatter
│   ├── cart.js             # Cart & Wishlist State Management (LocalStorage)
│   ├── app.js              # Live Search, Quick View, Checkout & Toast Alerts
│   ├── contact.js          # Contact Form & FAQ Toggle
│   └── auth.js             # Authentication Tabs & Validation
│
├── .gitignore              # Standard Git Ignore File
├── LICENSE                 # MIT License
├── README.md               # Project Documentation
└── [Image Assets]          # High-Quality WebP & JPG Image Assets
```

---

## 🚀 Getting Started

### Prerequisites
You only need a modern web browser (Google Chrome, Firefox, Microsoft Edge, or Safari).

### Local Setup
1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/e-commerce-website.git
   cd e-commerce-website
   ```

2. **Run locally:**
   - Simply double click `index.html` to open it in your browser.
   - Or run with VS Code **Live Server** extension.
   - Or run with Python simple server:
     ```bash
     # Python 3
     python -m http.server 8000
     ```
   - Open `http://localhost:8000` in your browser.

---

## 🌐 Deploy to GitHub Pages

You can host this project for free using **GitHub Pages**:

1. Push this project to your GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Modern E-Commerce Web Application"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   git push -u origin main
   ```
2. On GitHub, go to your repository **Settings** &rarr; **Pages**.
3. Under **Branch**, select `main` and root `/` folder, then click **Save**.
4. Your website will be live at `https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/` in 1-2 minutes!

---

## 🛠️ Technology Stack

- **Markup**: Semantic HTML5 with accessibility attributes (`aria-label`, meta tags)
- **Styling**: Vanilla CSS3 (CSS Variables, Flexbox, CSS Grid, Media Queries, Keyframe Animations)
- **Scripting**: Pure JavaScript (ES6 Modules/Objects, `localStorage`, Event Delegation, DOM API)
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) & [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Built with ❤️ for modern web enthusiasts. If you found this project helpful, please give it a ⭐ on GitHub!</sub>
</div>
