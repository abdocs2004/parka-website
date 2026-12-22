# PARKA Bakehouse

Official website for **PARKA Bakehouse** — a local bakehouse and specialty coffee café with branches in **Aljada, Sharjah** and **Nad Al Sheba, Dubai**.

> *"Roll in dough with us"*

---

## ✨ Features

- **Bilingual (English & Arabic):** Seamless language switching with automatic `LTR` / `RTL` layout direction and tailored typography (`DM Sans`, `Fredoka`, `Tajawal`, `Lalezar`).
- **Live Branch Status:** Automatically calculates and displays whether each branch is **Open now** or **Closed now** in the `Asia/Dubai` timezone.
- **Branch Switcher & Google Maps:** Interactive branch tabs for Aljada (Sharjah) and Nad Al Sheba (Dubai) with operating hours, phone numbers, direct directions, and embedded Google Maps.
- **Media & Menu Showcase:**
  - Auto-advancing hero slider with reduced-motion support.
  - Horizontal food & drink carousel with lightbox preview.
  - Embedded promotional and interior videos.
  - Direct links to branch-specific digital menus.
- **Stories & Guest Reviews:** Expandable bakehouse blog posts and real Google Maps guest reviews per branch.
- **Quick Contact Widget:** Floating WhatsApp and direct call popover for both branches.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Styling:** Custom CSS (`app/globals.css`)
- **Fonts:** Google Fonts (`DM Sans`, `Fredoka`, `Tajawal`, `Lalezar`)

---

## 📁 Project Structure

```text
parka/
├── app/
│   ├── globals.css      # Global styles, themes, animations, and RTL support
│   ├── layout.js        # Root layout, metadata, and Google Fonts
│   └── page.js          # Main bilingual landing page
├── public/
│   ├── img/             # Branch photos, food photography, and logo
│   └── video/           # Promotional and interior videos
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ (or 20+)
- npm

### Local Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## ▲ Deploying on Vercel

This project is ready to deploy on [Vercel](https://vercel.com/) with zero extra configuration:

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the `parka-website` repository.
3. Keep the default **Next.js** framework preset (`npm run build`).
4. Click **Deploy**.
