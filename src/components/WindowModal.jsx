import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function WindowModal({ title, subtitle, accent = '#f5b95b', icon: Icon, onClose, children }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="retro-window" style={{ borderColor: accent }}>
        <div className="retro-titlebar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <div style={{ display: 'flex', gap: '6px', marginRight: '4px' }}>
              <span style={{ width: 10, height: 10, borderRadius: '99px', background: '#f87171', display: 'block' }} />
              <span style={{ width: 10, height: 10, borderRadius: '99px', background: '#fbbf24', display: 'block' }} />
              <span style={{ width: 10, height: 10, borderRadius: '99px', background: '#4ade80', display: 'block' }} />
            </div>
            {Icon && <Icon size={17} color={accent} style={{ flexShrink: 0 }} />}
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '12px',
                  color: '#fff6e5',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {title}
              </div>
              {subtitle && (
                <div style={{ fontSize: '11.5px', color: '#bdaac9', marginTop: '1px' }}>{subtitle}</div>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '5px 10px',
              borderRadius: '8px',
              background: '#3d2a4e',
              border: '1.5px solid #6b5380',
              color: '#fff5df',
              fontSize: '11.5px',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            <span>ESC</span>
            <X size={14} />
          </button>
        </div>

        <div className="retro-window-body">{children}</div>
      </div>
    </div>
  );
}
