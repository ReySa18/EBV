import { getDB, type Book, type Bookmark } from './indexedDB'

function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 9)
}

// ──────────────────────────────────
// Book Operations
// ──────────────────────────────────

export async function addBook(
    file: Blob,
    title: string,
    totalPages: number,
    coverImage?: Blob
): Promise<Book> {
    const db = await getDB()
    const book: Book = {
        id: generateId(),
        title,
        file,
        coverImage,
        totalPages,
        lastReadPage: 1,
        createdAt: Date.now(),
        lastOpenedAt: Date.now(),
    }
    await db.put('books', book)
    return book
}

export async function getBookById(id: string): Promise<Book | undefined> {
    const db = await getDB()
    return db.get('books', id)
}

export async function getAllBooks(): Promise<Book[]> {
    const db = await getDB()
    return db.getAll('books')
}

export async function deleteBook(id: string): Promise<void> {
    const db = await getDB()
    // Delete all bookmarks for this book first
    const bookmarks = await getBookmarksByBook(id)
    const tx = db.transaction('bookmarks', 'readwrite')
    for (const bm of bookmarks) {
        await tx.store.delete(bm.id)
    }
    await tx.done
    // Then delete the book
    await db.delete('books', id)
}

export async function updateLastReadPage(id: string, page: number): Promise<void> {
    const db = await getDB()
    const book = await db.get('books', id)
    if (book) {
        book.lastReadPage = page
        book.lastOpenedAt = Date.now()
        await db.put('books', book)
    }
}

export async function updateLastOpenedAt(id: string): Promise<void> {
    const db = await getDB()
    const book = await db.get('books', id)
    if (book) {
        book.lastOpenedAt = Date.now()
        await db.put('books', book)
    }
}

// ──────────────────────────────────
// Bookmark Operations
// ──────────────────────────────────

export async function addBookmark(bookId: string, pageNumber: number, label?: string): Promise<Bookmark> {
    const db = await getDB()
    const bookmark: Bookmark = {
        id: generateId(),
        bookId,
        pageNumber,
        label,
        createdAt: Date.now(),
    }
    await db.put('bookmarks', bookmark)
    return bookmark
}

export async function deleteBookmark(id: string): Promise<void> {
    const db = await getDB()
    await db.delete('bookmarks', id)
}

export async function getBookmarksByBook(bookId: string): Promise<Bookmark[]> {
    const db = await getDB()
    return db.getAllFromIndex('bookmarks', 'by-bookId', bookId)
}

export async function getBookmarkForPage(bookId: string, pageNumber: number): Promise<Bookmark | undefined> {
    const bookmarks = await getBookmarksByBook(bookId)
    return bookmarks.find((bm) => bm.pageNumber === pageNumber)
}
