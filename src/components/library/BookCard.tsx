import { useEffect, useRef, useState, useCallback } from 'react'
import { renderPageThumbnail } from '@/services/pdfService'

interface BookCardProps {
    id: string
    title: string
    file: Blob
    totalPages: number
    lastReadPage: number
    lastOpenedAt: number
    onOpen: (id: string) => void
    onDelete: (id: string) => void
}

export default function BookCard({
    id,
    title,
    file,
    totalPages,
    lastReadPage,
    onOpen,
    onDelete,
}: BookCardProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [thumbnailReady, setThumbnailReady] = useState(false)
    const [showMenu, setShowMenu] = useState(false)
    const progress = totalPages > 0 ? Math.round((lastReadPage / totalPages) * 100) : 0

    useEffect(() => {
        if (canvasRef.current && file) {
            renderPageThumbnail(file, canvasRef.current, 240)
                .then(() => setThumbnailReady(true))
                .catch(() => { })
        }
    }, [file])

    const handleContextMenu = useCallback((e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault()
        setShowMenu(true)
    }, [])

    return (
        <div
            className="book-card animate-fade-in"
            onClick={() => onOpen(id)}
            onContextMenu={handleContextMenu}
        >
            <div className="book-card__cover">
                <canvas
                    ref={canvasRef}
                    style={{
                        opacity: thumbnailReady ? 1 : 0,
                        transition: 'opacity 0.3s ease',
                    }}
                />
                {!thumbnailReady && (
                    <div className="book-card__placeholder">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                    </div>
                )}
                {/* Progress bar */}
                <div className="book-card__progress-bar">
                    <div
                        className="book-card__progress-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            <div className="book-card__info">
                <h3 className="book-card__title">{title}</h3>
                <p className="book-card__meta">
                    {lastReadPage} / {totalPages} pages
                </p>
            </div>

            {/* Context menu */}
            {showMenu && (
                <>
                    <div className="book-card__overlay" onClick={(e) => { e.stopPropagation(); setShowMenu(false) }} />
                    <div className="book-card__menu animate-scale-in" onClick={(e) => e.stopPropagation()}>
                        <button
                            className="book-card__menu-item"
                            onClick={() => { onOpen(id); setShowMenu(false) }}
                        >
                            📖 Open
                        </button>
                        <button
                            className="book-card__menu-item book-card__menu-item--danger"
                            onClick={() => { onDelete(id); setShowMenu(false) }}
                        >
                            🗑️ Delete
                        </button>
                    </div>
                </>
            )}

            <style>{`
        .book-card {
          position: relative;
          cursor: pointer;
          border-radius: 16px;
          overflow: hidden;
          background: var(--bg-card);
          border: 1px solid var(--border);
          box-shadow: 0 4px 12px var(--shadow);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .book-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px var(--shadow-lg);
        }
        .book-card:active {
          transform: translateY(-2px);
        }
        .book-card__cover {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 4;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
        }
        .book-card__cover canvas {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover;
        }
        .book-card__placeholder {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }
        .book-card__progress-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: rgba(0,0,0,0.2);
        }
        .book-card__progress-fill {
          height: 100%;
          background: var(--accent);
          transition: width 0.3s ease;
          border-radius: 0 3px 3px 0;
        }
        .book-card__info {
          padding: 12px;
        }
        .book-card__title {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-primary);
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 4px;
        }
        .book-card__meta {
          font-size: 0.6875rem;
          color: var(--text-muted);
        }
        .book-card__overlay {
          position: fixed;
          inset: 0;
          z-index: 50;
        }
        .book-card__menu {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 51;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 4px;
          box-shadow: 0 8px 32px var(--shadow-lg);
          min-width: 140px;
        }
        .book-card__menu-item {
          width: 100%;
          border: none;
          background: transparent;
          padding: 10px 16px;
          font-size: 0.8125rem;
          text-align: left;
          cursor: pointer;
          border-radius: 8px;
          color: var(--text-primary);
          transition: background 0.15s ease;
        }
        .book-card__menu-item:hover {
          background: var(--accent-light);
        }
        .book-card__menu-item--danger {
          color: var(--danger);
        }
        .book-card__menu-item--danger:hover {
          background: rgba(239, 68, 68, 0.1);
        }
      `}</style>
        </div>
    )
}
