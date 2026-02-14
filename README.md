<p align="center">
  <img src="public/favicon.svg" alt="EBV Logo" width="80" height="80" />
</p>

<h1 align="center">EBV – eBook Viewer</h1>

<p align="center">
  <strong>Offline PWA eBook Reader</strong><br/>
  Read your PDFs anywhere, anytime — completely offline.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="TailwindCSS" />
  <img src="https://img.shields.io/badge/PWA-Installable-5A0FC8?logo=pwa&logoColor=white" alt="PWA" />
</p>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📄 **PDF Import** | Upload and store PDFs directly in your browser |
| 📖 **Canvas Reader** | Smooth PDF rendering via PDF.js with HiDPI support |
| 🔍 **Zoom & Fit** | Pinch-to-zoom, zoom buttons, and fit-to-width mode |
| 📑 **Bookmarks** | Save, list, and jump to bookmarked pages |
| 📚 **Library** | Grid view with search and sort (A-Z, Last Opened, etc.) |
| 🕐 **Reading History** | Auto-tracks reading progress and last opened time |
| 🎨 **3 Themes** | Light, Dark, and Sepia — persisted across sessions |
| 📱 **Mobile-First** | Responsive design with glassmorphism bottom navigation |
| ✈️ **100% Offline** | All data stored locally — no server, no cloud |
| 📲 **Installable PWA** | Add to home screen on Android and desktop |

---

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite 7 + TypeScript
- **Styling**: TailwindCSS v4 + CSS Custom Properties
- **State**: Zustand (with localStorage persistence)
- **PDF**: PDF.js (`pdfjs-dist`)
- **Storage**: IndexedDB (via `idb`) + LocalStorage
- **PWA**: `vite-plugin-pwa` (Workbox)
- **Routing**: React Router DOM v7

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Clone the repository
git clone https://github.com/ReySa18/EBV.git
cd EBV

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder — serve it with any static file server.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/
│   │   └── BottomNav.tsx        # Glassmorphism floating navigation
│   └── library/
│       └── BookCard.tsx         # Book grid card with thumbnail
│
├── pages/
│   ├── Home.tsx                 # Hero, stats, continue reading
│   ├── Library.tsx              # Upload, search, sort, grid
│   ├── Reader.tsx               # Full-screen PDF reader
│   ├── History.tsx              # Recently read books
│   └── Settings.tsx             # Theme, zoom, transitions
│
├── store/
│   ├── useBookStore.ts          # Library state (Zustand)
│   ├── useReaderStore.ts        # Reader state (Zustand)
│   └── useSettingsStore.ts      # Settings + theme (persisted)
│
├── db/
│   ├── indexedDB.ts             # DB schema & initialization
│   └── bookRepository.ts       # CRUD operations
│
├── services/
│   └── pdfService.ts            # PDF.js rendering utilities
│
├── App.tsx                      # Router & theme init
├── main.tsx                     # Entry point
└── index.css                    # Theme system & base styles
```

---

## 🎨 Themes

EBV supports three built-in themes, switchable from Settings:

| Theme | Background | Text | Accent |
|-------|-----------|------|--------|
| ☀️ Light | `#f8f9fa` | `#1a1a2e` | `#6366f1` |
| 🌙 Dark | `#0f0f1a` | `#e2e8f0` | `#818cf8` |
| 📜 Sepia | `#f4ecd8` | `#5c4033` | `#b8860b` |

Themes use CSS custom properties and transition smoothly. Your preference is saved to LocalStorage.

---

## 📖 Usage Guide

### Import a Book
1. Navigate to **Library**
2. Tap **+ Add PDF**
3. Select one or more PDF files
4. Books appear in the grid with cover thumbnails

### Read a Book
- Tap a book card to open the reader
- **Navigate**: Swipe left/right, use arrow buttons, or keyboard arrows
- **Page Jump**: Tap the page number and type a new one
- **Zoom**: Use +/− buttons or tap **Fit** for auto-width
- **Immersive Mode**: Tap the page center to toggle UI visibility

### Bookmarks
- Tap the 🔖 icon in the top bar to bookmark the current page
- Tap the list icon to see all bookmarks and jump to any page

### Offline Usage
1. Run `npm run build`
2. Serve the `dist/` folder
3. Open in Chrome → the install prompt will appear
4. Once installed, the app works fully offline

---

## 📱 PWA

EBV is a fully installable Progressive Web App:

- **Service Worker**: Auto-updates, caches app shell and static assets
- **Manifest**: Standalone display, portrait orientation
- **Offline**: All PDFs stored in IndexedDB, app shell cached via Workbox

To install on Android: Open in Chrome → tap "Add to Home Screen".

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ using React + Vite + PDF.js
</p>
