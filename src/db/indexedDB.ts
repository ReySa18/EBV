import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export interface Book {
    id: string
    title: string
    file: Blob
    coverImage?: Blob
    totalPages: number
    lastReadPage: number
    createdAt: number
    lastOpenedAt: number
}

export interface Bookmark {
    id: string
    bookId: string
    pageNumber: number
    label?: string
    createdAt: number
}

interface EBVDatabase extends DBSchema {
    books: {
        key: string
        value: Book
        indexes: { 'by-title': string; 'by-lastOpened': number; 'by-created': number }
    }
    bookmarks: {
        key: string
        value: Bookmark
        indexes: { 'by-bookId': string }
    }
}

let dbInstance: IDBPDatabase<EBVDatabase> | null = null

export async function getDB(): Promise<IDBPDatabase<EBVDatabase>> {
    if (dbInstance) return dbInstance

    dbInstance = await openDB<EBVDatabase>('ebv-reader', 1, {
        upgrade(db) {
            // Books store
            const bookStore = db.createObjectStore('books', { keyPath: 'id' })
            bookStore.createIndex('by-title', 'title')
            bookStore.createIndex('by-lastOpened', 'lastOpenedAt')
            bookStore.createIndex('by-created', 'createdAt')

            // Bookmarks store
            const bookmarkStore = db.createObjectStore('bookmarks', { keyPath: 'id' })
            bookmarkStore.createIndex('by-bookId', 'bookId')
        },
    })

    return dbInstance
}
