import { create } from 'zustand'
import type { Book, Bookmark } from '@/db/indexedDB'
import * as repo from '@/db/bookRepository'

interface ReaderStore {
    currentBook: Book | null
    currentPage: number
    totalPages: number
    zoom: number
    fitWidth: boolean
    bookmarks: Bookmark[]
    showUI: boolean
    loading: boolean

    openBook: (id: string) => Promise<void>
    closeBook: () => void
    setPage: (page: number) => void
    nextPage: () => void
    prevPage: () => void
    setZoom: (zoom: number) => void
    zoomIn: () => void
    zoomOut: () => void
    toggleFitWidth: () => void
    toggleUI: () => void
    loadBookmarks: () => Promise<void>
    toggleBookmark: () => Promise<void>
    isCurrentPageBookmarked: () => boolean
}

export const useReaderStore = create<ReaderStore>((set, get) => ({
    currentBook: null,
    currentPage: 1,
    totalPages: 0,
    zoom: 1.0,
    fitWidth: true,
    bookmarks: [],
    showUI: true,
    loading: false,

    openBook: async (id) => {
        set({ loading: true })
        const book = await repo.getBookById(id)
        if (book) {
            await repo.updateLastOpenedAt(id)
            const bookmarks = await repo.getBookmarksByBook(id)
            set({
                currentBook: book,
                currentPage: book.lastReadPage,
                totalPages: book.totalPages,
                bookmarks,
                loading: false,
                showUI: true,
                zoom: 1.0,
                fitWidth: true,
            })
        } else {
            set({ loading: false })
        }
    },

    closeBook: () => {
        set({
            currentBook: null,
            currentPage: 1,
            totalPages: 0,
            bookmarks: [],
            showUI: true,
        })
    },

    setPage: (page) => {
        const { totalPages, currentBook } = get()
        const clampedPage = Math.max(1, Math.min(page, totalPages))
        set({ currentPage: clampedPage })
        if (currentBook) {
            repo.updateLastReadPage(currentBook.id, clampedPage)
        }
    },

    nextPage: () => {
        const { currentPage, totalPages } = get()
        if (currentPage < totalPages) {
            get().setPage(currentPage + 1)
        }
    },

    prevPage: () => {
        const { currentPage } = get()
        if (currentPage > 1) {
            get().setPage(currentPage - 1)
        }
    },

    setZoom: (zoom) => set({ zoom: Math.max(0.5, Math.min(3.0, zoom)), fitWidth: false }),

    zoomIn: () => {
        const { zoom } = get()
        set({ zoom: Math.min(3.0, zoom + 0.25), fitWidth: false })
    },

    zoomOut: () => {
        const { zoom } = get()
        set({ zoom: Math.max(0.5, zoom - 0.25), fitWidth: false })
    },

    toggleFitWidth: () => set((s) => ({ fitWidth: !s.fitWidth })),

    toggleUI: () => set((s) => ({ showUI: !s.showUI })),

    loadBookmarks: async () => {
        const { currentBook } = get()
        if (currentBook) {
            const bookmarks = await repo.getBookmarksByBook(currentBook.id)
            set({ bookmarks })
        }
    },

    toggleBookmark: async () => {
        const { currentBook, currentPage, bookmarks } = get()
        if (!currentBook) return

        const existing = bookmarks.find((bm) => bm.pageNumber === currentPage)
        if (existing) {
            await repo.deleteBookmark(existing.id)
        } else {
            await repo.addBookmark(currentBook.id, currentPage)
        }
        await get().loadBookmarks()
    },

    isCurrentPageBookmarked: () => {
        const { bookmarks, currentPage } = get()
        return bookmarks.some((bm) => bm.pageNumber === currentPage)
    },
}))
