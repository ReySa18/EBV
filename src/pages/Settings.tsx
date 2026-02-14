import { useSettingsStore, type Theme } from '@/store/useSettingsStore'

const themes: { value: Theme; label: string; preview: string }[] = [
  { value: 'light', label: 'Light', preview: '#f8f9fa' },
  { value: 'dark', label: 'Dark', preview: '#0f0f1a' },
  { value: 'sepia', label: 'Sepia', preview: '#f4ecd8' },
]

export default function Settings() {
  const {
    theme,
    defaultZoom,
    pageTransition,
    setTheme,
    setDefaultZoom,
    togglePageTransition,
  } = useSettingsStore()

  return (
    <div className="page animate-fade-in">
      <h1 className="settings-title">Settings</h1>

      {/* Theme Section */}
      <div className="settings-section">
        <h2 className="settings-section__title">Theme</h2>
        <div className="settings-themes">
          {themes.map((t) => (
            <button
              key={t.value}
              className={`settings-theme-btn ${theme === t.value ? 'settings-theme-btn--active' : ''}`}
              onClick={() => setTheme(t.value)}
            >
              <div
                className="settings-theme-preview"
                style={{ background: t.preview }}
              />
              <span className="settings-theme-label">{t.label}</span>
              {theme === t.value && (
                <svg className="settings-theme-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Reader Settings */}
      <div className="settings-section">
        <h2 className="settings-section__title">Reader</h2>

        <div className="settings-item">
          <div className="settings-item__info">
            <span className="settings-item__label">Default Zoom</span>
            <span className="settings-item__value">{Math.round(defaultZoom * 100)}%</span>
          </div>
          <input
            type="range"
            min="50"
            max="200"
            step="25"
            value={defaultZoom * 100}
            onChange={(e) => setDefaultZoom(parseInt(e.target.value) / 100)}
            className="settings-slider"
          />
        </div>

        <div className="settings-item settings-item--toggle">
          <div className="settings-item__info">
            <span className="settings-item__label">Page Transitions</span>
            <span className="settings-item__desc">Animate between pages</span>
          </div>
          <button
            className={`settings-toggle ${pageTransition ? 'settings-toggle--on' : ''}`}
            onClick={togglePageTransition}
          >
            <div className="settings-toggle__knob" />
          </button>
        </div>
      </div>

      {/* About */}
      <div className="settings-section">
        <h2 className="settings-section__title">About</h2>
        <div className="settings-about card">
          <div className="settings-about__name">📚 EBV Reader</div>
          <div className="settings-about__version">Version 1.0.0</div>
          <p className="settings-about__desc">
            Offline PWA eBook Reader. Your books stay on your device — no cloud, no tracking.
          </p>
          <div className="settings-about__divider" />
          <div className="settings-about__author">
            <span>Created by</span>
            <strong>Reymondo Saputra S</strong>
            <a href="https://github.com/ReySa18" target="_blank" rel="noopener noreferrer" className="settings-about__link">
              @ReySa18
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .settings-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 24px;
        }

        .settings-section {
          margin-bottom: 28px;
        }
        .settings-section__title {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          margin-bottom: 12px;
        }

        .settings-themes {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .settings-theme-btn {
          position: relative;
          background: var(--bg-card);
          border: 2px solid var(--border);
          border-radius: 16px;
          padding: 12px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          font-family: inherit;
        }
        .settings-theme-btn--active {
          border-color: var(--accent);
          box-shadow: 0 0 0 3px var(--accent-light);
        }
        .settings-theme-preview {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          border: 1px solid rgba(0,0,0,0.1);
        }
        .settings-theme-label {
          font-size: 0.8125rem;
          font-weight: 500;
          color: var(--text-primary);
        }
        .settings-theme-check {
          position: absolute;
          top: 8px;
          right: 8px;
        }

        .settings-item {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 16px;
          margin-bottom: 12px;
        }
        .settings-item--toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .settings-item__info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }
        .settings-item--toggle .settings-item__info {
          margin-bottom: 0;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
        }
        .settings-item__label {
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-primary);
        }
        .settings-item__value {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--accent);
        }
        .settings-item__desc {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .settings-slider {
          width: 100%;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          background: var(--border);
          border-radius: 2px;
          outline: none;
        }
        .settings-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          box-shadow: 0 2px 6px var(--shadow);
        }
        .settings-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: var(--accent);
          cursor: pointer;
          border: none;
        }

        .settings-toggle {
          width: 48px;
          height: 28px;
          border-radius: 14px;
          border: none;
          background: var(--border);
          cursor: pointer;
          position: relative;
          transition: background 0.25s ease;
          flex-shrink: 0;
        }
        .settings-toggle--on {
          background: var(--accent);
        }
        .settings-toggle__knob {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          transition: transform 0.25s ease;
        }
        .settings-toggle--on .settings-toggle__knob {
          transform: translateX(20px);
        }

        .settings-about {
          padding: 20px;
          text-align: center;
        }
        .settings-about:hover {
          transform: none;
        }
        .settings-about__name {
          font-size: 1.125rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }
        .settings-about__version {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 12px;
        }
        .settings-about__desc {
          font-size: 0.8125rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }
        .settings-about__divider {
          height: 1px;
          background: var(--border);
          margin: 16px 0;
        }
        .settings-about__author {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          font-size: 0.8125rem;
          color: var(--text-muted);
        }
        .settings-about__author strong {
          font-size: 0.9375rem;
          color: var(--text-primary);
        }
        .settings-about__link {
          color: var(--accent);
          text-decoration: none;
          font-weight: 500;
          transition: opacity 0.2s ease;
        }
        .settings-about__link:hover {
          opacity: 0.8;
          text-decoration: underline;
        }
      `}</style>
    </div>
  )
}
