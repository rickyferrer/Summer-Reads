import { useState, useRef, useEffect } from 'react';
import { READS, PUBLISHED_READS, GENRE_COLORS } from '../data/reads';
import { useIsMobile } from '../utils/useIsMobile';
import {
  ArrowLeft, ExternalLink, Twitter, Linkedin, Mail, Copy,
  ChevronRight, ChevronDown, BookOpen, ShoppingCart, Check, ArrowRight,
} from 'lucide-react';

const C = {
  charcoal:  '#111111',
  cream:     '#FFFFFF',
  creamDeep: '#F5F5F5',
  pool:      '#3AABB8',
  poolLight: '#5DC8D4',
  border:    '#E5E5E5',
  text:      '#111111',
  textMid:   '#444444',
  textMuted: '#888888',
  white:     '#FFFFFF',
};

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

function Avatar({ pick, size, radius = '50%' }: {
  pick: { name: string; headshotUrl: string }; size: number; radius?: string | number;
}) {
  if (pick.headshotUrl) {
    return (
      <img src={pick.headshotUrl} alt={pick.name}
        style={{ width: size, height: size, borderRadius: radius, flexShrink: 0,
          objectFit: 'cover', border: `0.5px solid ${C.border}`, display: 'block' }} />
    );
  }
  const { bg, text } = getAvatarColor(pick.name);
  return (
    <div style={{ width: size, height: size, borderRadius: radius, flexShrink: 0,
      background: bg, color: text, display: 'flex', alignItems: 'center',
      justifyContent: 'center', fontSize: size * 0.36, fontWeight: 600,
      letterSpacing: '-0.02em', border: `0.5px solid ${C.border}` }}>
      {getInitials(pick.name)}
    </div>
  );
}

function isValidUrl(u: string) { return Boolean(u && u !== 'n/a' && u.startsWith('http')); }

function VendorDropdown({ bookshopUrl, bnUrl, amazonUrl, interabangUrl }: {
  bookshopUrl: string; bnUrl: string; amazonUrl: string; interabangUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const vendors = [
    { name: 'Bookshop.org',   desc: 'Supports independent bookstores', url: bookshopUrl },
    { name: 'Amazon',         desc: 'Prime shipping available',         url: amazonUrl },
    { name: 'Barnes & Noble', desc: 'US stores & online',               url: bnUrl },
    { name: 'Interabang',     desc: 'Dallas independent bookstore',     url: interabangUrl },
  ].filter(v => isValidUrl(v.url));

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block' }}>
      <button onClick={() => setOpen(o => !o)}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
          fontSize: 18, fontWeight: 500, padding: '10px 18px', borderRadius: 8,
          background: C.charcoal, color: C.cream, border: 'none', cursor: 'pointer',
          fontFamily: 'inherit', transition: 'opacity 0.15s' }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
        <ShoppingCart size={15} />
        Buy this book
        <ChevronDown size={14} style={{ transition: 'transform 0.2s',
          transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }} />
      </button>
      {open && (
        <div style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0,
          background: C.white, border: `0.5px solid ${C.border}`, borderRadius: 10,
          boxShadow: '0 8px 28px rgba(28,32,40,0.12)', minWidth: 240, zIndex: 100, overflow: 'hidden' }}>
          {vendors.map((v, i) => (
            <a key={v.name} href={v.url} target="_blank" rel="noreferrer"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '11px 16px', textDecoration: 'none', color: C.text,
                borderTop: i > 0 ? `0.5px solid ${C.border}` : 'none', transition: 'background 0.1s' }}
              onMouseEnter={e => (e.currentTarget.style.background = C.cream)}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 500 }}>{v.name}</div>
                <div style={{ fontSize: 18, color: C.textMuted, marginTop: 1 }}>{v.desc}</div>
              </div>
              <ExternalLink size={12} color={C.textMuted} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

type Props = { pickId: string; onBack: () => void; onSelectPick: (id: string) => void };

export function DetailPage({ pickId, onBack, onSelectPick }: Props) {
  const pick = READS.find(r => r.id === pickId);
  const [copied, setCopied] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!pick) return null;

  const genreColor = GENRE_COLORS[pick.book.genre];
  const nearbyPublished = PUBLISHED_READS.filter(r => r.id !== pickId).slice(-4).reverse();

  function copyLink() {
    const url = `${window.location.origin}${window.location.pathname}#${pick.id}`;
    navigator.clipboard.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const tweetText = encodeURIComponent(
    `"${pick.shortQuote}" — ${pick.name} on ${pick.book.title} · Summer Reads 2026`
  );

  return (
    <div style={{ background: C.cream, minHeight: '100vh', fontFamily: 'inherit' }}>

      {/* Sticky nav */}
      <div style={{ borderBottom: `0.5px solid ${C.border}`, background: C.white, position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: isMobile ? '0 1rem' : '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52, gap: 8 }}>
            <button onClick={onBack}
              style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 18, color: C.textMid,
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                fontFamily: 'inherit', flexShrink: 0 }}>
              <ArrowLeft size={15} />
              <span style={{ color: C.pool, fontWeight: 500, whiteSpace: 'nowrap' }}>
                {isMobile ? 'All picks' : 'Summer Reads 2026'}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: '0 auto', padding: isMobile ? '1.5rem 1rem 3rem' : '2.5rem 2rem 4rem' }}>

        {/* ── Book section ── */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '200px 1fr',
          gap: isMobile ? '1.5rem' : '2.5rem', alignItems: 'start', marginBottom: '2rem' }}>

          {/* Book cover */}
          <div style={{ width: isMobile ? 160 : 200, borderRadius: 6, overflow: 'hidden',
            boxShadow: '6px 10px 36px rgba(28,32,40,0.2)', flexShrink: 0,
            margin: isMobile ? '0 auto' : undefined }}>
            <img src={pick.book.coverImageUrl} alt={pick.book.title}
              style={{ width: '100%', display: 'block' }} />
          </div>

          {/* Book info */}
          <div style={{ paddingTop: 4 }}>
            <span style={{ display: 'inline-block', fontSize: 18, fontWeight: 500,
              padding: '3px 10px', borderRadius: 999, marginBottom: 10,
              background: genreColor.bg, color: genreColor.text }}>
              {pick.book.genre}
            </span>
            <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: isMobile ? 28 : 36,
              fontWeight: 600, color: C.text, margin: '0 0 4px', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              {pick.book.title}
            </h2>
            <div style={{ fontSize: 16, color: C.textMuted, marginBottom: '1.5rem' }}>
              {pick.book.author} · {pick.book.year}
            </div>

            {/* Recommender attribution — above the quote so users know who's speaking */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Avatar pick={pick} size={40} />
              <div>
                <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: C.textMuted, marginBottom: 2 }}>Recommended by</div>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.text }}>{pick.name}</div>
                <div style={{ fontSize: 14, color: C.textMuted }}>{pick.role}</div>
              </div>
            </div>

            {/* Quote block */}
            <div style={{ background: C.creamDeep, borderRadius: 12, padding: '18px 20px 18px 36px',
              position: 'relative', marginBottom: '1.25rem', border: `0.5px solid ${C.border}` }}>
              <span style={{ position: 'absolute', top: 4, left: 12, fontSize: 56, lineHeight: 1,
                color: C.border, fontFamily: 'Fraunces, Georgia, serif' }}>{'”'}</span>
              <p style={{ fontSize: 19, lineHeight: 1.75, color: C.textMid, fontStyle: 'italic', margin: 0 }}>
                {pick.fullQuote}
              </p>
            </div>

            {/* CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <VendorDropdown
                bookshopUrl={pick.book.bookshopUrl}
                bnUrl={pick.book.bnUrl}
                amazonUrl={pick.book.amazonUrl}
                interabangUrl={pick.book.interabangUrl}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5,
              fontSize: 18, color: C.textMuted, marginTop: 10 }}>
              <ExternalLink size={12} />
              Affiliate link — we earn a small commission at no cost to you
            </div>

            <p style={{ fontSize: 18, lineHeight: 1.75, color: C.textMid, marginTop: '1.25rem' }}>
              {pick.book.summary}
            </p>
          </div>
        </div>

        {/* ── Share row ── */}
        <hr style={{ border: 'none', borderTop: `0.5px solid ${C.border}`, margin: '0 0 1.25rem' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: '2rem' }}>
          <span style={{ fontSize: 13, color: C.textMid, marginRight: 4 }}>Share this pick</span>
          {[
            { label: 'X / Twitter', icon: <Twitter size={12} />, href: `https://twitter.com/intent/tweet?text=${tweetText}` },
            { label: 'LinkedIn',    icon: <Linkedin size={12} />, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${window.location.origin}${window.location.pathname}#${pick.id}`)}` },
            { label: 'Email',       icon: <Mail size={12} />,    href: `mailto:?subject=Summer Reads 2026: ${pick.book.title}&body=${pick.fullQuote}` },
          ].map(({ label, icon, href }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12,
                padding: '5px 12px', borderRadius: 999, border: `0.5px solid ${C.border}`,
                background: 'transparent', color: C.textMid, cursor: 'pointer', textDecoration: 'none',
                transition: 'all 0.15s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.creamDeep; (e.currentTarget as HTMLElement).style.color = C.text; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = C.textMid; }}>
              {icon} {label}
            </a>
          ))}
          <button onClick={copyLink}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12,
              padding: '5px 12px', borderRadius: 999, border: `0.5px solid ${C.border}`,
              background: copied ? '#D8F0F4' : 'transparent', color: copied ? C.pool : C.textMid,
              cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'inherit' }}>
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied!' : 'Copy link'}
          </button>
        </div>

        {/* ── Prev / Next ── */}
        <div style={{ display: 'flex', gap: 8, marginBottom: '2.5rem',
          justifyContent: 'space-between', flexWrap: 'wrap' }}>
          {pick.pickNumber > 1 && (
            <button onClick={() => onSelectPick(READS[pick.pickNumber - 2].id)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
                border: `0.5px solid ${C.border}`, borderRadius: 8, background: C.white,
                cursor: 'pointer', fontSize: 13, color: C.textMid, fontFamily: 'inherit',
                transition: 'border-color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.charcoal}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <ArrowLeft size={13} />
              <span>
                <div style={{ fontSize: 10, color: C.textMuted, textAlign: 'left' }}>Previous</div>
                <div>{READS[pick.pickNumber - 2].name}</div>
              </span>
            </button>
          )}
          {pick.pickNumber < READS.length && (
            <button onClick={() => onSelectPick(READS[pick.pickNumber].id)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
                border: `0.5px solid ${C.border}`, borderRadius: 8, background: C.white,
                cursor: 'pointer', fontSize: 13, color: C.textMid, fontFamily: 'inherit',
                marginLeft: 'auto', transition: 'border-color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.charcoal}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <span style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, color: C.textMuted }}>Next</div>
                <div>{READS[pick.pickNumber].name}</div>
              </span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>

        {/* ── More picks ── */}
        <hr style={{ border: 'none', borderTop: `0.5px solid ${C.border}`, margin: '0 0 1.25rem' }} />
        <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.07em', textTransform: 'uppercase',
          color: C.textMuted, marginBottom: '0.875rem' }}>More from the series</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8 }}>
          {nearbyPublished.map(r => (
            <button key={r.id} onClick={() => onSelectPick(r.id)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12,
                border: `0.5px solid ${C.border}`, borderRadius: 10, background: C.white,
                cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', transition: 'border-color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = C.charcoal}
              onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
              <Avatar pick={r} size={32} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.text,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.name}</div>
                <div style={{ fontSize: 11, color: C.textMuted,
                  whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.book.title}</div>
              </div>
            </button>
          ))}
          <button onClick={onBack}
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12,
              border: `0.5px solid ${C.border}`, borderRadius: 10, background: C.creamDeep,
              cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', transition: 'border-color 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = C.charcoal}
            onMouseLeave={e => e.currentTarget.style.borderColor = C.border}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: C.border,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <BookOpen size={13} color={C.textMuted} />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>View all {READS.length} picks</div>
              <div style={{ fontSize: 11, color: C.textMuted }}>Summer reads hub →</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
