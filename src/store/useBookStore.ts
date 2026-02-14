import { create } from 'zustand'
import type { Book } from '@/db/indexedDB'
import * as repo from '@/db/bookRepository'

export type SortMode = 'a-z' | 'z-a' | 'last-opened' | 'recently-added'

interface BookStore {
    books: Book[]
    loading: boolean
    searchQuery: string
    sortMode: SortMode

    loadBooks: () => Promise<void>
    addBook: (file: Blob, title: string, totalPages: number, coverImage?: Blob) => Promise<Book>
    deleteBook: (id: string) => Promise<void>
    setSearchQuery: (query: string) => void
    setSortMode: (mode: SortMode) => void
    getFilteredBooks: () => Book[]
}

export const useBookStore = create<BookStore>((set, get) => ({
    books: [],
    loading: false,
    searchQuery: '',
    sortMode: 'last-opened',

    loadBooks: async () => {
        set({ loading: true })
        try {
            const books = await repo.getAllBooks()
            set({ books, loading: false })
        } catch {
            set({ loading: false })
        }
    },

    addBook: async (file, title, totalPages, coverImage) => {
        const book = await repo.addBook(file, title, totalPages, coverImage)
        set((state) => ({ books: [...state.books, book] }))
        return book
    },

    deleteBook: async (id) => {
        await repo.deleteBook(id)
        set((state) => ({ books: state.books.filter((b) => b.id !== id) }))
    },

    setSearchQuery: (query) => set({ searchQuery: query }),
    setSortMode: (mode) => set({ sortMode: mode }),

    getFilteredBooks: () => {
        const { books, searchQuery, sortMode } = get()

        let filtered = books
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase()
            filtered = filtered.filter((b) => b.title.toLowerCase().includes(q))
        }

        const sorted = [...filtered]
        switch (sortMode) {
            case 'a-z':
                sorted.sort((a, b) => a.title.localeCompare(b.title))
                break
            case 'z-a':
                sorted.sort((a, b) => b.title.localeCompare(a.title))
                break
            case 'last-opened':
                sorted.sort((a, b) => b.lastOpenedAt - a.lastOpenedAt)
                break
            case 'recently-added':
                sorted.sort((a, b) => b.createdAt - a.createdAt)
                break
        }

        return sorted
    },
}))
