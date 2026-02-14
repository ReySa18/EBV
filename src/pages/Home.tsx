import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookStore } from '@/store/useBookStore'
import type { Book } from '@/db/indexedDB'

export default function Home() {
    const navigate = useNavigate()
    const { books, loadBooks } = useBookStore()
    const [lastRead, setLastRead] = useState<Book | null>(null)

    useEffect(() => {
        loadBooks()
    }, [loadBooks])

    useEffect(() => {
        if (books.length > 0) {
            const sorted = [...books].sort((a, b) => b.lastOpenedAt - a.lastOpenedAt)
            setLastRead(sorted[0])
        }
    }, [books])

    return (
        <div className="page animate-fade-in">
            {/* Hero Section */}
            <div className="home-hero">
                <div className="home-hero__icon">📚</div>
                <h1 className="home-hero__title">EBV Reader</h1>
                <p className="home-hero__subtitle">Your offline eBook companion</p>
            </div>

            {/* Stats */}
            <div className="home-stats">
                <div className="home-stat card">
                    <span className="home-stat__number">{books.length}</span>
                    <span className="home-stat__label">Books</span>
                </div>
                <div className="home-stat card">
                    <span className="home-stat__number">
                        {books.filter((b) => b.lastReadPage > 1).length}
                    </span>
                    <span className="home-stat__label">In Progress</span>
                </div>
                <div className="home-stat card">
                    <span className="home-stat__number">
                        {books.filter((b) => b.lastReadPage >= b.totalPages).length}
                    </span>
                    <span className="home-stat__label">Completed</span>
                </div>
            </div>

            {/* Continue Reading */}
            {lastRead && (
                <div className="home-section animate-slide-up">
                    <h2 className="home-section__title">Continue Reading</h2>
                    <div
                        className="home-continue card"
                        onClick={() => navigate(`/reader/${lastRead.id}`)}
                    >
                        <div className="home-continue__icon">📖</div>
                        <div className="home-continue__info">
                            <h3 className="home-continue__title">{lastRead.title}</h3>
                            <p className="home-continue__progress">
                                Page {lastRead.lastReadPage} of {lastRead.totalPages}
                                <span className="home-continue__percent">
                                    {' '}
                                    · {Math.round((lastRead.lastReadPage / lastRead.totalPages) * 100)}%
                                </span>
                            </p>
                            <div className="home-continue__bar">
                                <div
                                    className="home-continue__bar-fill"
                                    style={{
                                        width: `${(lastRead.lastReadPage / lastRead.totalPages) * 100}%`,
                                    }}
                                />
                            </div>
                        </div>
                        <div className="home-continue__arrow">→</div>
                    </div>
                </div>
            )}

            {/* Quick Actions */}
            <div className="home-section animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <h2 className="home-section__title">Quick Actions</h2>
                <div className="home-actions">
                    <button className="btn-primary" onClick={() => navigate('/library')} style={{ flex: 1 }}>
                        📁 Go to Library
                    </button>
                    <button className="btn-ghost" onClick={() => navigate('/history')} style={{ flex: 1 }}>
                        🕐 History
                    </button>
                </div>
            </div>

            {/* Empty state */}
            {books.length === 0 && (
                <div className="home-empty animate-fade-in">
                    <div className="home-empty__icon">📥</div>
                    <p className="home-empty__text">No books yet. Start by importing a PDF!</p>
                    <button className="btn-primary" onClick={() => navigate('/library')}>
                        Open Library
                    </button>
                </div>
            )}

            <style>{`
        .home-hero {
          text-align: center;
          padding: 32px 0 24px;
        }
        .home-hero__icon {
          font-size: 3rem;
          margin-bottom: 8px;
          filter: drop-shadow(0 4px 8px var(--shadow));
        }
        .home-hero__title {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
          background: linear-gradient(135deg, var(--accent), var(--accent-hover));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .home-hero__subtitle {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .home-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 28px;
        }
        .home-stat {
          text-align: center;
          padding: 16px 8px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .home-stat:hover {
          transform: none;
        }
        .home-stat__number {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--accent);
        }
        .home-stat__label {
          font-size: 0.6875rem;
          color: var(--text-muted);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .home-section {
          margin-bottom: 24px;
        }
        .home-section__title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 12px;
        }

        .home-continue {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          cursor: pointer;
        }
        .home-continue__icon {
          font-size: 2rem;
          flex-shrink: 0;
        }
        .home-continue__info {
          flex: 1;
          min-width: 0;
        }
        .home-continue__title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }
        .home-continue__progress {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .home-continue__percent {
          color: var(--accent);
          font-weight: 600;
        }
        .home-continue__bar {
          height: 4px;
          border-radius: 2px;
          background: var(--bg-tertiary);
          overflow: hidden;
        }
        .home-continue__bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent-hover));
          border-radius: 2px;
          transition: width 0.3s ease;
        }
        .home-continue__arrow {
          font-size: 1.25rem;
          color: var(--text-muted);
          flex-shrink: 0;
        }

        .home-actions {
          display: flex;
          gap: 12px;
        }

        .home-empty {
          text-align: center;
          padding: 48px 20px;
        }
        .home-empty__icon {
          font-size: 3rem;
          margin-bottom: 12px;
        }
        .home-empty__text {
          color: var(--text-muted);
          font-size: 0.875rem;
          margin-bottom: 20px;
        }
      `}</style>
        </div>
    )
}
