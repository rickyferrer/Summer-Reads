import { useState } from 'react';
import { READS, LATEST_PICK, GENRE_COLORS, GENRE_SHORT_LABELS, Genre } from '../data/reads';
import type { Recommender } from '../data/reads';
import { BookOpen, ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { QuizModal } from './QuizModal';
import heroImage from '../../imports/summer-reads-illustration.jpg';
import { useIsMobile } from '../utils/useIsMobile';

const C = {
  charcoal:   '#111111',
  cream:      '#FFFFFF',
  creamDeep:  '#F5F5F5',
  creamMat:   '#F2F2F2',
  pool:       '#3AABB8',
  border:     '#E5E5E5',
  borderDeep: '#CCCCCC',
  text:       '#111111',
  textMid:    '#444444',
  textMuted:  '#888888',
  white:      '#FFFFFF',
};

const GENRES: Genre[] = [
  'Historical Fiction & Classics', 'Literary Fiction', 'Thrillers & Mysteries',
  'History & Biography', 'Self-Help, Creativity & Spirituality', 'Business, Careers & Success',
  'Time Travel & Speculative Fiction', 'Memoir & Literary Nonfiction',
  'Romance', 'Science Fiction', 'Fantasy', "Children's Book",
];

const AVATAR_PALETTE = [
  { bg: '#E1F5EE', text: '#085041' },
  { bg: '#FAEEDA', text: '#633806' },
  { bg: '#EEEDFE', text: '#3C3489' },
  { bg: '#FAECE7', text: '#993C1D' },
  { bg: '#E6F1FB', text: '#0C447C' },
  { bg: '#F5EEF8', text: '#6B2D7F' },
  { bg: '#EDFAF3', text: '#1A5C39' },
  { bg: '#FEF3EC', text: '#8B3A0F' },
];

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts[parts.length - 1][0] ?? '')).toUpperCase();
}

function getAvatarColor(name: string) {
  const hash = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
}

function Avatar({ pick, size }: { pick: Recommender; size: number }) {
  if (pick.headshotUrl) {
    return (
      <img src={pick.headshotUrl} alt={pick.name}
        style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0,
          objectFit: 'cover', border: `1.5px solid ${C.border}` }} />
    );
  }
  const { bg, text } = getAvatarColor(pick.name);
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: bg, color: text, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: size * 0.36, fontWeight: 600,
      letterSpacing: '-0.02em', border: `1.5px solid ${C.border}` }}>
      {getInitials(pick.name)}
    </div>
  );
}

type Props = { onSelectPick: (id: string) => void };

export function HubPage({ onSelectPick }: Props) {
  const [activeGenre, setActiveGenre] = useState<Genre | 'All'>('All');
  const [quizOpen, setQuizOpen] = useState(false);
  const isMobile = useIsMobile();

  const filtered = READS.filter(r =>
    activeGenre === 'All' || r.book.genre === activeGenre
  );

  return (
    <div style={{ background: C.cream, minHeight: '100vh', fontFamily: 'inherit' }}>

      {/* ── Hero image with centered text overlay ── */}
      {isMobile ? (
        <>
          <div style={{ position: 'relative', width: '100%', height: 260, overflow: 'hidden' }}>
            <img src={heroImage} alt="Woman reading on a diving board above a summer pool"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 20%', display: 'block' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
              background: `linear-gradient(to bottom, transparent, ${C.cream})` }} />
          </div>
          <div style={{ background: C.cream, textAlign: 'center', padding: '1rem 1.25rem 1.75rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 10,
              letterSpacing: '0.1em', textTransform: 'uppercase', color: C.textMuted, marginBottom: '0.875rem',
              background: C.creamDeep, borderRadius: 999, padding: '3px 12px', border: `0.5px solid ${C.border}` }}>
              <BookOpen size={9} /><span>Summer reads · 2026</span>
            </div>
            <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: '2.5rem', fontWeight: 700,
              lineHeight: 1.0, letterSpacing: '-0.02em', color: C.charcoal, margin: '0 0 0.75rem' }}>
              What Dallas Is Reading This Summer
            </h1>
            <p style={{ fontSize: 19, color: C.textMid, lineHeight: 1.65, margin: 0 }}>
              We asked some of the city's savviest readers for the novels and books that were made to be devoured in the summertime.
            </p>
          </div>
        </>
      ) : (
        <div style={{ position: 'relative', width: '100%', overflow: 'hidden', maxHeight: 380 }}>
          <img src={heroImage} alt="Rooftop pool summer reading scene"
            style={{ width: '100%', display: 'block', objectFit: 'cover', maxHeight: 380 }} />
          {/* Light scrim for text legibility */}
          <div style={{ position: 'absolute', inset: 0,
            background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
            background: `linear-gradient(to bottom, transparent, ${C.cream})` }} />
          {/* Text anchored to the bottom of the hero, centered */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'flex-end',
            textAlign: 'center',
            paddingBottom: '2rem',
          }}>
            <div style={{ maxWidth: 480 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 10,
                letterSpacing: '0.1em', textTransform: 'uppercase', color: C.textMuted, marginBottom: '0.75rem',
                background: 'rgba(255,255,255,0.82)', borderRadius: 999,
                padding: '4px 14px', border: `0.5px solid ${C.border}` }}>
                <BookOpen size={9} /><span>Summer reads · 2026</span>
              </div>
              <h1 style={{
                fontFamily: "'Fraunces', serif", fontSize: 'clamp(1.9rem, 3.5vw, 3rem)',
                fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.02em',
                color: C.charcoal, margin: '0 0 0.75rem',
              }}>
                What Dallas Is Reading<br />This Summer
              </h1>
              <p style={{
                fontSize: 16, color: C.textMid, lineHeight: 1.6, margin: 0,
                textShadow: '0 1px 4px rgba(255,255,255,0.6)',
              }}>
                We asked some of the city's savviest readers for the novels and books
                that were made to be devoured in the summertime.
              </p>
            </div>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
        {!isMobile && <div style={{ height: '1.75rem' }} />}

        {/* ── Today's pick ── */}
        {LATEST_PICK && (
          <div style={{ paddingBottom: '2rem', borderBottom: `0.5px solid ${C.border}` }}>
            <div style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase',
              color: C.pool, fontWeight: 700, marginBottom: 12,
              display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.pool, display: 'inline-block' }} />
              Featured pick
            </div>
            <div onClick={() => onSelectPick(LATEST_PICK.id)}
              style={{ background: C.white, border: `0.5px solid ${C.border}`,
                borderTop: `2.5px solid ${C.pool}`, borderRadius: 14, overflow: 'hidden',
                display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 200px',
                cursor: 'pointer', transition: 'box-shadow 0.2s, transform 0.2s',
                boxShadow: '0 2px 12px rgba(28,32,40,0.06)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(28,32,40,0.10)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(28,32,40,0.06)'; }}>
              <div style={{ padding: isMobile ? '1.25rem' : '2rem', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <span style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.textMuted }}>
                  {LATEST_PICK.book.genre}
                </span>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <Avatar pick={LATEST_PICK} size={44} />
                  <div>
                    <div style={{ fontFamily: "'Fraunces', serif", fontSize: isMobile ? 16 : 20,
                      fontWeight: 600, color: C.text, lineHeight: 1.15 }}>{LATEST_PICK.name}</div>
                    <div style={{ fontSize: 13, color: C.textMuted, marginTop: 2 }}>
                      {isMobile ? LATEST_PICK.role.split('·')[0].trim() : LATEST_PICK.role}
                    </div>
                  </div>
                </div>
                <blockquote style={{ fontSize: isMobile ? 14 : 15, fontStyle: 'italic', color: C.textMid,
                  lineHeight: 1.65, borderLeft: `2px solid ${C.pool}`, paddingLeft: 14, margin: 0 }}>
                  "{LATEST_PICK.shortQuote}"
                </blockquote>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6,
                  fontSize: 13, fontWeight: 500, color: C.pool }}>
                  Read full pick <ArrowRight size={13} />
                </div>
              </div>
              {!isMobile && (
                <div style={{ background: C.creamMat, borderLeft: `0.5px solid ${C.border}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem 1rem' }}>
                  <img src={LATEST_PICK.book.coverImageUrl} alt={LATEST_PICK.book.title}
                    style={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain', display: 'block',
                      boxShadow: '3px 6px 18px rgba(28,32,40,0.18)', borderRadius: 3 }} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Quiz CTA ── */}
        <div style={{
          margin: '1.75rem 0',
          padding: isMobile ? '1.25rem' : '1.25rem 1.75rem',
          border: '1px solid #e5e5e5',
          borderLeft: '3px solid #FF291B',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: 16, flexWrap: 'wrap',
          background: '#fff',
        }}>
          <div>
            <p style={{ fontSize: 15, fontWeight: 600, color: C.text, margin: '0 0 2px',
              fontFamily: 'Fraunces, Georgia, serif' }}>
              Not sure what to read?
            </p>
            <p style={{ fontSize: 13, color: C.textMuted, margin: 0 }}>
              Answer 3 quick questions and we'll match you with your perfect summer book.
            </p>
          </div>
          <button onClick={() => setQuizOpen(true)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7,
              padding: '9px 16px', borderRadius: 8, background: '#FF291B',
              color: '#fff', border: 'none', cursor: 'pointer', fontSize: 13,
              fontWeight: 600, fontFamily: 'inherit', flexShrink: 0,
              transition: 'opacity 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <Sparkles size={15} />
            Find my book
          </button>
        </div>

        {/* ── Filter ── */}
        <div style={{ padding: '0 0 0.875rem' }}>
          <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4,
            scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' } as React.CSSProperties}>
            {(['All', ...GENRES] as (Genre | 'All')[]).map(g => (
              <button key={g} onClick={() => setActiveGenre(g)}
                style={{ fontSize: 12, padding: '5px 13px', borderRadius: 999, cursor: 'pointer',
                  border: '0.5px solid', flexShrink: 0, fontFamily: 'inherit',
                  borderColor: activeGenre === g ? C.pool : C.border,
                  background: activeGenre === g ? C.pool : 'transparent',
                  color: activeGenre === g ? '#fff' : C.textMid,
                  transition: 'all 0.15s' }}>
                {g === 'All' ? 'All' : GENRE_SHORT_LABELS[g]}
              </button>
            ))}
          </div>
        </div>

        {/* ── Grid ── */}
        <div style={{ display: 'grid',
          gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(210px, 1fr))',
          gap: isMobile ? 10 : 14, paddingBottom: '4rem' }}>
          {filtered.map(pick => <PickCard key={pick.id} pick={pick} onSelect={onSelectPick} isMobile={isMobile} />)}
          {filtered.length === 0 && (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '5rem 0', color: C.textMuted, fontSize: 18 }}>
              No picks match your search.
            </div>
          )}
        </div>
      </div>

      {quizOpen && <QuizModal onClose={() => setQuizOpen(false)} />}
    </div>
  );
}

function PickCard({ pick, onSelect, isMobile }: { pick: Recommender; onSelect: (id: string) => void; isMobile: boolean }) {
  const [hovered, setHovered] = useState(false);
  const genreColor = GENRE_COLORS[pick.book.genre];

  return (
    <div onClick={() => onSelect(pick.id)}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ border: `0.5px solid ${hovered ? C.borderDeep : C.border}`,
        borderRadius: 12, overflow: 'hidden', background: C.white, cursor: 'pointer',
        transition: 'all 0.2s', transform: hovered ? 'translateY(-3px)' : 'none',
        boxShadow: hovered ? '0 8px 24px rgba(28,32,40,0.1)' : '0 1px 4px rgba(28,32,40,0.04)',
        display: 'flex', flexDirection: 'column' }}>

      {/* Book cover */}
      <div style={{ height: isMobile ? 200 : 260, background: C.creamMat,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, padding: isMobile ? '8px 6px' : '12px 10px', position: 'relative',
        borderBottom: `0.5px solid ${C.border}` }}>
        <img src={pick.book.coverImageUrl} alt={pick.book.title}
          style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', display: 'block',
            boxShadow: hovered ? '3px 6px 16px rgba(28,32,40,0.22)' : '2px 4px 10px rgba(28,32,40,0.14)',
            transition: 'box-shadow 0.2s', borderRadius: 2 }} />
        <div style={{ position: 'absolute', top: 6, right: 6, fontSize: 10, fontWeight: 600,
          padding: '2px 7px', borderRadius: 999, background: genreColor.bg, color: genreColor.text,
          letterSpacing: '0.04em' }}>
          {GENRE_SHORT_LABELS[pick.book.genre]}
        </div>
      </div>

      {/* Recommender info */}
      <div style={{ padding: isMobile ? '10px 10px 12px' : '12px 14px 14px',
        display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Avatar pick={pick} size={30} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: isMobile ? 14 : 15, fontWeight: 600, color: C.text,
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pick.name}</div>
            <div style={{ fontSize: isMobile ? 12 : 13, color: C.textMuted, overflow: 'hidden',
              textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{pick.role.split('·')[0].trim()}</div>
          </div>
        </div>
        {!isMobile && (
          <p style={{ fontSize: 14, color: C.textMid, fontStyle: 'italic', lineHeight: 1.55, margin: 0,
            overflow: 'hidden', display: '-webkit-box',
            WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' as const }}>
            "{pick.shortQuote}"
          </p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 3,
          fontSize: 13, color: C.pool, fontWeight: 500, marginTop: 'auto' }}>
          Read pick <ChevronRight size={12} />
        </div>
      </div>
    </div>
  );
}
