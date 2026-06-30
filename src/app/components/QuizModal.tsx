import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SummerReadingQuiz } from './SummerReadingQuiz';
import { motion } from 'motion/react';

interface Props {
  onClose: () => void;
}

export function QuizModal({ onClose }: Props) {
  // Lock body scroll while modal is open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <motion.div
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        style={{
          background: '#fff',
          borderRadius: 16,
          width: '100%',
          maxWidth: 680,
          maxHeight: '90vh',
          overflowY: 'auto',
          position: 'relative',
          boxShadow: '0 24px 64px rgba(0,0,0,0.22)',
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #f0f0f0',
          position: 'sticky', top: 0, background: '#fff', zIndex: 10,
          borderRadius: '16px 16px 0 0',
        }}>
          <div>
            <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
              color: '#FF291B', margin: 0, fontFamily: 'inherit' }}>
              Summer Reads · 2026
            </p>
            <p style={{ fontSize: 15, fontFamily: 'Fraunces, Georgia, serif', fontWeight: 600,
              margin: '2px 0 0', color: '#111' }}>
              Find your next book
            </p>
          </div>
          <button onClick={onClose}
            style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid #e5e5e5',
              background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: '#666', flexShrink: 0 }}
            onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
            onMouseLeave={e => e.currentTarget.style.background = '#fff'}
          >
            <X size={16} />
          </button>
        </div>

        {/* Quiz content */}
        <SummerReadingQuiz />
      </motion.div>
    </div>
  );
}
