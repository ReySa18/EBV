import { useEffect, useRef, useCallback, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useReaderStore } from '@/store/useReaderStore'
import { renderPage } from '@/services/pdfService'

export default function Reader() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const containerRef = useRef<HTMLDivElement>(null)
    const [pageInput, setPageInput] = useState('')
    const [showBookmarks, setShowBookmarks] = useState(false)
    const [rendering, setRendering] = useState(false)

    const {
        currentBook,
        currentPage,
        totalPages,
        zoom,
        fitWidth,
        bookmarks,
        showUI,
        loading,
        openBook,
        closeBook,
        setPage,
        nextPage,
        prevPage,
        zoomIn,
        zoomOut,
        toggleFitWidth,
        toggleUI,
        toggleBookmark,
        isCurrentPageBookmarked,
    } = useReaderStore()

    // Open book on mount
    useEffect(() => {
        if (id) openBook(id)
        return () => closeBook()
    }, [id, openBook, closeBook])

    // Render page when it changes
    useEffect(() => {
        if (!currentBook || !canvasRef.current) return

        let cancelled = false
        setRendering(true)

        const containerWidth = containerRef.current?.clientWidth || window.innerWidth

        renderPage(
            currentBook.file,
            currentPage,
            canvasRef.current,
            fitWidth ? 1.0 : zoom,
            fitWidth ? containerWidth - 16 : undefined
        )
            .then(() => {
                if (!cancelled) setRendering(false)
            })
            .catch(() => {
                if (!cancelled) setRendering(false)
            })

        return () => {
            cancelled = true
        }
    }, [currentBook, currentPage, zoom, fitWidth])

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault()
                nextPage()
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault()
                prevPage()
            } else if (e.key === 'Escape') {
                navigate(-1)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [nextPage, prevPage, navigate])

    // Touch swipe
    const touchStartX = useRef(0)
    const touchStartY = useRef(0)
    const handleTouchStart = useCallback((e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX
        touchStartY.current = e.touches[0].clientY
    }, [])

    const handleTouchEnd = useCallback(
        (e: React.TouchEvent) => {
            const dx = e.changedTouches[0].clientX - touchStartX.current
            const dy = e.changedTouches[0].clientY - touchStartY.current
            if (Math.abs(dx) > 60 && Math.abs(dy) < 80) {
                if (dx < 0) nextPage()
                else prevPage()
            }
        },
        [nextPage, prevPage]
    )

    const handlePageJump = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault()
            const page = parseInt(pageInput, 10)
            if (!isNaN(page)) {
                setPage(page)
                setPageInput('')
            }
        },
        [pageInput, setPage]
    )

    if (loading) {
        return (
            <div className="reader-loading">
                <div className="reader-spinner" />
                <p>Opening book...</p>
            </div>
        )
    }

    if (!currentBook) {
        return (
            <div className="reader-loading">
                <p>Book not found</p>
                <button className="btn-primary" onClick={() => navigate('/library')}>
                    Back to Library
                </button>
            </div>
        )
    }

    const bookmarked = isCurrentPageBookmarked()

    return (
        <div className="reader" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            {/* Top Bar */}
            <div className={`reader-topbar glass ${showUI ? '' : 'reader-topbar--hidden'}`}>
                <button className="btn-icon" onClick={() => navigate(-1)}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
                <h2 className="reader-topbar__title">{currentBook.title}</h2>
                <div className="reader-topbar__actions">
                    <button className="btn-icon" onClick={toggleBookmark}>
                        {bookmarked ? (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--accent)" strokeWidth="2">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                        ) : (
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                        )}
                    </button>
                    <button className="btn-icon" onClick={() => setShowBookmarks(!showBookmarks)}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="8" y1="6" x2="21" y2="6" />
                            <line x1="8" y1="12" x2="21" y2="12" />
                            <line x1="8" y1="18" x2="21" y2="18" />
                            <line x1="3" y1="6" x2="3.01" y2="6" />
                            <line x1="3" y1="12" x2="3.01" y2="12" />
                            <line x1="3" y1="18" x2="3.01" y2="18" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Canvas Area */}
            <div
                ref={containerRef}
                className="reader-canvas-container"
                onClick={toggleUI}
            >
                {rendering && (
                    <div className="reader-page-spinner">
                        <div className="reader-spinner" />
                    </div>
                )}
                <canvas ref={canvasRef} className="reader-canvas" />
            </div>

            {/* Bottom Controls */}
            <div className={`reader-bottom glass ${showUI ? '' : 'reader-bottom--hidden'}`}>
                <div className="reader-controls">
                    <button className="btn-icon" onClick={prevPage} disabled={currentPage <= 1}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>

                    <form onSubmit={handlePageJump} className="reader-page-info">
                        <input
                            type="number"
                            value={pageInput || currentPage}
                            onChange={(e) => setPageInput(e.target.value)}
                            onFocus={() => setPageInput(String(currentPage))}
                            onBlur={() => setPageInput('')}
                            className="reader-page-input"
                            min={1}
                            max={totalPages}
                        />
                        <span className="reader-page-total">/ {totalPages}</span>
                    </form>

                    <button className="btn-icon" onClick={nextPage} disabled={currentPage >= totalPages}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </div>

                <div className="reader-zoom">
                    <button className="btn-icon" onClick={zoomOut}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                    </button>
                    <button
                        className={`reader-fit-btn ${fitWidth ? 'reader-fit-btn--active' : ''}`}
                        onClick={toggleFitWidth}
                    >
                        Fit
                    </button>
                    <button className="btn-icon" onClick={zoomIn}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            <line x1="11" y1="8" x2="11" y2="14" />
                            <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Page Progress */}
            <div className="reader-progress">
                <div
                    className="reader-progress__fill"
                    style={{ width: `${(currentPage / totalPages) * 100}%` }}
                />
            </div>

            {/* Bookmarks Panel */}
            {showBookmarks && (
                <>
                    <div className="reader-bm-overlay" onClick={() => setShowBookmarks(false)} />
                    <div className="reader-bm-panel glass animate-slide-up">
                        <div className="reader-bm-header">
                            <h3>Bookmarks</h3>
                            <button className="btn-icon" onClick={() => setShowBookmarks(false)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </button>
                        </div>
                        {bookmarks.length === 0 ? (
                            <p className="reader-bm-empty">No bookmarks yet. Tap the bookmark icon to add one.</p>
                        ) : (
                            <div className="reader-bm-list">
                                {bookmarks
                                    .sort((a, b) => a.pageNumber - b.pageNumber)
                                    .map((bm) => (
                                        <button
                                            key={bm.id}
                                            className="reader-bm-item"
                                            onClick={() => {
                                                setPage(bm.pageNumber)
                                                setShowBookmarks(false)
                                            }}
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--accent)" stroke="var(--accent)" strokeWidth="2">
                                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                                            </svg>
                                            <span>Page {bm.pageNumber}</span>
                                        </button>
                                    ))}
                            </div>
                        )}
                    </div>
                </>
            )}

            <style>{`
        .reader {
          position: fixed;
          inset: 0;
          background: var(--bg-primary);
          display: flex;
          flex-direction: column;
          z-index: 300;
        }

        .reader-loading {
          position: fixed;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 16px;
          color: var(--text-muted);
          background: var(--bg-primary);
          z-index: 300;
        }
        .reader-spinner {
          width: 32px;
          height: 32px;
          border: 3px solid var(--border);
          border-top-color: var(--accent);
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .reader-topbar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 310;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          padding-top: max(8px, env(safe-area-inset-top));
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .reader-topbar--hidden {
          transform: translateY(-100%);
          opacity: 0;
          pointer-events: none;
        }
        .reader-topbar__title {
          flex: 1;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .reader-topbar__actions {
          display: flex;
          gap: 4px;
        }

        .reader-canvas-container {
          flex: 1;
          overflow: auto;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          padding: 8px;
          position: relative;
        }
        .reader-canvas {
          max-width: 100%;
          height: auto;
          display: block;
        }
        .reader-page-spinner {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 305;
        }

        .reader-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 310;
          padding: 12px 16px;
          padding-bottom: max(12px, env(safe-area-inset-bottom));
          display: flex;
          flex-direction: column;
          gap: 8px;
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .reader-bottom--hidden {
          transform: translateY(100%);
          opacity: 0;
          pointer-events: none;
        }

        .reader-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
        }
        .reader-page-info {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .reader-page-input {
          width: 52px;
          text-align: center;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 6px 4px;
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 0.875rem;
          font-family: inherit;
          font-weight: 600;
          outline: none;
          -moz-appearance: textfield;
        }
        .reader-page-input::-webkit-outer-spin-button,
        .reader-page-input::-webkit-inner-spin-button {
          -webkit-appearance: none;
        }
        .reader-page-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 2px var(--accent-light);
        }
        .reader-page-total {
          font-size: 0.8125rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .reader-zoom {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .reader-fit-btn {
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 6px 14px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }
        .reader-fit-btn--active {
          background: var(--accent);
          border-color: var(--accent);
          color: white;
        }

        .reader-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--border);
          z-index: 320;
        }
        .reader-progress__fill {
          height: 100%;
          background: var(--accent);
          transition: width 0.3s ease;
        }

        .reader-bm-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.4);
          z-index: 400;
        }
        .reader-bm-panel {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          max-height: 60vh;
          z-index: 401;
          border-radius: 20px 20px 0 0;
          padding: 20px;
          overflow-y: auto;
        }
        .reader-bm-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .reader-bm-header h3 {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
        }
        .reader-bm-empty {
          text-align: center;
          color: var(--text-muted);
          font-size: 0.8125rem;
          padding: 20px;
        }
        .reader-bm-list {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .reader-bm-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border: none;
          background: transparent;
          border-radius: 12px;
          cursor: pointer;
          color: var(--text-primary);
          font-size: 0.875rem;
          font-family: inherit;
          transition: background 0.15s ease;
          text-align: left;
          width: 100%;
        }
        .reader-bm-item:hover {
          background: var(--accent-light);
        }
      `}</style>
        </div>
    )
}
