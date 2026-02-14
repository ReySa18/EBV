import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
    {
        path: '/',
        label: 'Home',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
    },
    {
        path: '/library',
        label: 'Library',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
        ),
    },
    {
        path: '/history',
        label: 'History',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
    },
    {
        path: '/settings',
        label: 'Settings',
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
        ),
    },
]

export default function BottomNav() {
    const location = useLocation()

    // Hide nav in reader
    if (location.pathname.startsWith('/reader')) return null

    return (
        <nav className="bottom-nav glass">
            {navItems.map((item) => (
                <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                        `bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`
                    }
                    end={item.path === '/'}
                >
                    <span className="bottom-nav__icon">{item.icon}</span>
                    <span className="bottom-nav__label">{item.label}</span>
                </NavLink>
            ))}

            <style>{`
        .bottom-nav {
          position: fixed;
          bottom: 16px;
          left: 16px;
          right: 16px;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-around;
          padding: 8px 12px;
          border-radius: 24px;
          box-shadow: 0 8px 32px var(--shadow-lg);
        }
        .bottom-nav__item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 8px 16px;
          border-radius: 16px;
          color: var(--text-muted);
          text-decoration: none;
          transition: all 0.25s ease;
          position: relative;
        }
        .bottom-nav__item:hover {
          color: var(--accent);
        }
        .bottom-nav__item--active {
          color: var(--accent);
          background: var(--accent-light);
        }
        .bottom-nav__icon {
          display: flex;
          transition: transform 0.2s ease;
        }
        .bottom-nav__item--active .bottom-nav__icon {
          transform: scale(1.1);
        }
        .bottom-nav__label {
          font-size: 0.625rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        @media (min-width: 640px) {
          .bottom-nav {
            left: 50%;
            right: auto;
            transform: translateX(-50%);
            max-width: 420px;
            width: 100%;
          }
        }
      `}</style>
        </nav>
    )
}
