import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookStore } from '@/store/useBookStore'

export default function History() {
    const navigate = useNavigate()
    const { books, loadBooks } = useBookStore()

    useEffect(() => {
        loadBooks()
    }, [loadBooks])

    // Sort by last opened date, filter only books that have been opened
    const historyBooks = [...books]
        .filter((b) => b.lastOpenedAt > 0)
        .sort((a, b) => b.lastOpenedAt - a.lastOpenedAt)

    function formatDate(ts: number): string {
        const now = Date.now()
        const diff = now - ts
        const minutes = Math.floor(diff / 60000)
        const hours = Math.floor(diff / 3600000)
        const days = Math.floor(diff / 86400000)

        if (minutes < 1) return 'Just now'
        if (minutes < 60) return `${minutes}m ago`
        if (hours < 24) return `${hours}h ago`
        if (days < 7) return `${days}d ago`
        return new Date(ts).toLocaleDateString()
    }

    return (
        <div className="page animate-fade-in">
            <h1 className="history-title">History</h1>

            {historyBooks.length === 0 ? (
                <div className="history-empty">
                    <div className="history-empty__icon">🕐</div>
                    <p>No reading history yet</p>
                    <p className="history-empty__hint">Books you open will appear here</p>
                </div>
            ) : (
                <div className="history-list">
                    {historyBooks.map((book, index) => {
                        const progress = Math.round((book.lastReadPage / book.totalPages) * 100)
                        return (
                            <div
                                key={book.id}
                                className="history-item card animate-fade-in"
                                style={{ animationDelay: `${index * 0.05}s` }}
                                onClick={() => navigate(`/reader/${book.id}`)}
                            >
                                <div className="history-item__icon">📖</div>
                                <div className="history-item__info">
                                    <h3 className="history-item__title">{book.title}</h3>
                                    <p className="history-item__meta">
                                        Page {book.lastReadPage}/{book.totalPages} · {progress}%
                                    </p>
                                    <div className="history-item__bar">
                                        <div
                                            className="history-item__bar-fill"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>
                                <div className="history-item__time">{formatDate(book.lastOpenedAt)}</div>
                            </div>
                        )
                    })}
                </div>
            )}

            <style>{`
        .history-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 20px;
        }

        .history-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          gap: 8px;
          color: var(--text-muted);
          font-size: 0.875rem;
        }
        .history-empty__icon {
          font-size: 3rem;
          margin-bottom: 4px;
        }
        .history-empty__hint {
          font-size: 0.75rem;
        }

        .history-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .history-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          cursor: pointer;
        }
        .history-item:hover {
          transform: translateY(-1px);
        }
        .history-item__icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        .history-item__info {
          flex: 1;
          min-width: 0;
        }
        .history-item__title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }
        .history-item__meta {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 6px;
        }
        .history-item__bar {
          height: 3px;
          border-radius: 2px;
          background: var(--bg-tertiary);
          overflow: hidden;
        }
        .history-item__bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent-hover));
          border-radius: 2px;
        }
        .history-item__time {
          font-size: 0.6875rem;
          color: var(--text-muted);
          white-space: nowrap;
          flex-shrink: 0;
        }
      `}</style>
        </div>
    )
}
