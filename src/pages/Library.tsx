import { useEffect, useRef, useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookStore } from '@/store/useBookStore'
import type { SortMode } from '@/store/useBookStore'
import { getPageCount } from '@/services/pdfService'
import BookCard from '@/components/library/BookCard'

const sortOptions: { value: SortMode; label: string }[] = [
    { value: 'last-opened', label: '🕐 Last Opened' },
    { value: 'recently-added', label: '🆕 Recently Added' },
    { value: 'a-z', label: '🔤 A → Z' },
    { value: 'z-a', label: '🔤 Z → A' },
]

export default function Library() {
    const navigate = useNavigate()
    const fileInputRef = useRef<HTMLInputElement>(null)
    const {
        loading,
        searchQuery,
        sortMode,
        loadBooks,
        addBook,
        deleteBook,
        setSearchQuery,
        setSortMode,
        getFilteredBooks,
    } = useBookStore()

    const [uploading, setUploading] = useState(false)
    const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null)

    useEffect(() => {
        loadBooks()
    }, [loadBooks])

    const handleFileUpload = useCallback(
        async (e: React.ChangeEvent<HTMLInputElement>) => {
            const files = e.target.files
            if (!files || files.length === 0) return

            setUploading(true)
            try {
                for (let i = 0; i < files.length; i++) {
                    const file = files[i]
                    if (file.type !== 'application/pdf') continue

                    const title = file.name.replace(/\.pdf$/i, '')
                    const totalPages = await getPageCount(file)
                    await addBook(file, title, totalPages)
                }
            } catch (err) {
                console.error('Upload failed:', err)
            } finally {
                setUploading(false)
                if (fileInputRef.current) fileInputRef.current.value = ''
            }
        },
        [addBook]
    )

    const handleDelete = useCallback(
        async (id: string) => {
            setShowConfirmDelete(id)
        },
        []
    )

    const confirmDelete = useCallback(async () => {
        if (showConfirmDelete) {
            await deleteBook(showConfirmDelete)
            setShowConfirmDelete(null)
        }
    }, [showConfirmDelete, deleteBook])

    const filteredBooks = getFilteredBooks()

    const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined)
    const handleSearchChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            clearTimeout(debounceRef.current)
            debounceRef.current = setTimeout(() => {
                setSearchQuery(e.target.value)
            }, 200)
        },
        [setSearchQuery]
    )

    return (
        <div className="page animate-fade-in">
            <div className="library-header">
                <h1 className="library-title">Library</h1>
                <button
                    className="btn-primary"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                >
                    {uploading ? (
                        <span className="library-spinner" />
                    ) : (
                        <>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Add PDF
                        </>
                    )}
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    multiple
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                />
            </div>

            {/* Search & Sort */}
            <div className="library-controls">
                <div className="library-search">
                    <svg className="library-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search books..."
                        defaultValue={searchQuery}
                        onChange={handleSearchChange}
                        className="library-search__input"
                    />
                </div>
                <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="library-sort"
                >
                    {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Book Grid */}
            {loading ? (
                <div className="library-loading">
                    <div className="library-spinner library-spinner--lg" />
                    <p>Loading library...</p>
                </div>
            ) : filteredBooks.length === 0 ? (
                <div className="library-empty">
                    {searchQuery ? (
                        <>
                            <div className="library-empty__icon">🔍</div>
                            <p>No books match "{searchQuery}"</p>
                        </>
                    ) : (
                        <>
                            <div className="library-empty__icon">📚</div>
                            <p>Your library is empty</p>
                            <p className="library-empty__hint">Tap "Add PDF" to import your first book</p>
                        </>
                    )}
                </div>
            ) : (
                <div className="library-grid">
                    {filteredBooks.map((book) => (
                        <BookCard
                            key={book.id}
                            id={book.id}
                            title={book.title}
                            file={book.file}
                            totalPages={book.totalPages}
                            lastReadPage={book.lastReadPage}
                            lastOpenedAt={book.lastOpenedAt}
                            onOpen={(id) => navigate(`/reader/${id}`)}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showConfirmDelete && (
                <div className="modal-overlay" onClick={() => setShowConfirmDelete(null)}>
                    <div className="modal animate-scale-in" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal__title">Delete Book?</h3>
                        <p className="modal__text">
                            This will permanently delete this book and all its bookmarks.
                        </p>
                        <div className="modal__actions">
                            <button className="btn-ghost" onClick={() => setShowConfirmDelete(null)}>
                                Cancel
                            </button>
                            <button className="btn-danger" onClick={confirmDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        .library-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .library-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .library-controls {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
        }
        .library-search {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
        }
        .library-search__icon {
          position: absolute;
          left: 14px;
          color: var(--text-muted);
          pointer-events: none;
        }
        .library-search__input {
          width: 100%;
          padding: 10px 14px 10px 40px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 0.875rem;
          font-family: inherit;
          outline: none;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .library-search__input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-light);
        }
        .library-sort {
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid var(--border);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 0.8125rem;
          font-family: inherit;
          cursor: pointer;
          outline: none;
          min-width: 140px;
        }
        .library-sort:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-light);
        }

        .library-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 16px;
        }
        @media (min-width: 480px) {
          .library-grid {
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          }
        }

        .library-loading, .library-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          gap: 12px;
          color: var(--text-muted);
          font-size: 0.875rem;
        }
        .library-empty__icon {
          font-size: 3rem;
        }
        .library-empty__hint {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .library-spinner {
          width: 18px;
          height: 18px;
          border: 2px solid transparent;
          border-top-color: currentColor;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        .library-spinner--lg {
          width: 32px;
          height: 32px;
          border-width: 3px;
          border-top-color: var(--accent);
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .modal {
          background: var(--bg-card);
          border-radius: 20px;
          padding: 24px;
          max-width: 340px;
          width: 100%;
          box-shadow: 0 16px 48px var(--shadow-lg);
        }
        .modal__title {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 8px;
        }
        .modal__text {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 20px;
          line-height: 1.5;
        }
        .modal__actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
      `}</style>
        </div>
    )
}
