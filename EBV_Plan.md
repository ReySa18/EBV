
## Offline PWA eBook Reader (PDF-Based) named EBV

---

# 1. PROJECT OVERVIEW

## Goal

Membangun Web eBook Reader berbasis PWA yang:

* Mengimpor dan menyimpan PDF secara lokal
* Dapat membaca PDF
* Mendukung zoom & theme
* Menyediakan bookmark & history
* Dapat berjalan 100% offline
* Installable di Android
* UI modern dan minimalis

## Non-Goals

* Tidak ada backend
* Tidak ada cloud sync
* Tidak ada server storage

---

# 2. TECH STACK

Frontend:

* React + Vite
* TypeScript
* TailwindCSS
* React Router
* Zustand (state management)

PDF Rendering:

* PDF.js

Storage:

* IndexedDB (via idb)
* LocalStorage (settings)

PWA:

* Service Worker
* Web App Manifest

---

# 3. SYSTEM ARCHITECTURE

App Type:
Client-side only SPA (Single Page Application)

Data Layer:

* IndexedDB → Menyimpan PDF Blob + metadata
* LocalStorage → Settings & UI preferences

Rendering:

* PDF.js canvas rendering
* Lazy page loading

---

# 4. FOLDER STRUCTURE

```
src/
 ├── components/
 │    ├── layout/
 │    ├── reader/
 │    ├── library/
 │    └── common/
 │
 ├── pages/
 │    ├── Home.tsx
 │    ├── Library.tsx
 │    ├── Reader.tsx
 │    ├── History.tsx
 │    └── Settings.tsx
 │
 ├── store/
 │    ├── useBookStore.ts
 │    ├── useReaderStore.ts
 │    └── useSettingsStore.ts
 │
 ├── db/
 │    ├── indexedDB.ts
 │    └── bookRepository.ts
 │
 ├── services/
 │    ├── pdfService.ts
 │    └── pwaService.ts
 │
 ├── hooks/
 ├── utils/
 ├── pwa/
 │    ├── manifest.json
 │    └── service-worker.ts
 │
 └── main.tsx
```

---

# 5. DATA MODELS

## Book Model

```
interface Book {
  id: string
  title: string
  file: Blob
  totalPages: number
  lastReadPage: number
  createdAt: number
  lastOpenedAt: number
}
```

## Bookmark Model

```
interface Bookmark {
  id: string
  bookId: string
  pageNumber: number
  createdAt: number
}
```

---

# 6. IMPLEMENTATION PHASES

---

## PHASE 1 – Project Setup

Tasks:

* Initialize Vite + React + TypeScript
* Install dependencies:

  * pdfjs-dist
  * idb
  * zustand
  * react-router-dom
  * tailwindcss
* Setup Tailwind
* Configure absolute imports

Success Criteria:

* Dev server runs
* Tailwind working

---

## PHASE 2 – IndexedDB Layer

Create:

* indexedDB.ts → DB initialization
* bookRepository.ts → CRUD operations

Functions Required:

* addBook()
* getBookById()
* getAllBooks()
* deleteBook()
* updateLastReadPage()
* addBookmark()
* getBookmarksByBook()

Success Criteria:

* Can add & retrieve book Blob
* Data persists after refresh

---

## PHASE 3 – Library Page

Features:

* Upload PDF
* Extract page count using PDF.js
* Save to IndexedDB
* Display grid view
* Search by title
* Sort:

  * A-Z
  * Z-A
  * Last Opened
  * Recently Added

Success Criteria:

* Books stored
* Search & sort functional

---

## PHASE 4 – PDF Reader Implementation

Use PDF.js.

Features:

* Render current page to canvas
* Next / Prev page
* Page jump
* Zoom in/out (scale multiplier)
* Fit width

Constraints:

* Do NOT modify PDF text structure
* Scaling must not alter content

Optimization:

* Render only active page
* Destroy previous page on change

Success Criteria:

* Smooth page navigation
* Zoom functional

---

## PHASE 5 – Bookmark & History

Features:

* Save bookmark per page
* Show bookmark list
* Jump to bookmarked page
* Auto-save lastReadPage
* History page sorted by lastOpenedAt

Success Criteria:

* Bookmark persistence
* Continue reading works

---

## PHASE 6 – Theme & Settings

Themes:

* Light
* Dark
* Sepia

Implementation:

* Tailwind class strategy
* Save theme to LocalStorage

Reader Settings:

* Default zoom
* Page transition animation toggle

Success Criteria:

* Theme switches instantly
* Settings persist after reload

---

## PHASE 7 – Floating Bottom Navigation

Design:

* Fixed bottom
* Rounded full width
* Glassmorphism blur
* Shadow elevation

Menu:

* Home
* Library
* History
* Settings

Behavior:

* Active route highlight
* Smooth transition

Success Criteria:

* Responsive
* Mobile optimized

---

## PHASE 8 – PWA Implementation

Create:

* manifest.json
* Icons (192px, 512px)
* service-worker.ts

Service Worker Strategy:

* Cache app shell
* Cache static assets
* IndexedDB for PDFs

Test:

* Lighthouse PWA audit
* Offline mode in DevTools

Success Criteria:

* Installable on Android
* Fully functional offline

---

# 7. PERFORMANCE REQUIREMENTS

* Lazy PDF page loading
* Debounced search input
* IndexedDB indexing on title
* Avoid unnecessary rerender
* Keep memory usage low

---

# 8. UX REQUIREMENTS

* Mobile-first
* Smooth animation
* Clean typography
* Reader immersive mode
* Hide navigation during reading

---

# 9. TESTING CHECKLIST

* Upload multiple PDFs
* Refresh browser → data persists
* Airplane mode → app still works
* Install PWA on Android
* Zoom test
* Bookmark restore test

---

# 10. DONE DEFINITION

Project considered complete when:

* All features functional offline
* No runtime errors
* PWA installable
* IndexedDB persistence stable
* UI responsive mobile-first
* Lighthouse PWA score ≥ 90

---
