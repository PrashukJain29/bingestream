# 🎬 BingeStream

A premium TV show discovery platform built with **React**, **Vite**, and **TailwindCSS**.  
Browse top-rated shows, filter by genre, and search for your next binge.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?logo=tailwindcss)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎯 **Hero Banner** | Full-screen featured show with gradient overlays |
| 🔍 **Live Search** | Filter shows in real time across desktop and mobile |
| 🏷️ **Genre Tabs** | Pill-style genre filters (Drama, Comedy, Sci-Fi, …) |
| ⭐ **Ratings** | Rating badges on every card pulled from TVmaze |
| 🎨 **Hover Effects** | Smooth card lift, scale, and Play overlay on hover |
| 📱 **Responsive** | Fully responsive from mobile to ultrawide |

---

## 📂 Project Structure

```
bingestream/
├── public/
│   └── vite.svg               # Favicon
├── src/
│   ├── components/
│   │   ├── index.js            # Barrel export
│   │   ├── Navbar.jsx          # Top navigation + search
│   │   ├── HeroSection.jsx     # Featured show banner
│   │   ├── GenreTabs.jsx       # Genre filter pills
│   │   ├── ShowCard.jsx        # Individual show poster card
│   │   ├── LoadingSpinner.jsx  # Full-screen loader
│   │   ├── ErrorDisplay.jsx    # Full-screen error state
│   │   └── EmptyState.jsx      # No-results state
│   ├── hooks/
│   │   └── useShows.js         # Data fetching & filtering logic
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles & Tailwind directives
├── index.html                  # HTML entry point
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will open at **http://localhost:5173**.

### Production Build

```bash
npm run build
npm run preview
```

---

## 🌐 API

This app uses the free [TVmaze API](https://www.tvmaze.com/api) — no API key required.

---

## 🛠 Tech Stack

- **React 19** — UI library
- **Vite 6** — Lightning-fast bundler
- **TailwindCSS 3.4** — Utility-first CSS
- **Lucide React** — Beautiful icon library
- **TVmaze API** — TV show data

---

## 📄 License

MIT
