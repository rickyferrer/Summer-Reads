import { useMemo, useState } from 'react';

type CategoryId =
  | 'historical' | 'literary' | 'thrillers' | 'history_bio'
  | 'selfhelp' | 'business' | 'speculative' | 'memoir';

type Book = { title: string; author: string; blurb: string; recommendedBy: string };

const CATEGORIES: Record<CategoryId, { name: string; tagline: string; books: Book[] }> = {
  historical: {
    name: 'Historical Fiction & Classics',
    tagline: 'Sweeping stories with the patina of another era.',
    books: [
      { title: 'James', author: 'Percival Everett', blurb: 'A powerful and redemptive retelling of Huckleberry Finn. It elevates the character Jim\'s voice and is a great illustration of how a person\'s standing in community can render people either unseen or regarded as lesser. Important, but a humorous take and a wonderful read.', recommendedBy: 'Bill Holston' },
      { title: 'Frankenstein', author: 'Mary Shelley', blurb: 'Published before cinema, it had a major influence on the American horror film genre. Worth reading while thinking of how it influenced not only cinema but our sense of what is beyond.', recommendedBy: 'Bart Weiss' },
      { title: 'The Luck of Barry Lyndon', author: 'William M. Thackeray', blurb: 'Curiosity about how much of Kubrick\'s Barry Lyndon is Kubrick and how much is Thackeray.', recommendedBy: 'Bart Weiss' },
      { title: 'Catch-22', author: 'Joseph Heller', blurb: 'A touchstone of the early 1970s — a chance to see how the novel differs from the Mike Nichols film.', recommendedBy: 'Bart Weiss' },
    ],
  },
  literary: {
    name: 'Literary Fiction',
    tagline: 'Sentence-level pleasures and stories that linger.',
    books: [
      { title: 'Conjure Women', author: 'Afia Atakora', blurb: 'The story of a Black healer and her daughter, living through slavery and emancipation. Mixes history, folk healing, and mystery as rumors about a cursed child force people to confront old secrets.', recommendedBy: 'Deah Mitchell' },
      { title: 'Mourner\'s Bench', author: 'Sanderia Faye', blurb: 'Historically informative and spiritually reflective — a strong choice for those interested in the intersection of faith, community, race relations, and the transformative power of hope.', recommendedBy: 'Richie Butler' },
      { title: 'Kin', author: 'Tayari Jones', blurb: 'A powerful novel about mothers and daughters and the complexities of being a woman in the American South.', recommendedBy: 'Nancy Perot' },
      { title: 'Someone Like Us', author: 'Dinaw Mengestu', blurb: 'A different take on the immigration story, told by a first-generation Ethiopian. Fresh, funny, and cuts through the stereotypes. Moving and innovative.', recommendedBy: 'Bill Holston' },
      { title: 'The Complete Cosmicomics', author: 'Italo Calvino', blurb: 'Playful, philosophical short fictions told from the edge of the universe.', recommendedBy: 'Drew Dawson' },
    ],
  },
  thrillers: {
    name: 'Thrillers & Mysteries',
    tagline: 'One-more-chapter reads that earn the late night.',
    books: [
      { title: 'Beautiful Ugly', author: 'Alice Feeney', blurb: 'About 30% in and impossible to put down — no idea where it\'s headed, which makes it utterly compelling. A first Alice Feeney novel that\'s likely to send readers down a rabbit hole of her other books.', recommendedBy: 'Sharon Lyle' },
      { title: 'Guess Again', author: 'Charlie Donlea', blurb: 'A thriller with an incredible twist. Think Silence of the Lambs — haunting but worth it.', recommendedBy: 'Laura Harris' },
      { title: 'The Ending Writes Itself', author: 'Evelyn Clark', blurb: 'A delightful murder mystery set in a Scottish castle. A great summer read.', recommendedBy: 'Nancy Perot' },
      { title: 'London Falling', author: 'Patrick Radden Keefe', blurb: 'A true crime story of London\'s underworld.', recommendedBy: 'Nancy Perot' },
    ],
  },
  history_bio: {
    name: 'History & Biography',
    tagline: 'Real lives and big ideas, told with narrative force.',
    books: [
      { title: 'African Founders', author: 'David Hackett Fischer', blurb: 'Makes us appreciate how so many cultures contributed to who we are as Americans. A great book for folks celebrating the 250th of our country.', recommendedBy: 'Tre Black' },
      { title: 'Truman', author: 'David McCullough', blurb: 'A tremendous storyteller. As we celebrate America at 250, any of McCullough\'s works are a must-read.', recommendedBy: 'David J. Kramer' },
      { title: 'Stalin: The Court of the Red Tsar', author: 'Simon Sebag Montefiore', blurb: 'Inside the paranoid inner circle of one of history\'s darkest rulers.', recommendedBy: 'Drew Dawson' },
      { title: 'Alive', author: 'Piers Paul Read', blurb: 'The Andes survival story that still defines the genre.', recommendedBy: 'Drew Dawson' },
      { title: 'Guido Goldman: Transatlantic Bridge Builder', author: 'Martin Klingst', blurb: 'The unique story of a Swiss-born Harvard professor who co-founded the German Marshall Fund after WWII and left a legacy felt on both sides of the Atlantic.', recommendedBy: 'David J. Kramer' },
    ],
  },
  selfhelp: {
    name: 'Self-Help, Creativity & Spirituality',
    tagline: 'Quiet reads that recalibrate how you work and live.',
    books: [
      { title: 'The Creative Act', author: 'Rick Rubin', blurb: 'Not a "how to create" book — it\'s a "way of being creative" book. Almost any page yields a useful perspective on creativity.', recommendedBy: 'George Esquivel' },
      { title: 'Autobiography of a Yogi', author: 'Paramahansa Yogananda', blurb: 'Autobiographies reveal what makes a person who they are — the little nuances that prove to have the biggest influence.', recommendedBy: 'Autumn Smink' },
      { title: 'The Daily Stoic', author: 'Ryan Holiday', blurb: 'We can learn from history.', recommendedBy: 'Jim Severson' },
      { title: 'Prayer', author: 'Tim Keller', blurb: 'A thoughtful guide to a practice many know they want to deepen.', recommendedBy: 'Will Beecherl' },
      { title: 'Chasing Daylight', author: 'Eugene O\'Kelly', blurb: 'A CEO\'s clear-eyed reckoning with a sudden terminal diagnosis.', recommendedBy: 'Will Beecherl' },
    ],
  },
  business: {
    name: 'Business, Careers & Success',
    tagline: 'Field notes from people who built something.',
    books: [
      { title: 'The Third Door', author: 'Alex Banayan', blurb: 'A great story involving determination, creativity, and hustle — plus the question of whether there\'s a shortcut the rest of us somehow missed.', recommendedBy: 'Martha Jackson' },
      { title: 'The Diary of a CEO', author: 'Steven Bartlett', blurb: 'Part business book, part life guide — explores the habits and mindsets that help people succeed.', recommendedBy: 'Martha Jackson' },
      { title: 'They All Came to Barneys', author: 'Gene Pressman', blurb: 'Perfect for planes, trains, and automobiles. A place that made a young dreamer from the suburbs feel important and somehow seen.', recommendedBy: 'Brian Bolke' },
      { title: 'Good to Great', author: 'Jim Collins', blurb: 'Who before what, get the right people on the bus first, and greatness isn\'t a function of circumstance but of conscious choice.', recommendedBy: 'Jennifer Chandler' },
    ],
  },
  speculative: {
    name: 'Time Travel & Speculative Fiction',
    tagline: 'Tilt the world a few degrees and see what falls out.',
    books: [
      { title: 'Yesteryear', author: 'Caro Claire Burke', blurb: 'Trust: it\'s smarter, funnier, and more unsettling than you think. Avoid spoilers. And line up a girlfriend to call when you finish, because you\'ll have thoughts.', recommendedBy: 'Gillea Allison' },
      { title: 'This Time Tomorrow', author: 'Emma Straub', blurb: 'A time travel story that shows we may not have as much choose-your-own-adventure power as we think.', recommendedBy: 'Keri Mitchell' },
      { title: 'Westward Women', author: 'Alice Martin', blurb: 'Described by many reviewers as "feminist," "road trip thriller," and "fever dream." Perfect for sweltering summer days.', recommendedBy: 'Saire Rickard' },
      { title: 'Memories of the Future', author: 'Sigizmund Krzhizhanovsky', blurb: 'Lost early-Soviet stories about time, identity, and the city.', recommendedBy: 'Drew Dawson' },
    ],
  },
  memoir: {
    name: 'Memoir & Literary Nonfiction',
    tagline: 'True stories, beautifully told.',
    books: [
      { title: 'The World She Edited', author: 'Amy Reading', blurb: 'While Harold Ross gave The New Yorker style, it was White who gave it a brain — championing Elizabeth Bishop, Nadine Gordimer, and many other women writers.', recommendedBy: 'Lee Cullum' },
      { title: 'Misty of Chincoteague', author: 'Marguerite Henry', blurb: 'A childhood favorite revisited on a milestone birthday — the story that inspired the wild ponies of Assateague Island.', recommendedBy: 'Paige Flink' },
      { title: 'Arsenio: A Memoir', author: 'Arsenio Hall', blurb: 'Details the comedian and former late-night host\'s rise in show business.', recommendedBy: 'Lt. Lance Koppa' },
    ],
  },
};

type Option = { label: string; weights: Partial<Record<CategoryId, number>> };
type Question = { id: string; prompt: string; subtitle: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: 'q1',
    prompt: 'What are you looking for this summer?',
    subtitle: 'Question 1 of 3',
    options: [
      { label: 'Escape into another world', weights: { historical: 1, literary: 1, speculative: 1 } },
      { label: 'A page-turner I can\'t put down', weights: { thrillers: 1 } },
      { label: 'A new perspective', weights: { history_bio: 1, memoir: 1 } },
      { label: 'Inspiration or self-improvement', weights: { selfhelp: 1, business: 1 } },
      { label: 'Something totally unexpected', weights: { speculative: 1, literary: 1 } },
    ],
  },
  {
    id: 'q2',
    prompt: 'Pick your ideal reading pace.',
    subtitle: 'Question 2 of 3',
    options: [
      { label: 'Slow & immersive — I savor every page', weights: { literary: 1, historical: 1 } },
      { label: 'Fast & addictive — I read in one sitting', weights: { thrillers: 1, business: 1 } },
      { label: 'Thoughtful & layered — a chapter a night', weights: { history_bio: 1, memoir: 1, selfhelp: 1 } },
      { label: 'Easy & flexible — whatever fits my schedule', weights: { memoir: 1, literary: 1 } },
    ],
  },
  {
    id: 'q3',
    prompt: 'What do you want to take away?',
    subtitle: 'Question 3 of 3',
    options: [
      { label: 'A great story that sticks with me', weights: { literary: 1, historical: 1, thrillers: 1, speculative: 1 } },
      { label: 'Something to talk about at dinner', weights: { thrillers: 1, history_bio: 1, memoir: 1 } },
      { label: 'A new idea or framework', weights: { selfhelp: 1, business: 1, speculative: 1 } },
      { label: 'Motivation to do something different', weights: { selfhelp: 1, business: 1 } },
      { label: 'A deeper understanding of people & history', weights: { history_bio: 1, memoir: 1, literary: 1 } },
    ],
  },
];

function scoreCategories(answers: number[]): CategoryId {
  const scores: Record<string, number> = {};
  QUESTIONS.forEach((q, qi) => {
    const opt = q.options[answers[qi]];
    if (!opt) return;
    for (const [cat, w] of Object.entries(opt.weights)) {
      scores[cat] = (scores[cat] ?? 0) + (w ?? 0);
    }
  });
  let best: CategoryId = 'literary';
  let bestScore = -Infinity;
  for (const [cat, score] of Object.entries(scores)) {
    if (score > bestScore) { best = cat as CategoryId; bestScore = score; }
  }
  return best;
}

const RED = '#FF291B';

interface Props {
  onEmailSubmit?: (email: string, category: CategoryId) => Promise<void> | void;
}

export function SummerReadingQuiz({ onEmailSubmit }: Props) {
  const [step, setStep] = useState(0); // 0=questions, later=email, results
  const [answers, setAnswers] = useState<number[]>([]);
  const total = QUESTIONS.length;

  const result = useMemo(() => {
    if (answers.length < total) return null;
    const cat = scoreCategories(answers);
    const c = CATEGORIES[cat];
    return { cat, primary: c.books[0], alternates: c.books.slice(1), info: c };
  }, [answers, total]);

  const progress = answers.length === 0 ? 0
    : step > total ? 100
    : (answers.length / total) * 100;

  const pick = (idx: number) => {
    const next = [...answers, idx];
    setAnswers(next);
    if (next.length >= total) setStep(total + 1); // go to email
    else setStep(s => s + 1);
  };

  const reset = () => { setAnswers([]); setStep(0); };

  return (
    <div style={{ minHeight: 400, fontFamily: "'Founders Grotesk', -apple-system, BlinkMacSystemFont, sans-serif", background: '#fff', color: '#111' }}>
      {/* Progress bar */}
      <div style={{ height: 3, background: '#e5e5e5' }}>
        <div style={{ height: 3, background: RED, width: `${progress}%`, transition: 'width 0.4s ease' }} />
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {answers.length < total && (
          <QuestionView
            question={QUESTIONS[answers.length]}
            qNum={answers.length + 1}
            total={total}
            onPick={pick}
            onBack={answers.length > 0 ? () => { setAnswers(a => a.slice(0, -1)); setStep(s => s - 1); } : undefined}
          />
        )}
        {answers.length >= total && step === total + 1 && (
          <EmailOptIn
            onContinue={() => setStep(total + 2)}
            onEmailSubmit={onEmailSubmit}
            category={scoreCategories(answers)}
          />
        )}
        {answers.length >= total && step > total + 1 && result && (
          <ResultView result={result} onReset={reset} />
        )}
      </div>
    </div>
  );
}

function QuestionView({ question, qNum, total, onPick, onBack }: {
  question: Question; qNum: number; total: number;
  onPick: (i: number) => void; onBack?: () => void;
}) {
  return (
    <div>
      <p style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: RED, margin: 0 }}>
        Question {qNum} of {total}
      </p>
      <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 'clamp(1.5rem, 4vw, 2rem)',
        fontWeight: 700, lineHeight: 1.15, margin: '0.75rem 0 2rem', color: '#111' }}>
        {question.prompt}
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {question.options.map((opt, i) => (
          <button key={opt.label} onClick={() => onPick(i)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              width: '100%', padding: '14px 18px', border: '1px solid #e5e5e5', borderRadius: 10,
              background: '#fff', cursor: 'pointer', textAlign: 'left', fontSize: 16,
              fontFamily: "'Founders Grotesk', sans-serif", color: '#111', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = RED; e.currentTarget.style.background = '#fff8f8'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.background = '#fff'; }}
          >
            <span>{opt.label}</span>
            <span style={{ color: '#ccc', transition: 'transform 0.15s' }}>→</span>
          </button>
        ))}
      </div>
      {onBack && (
        <button onClick={onBack}
          style={{ marginTop: 20, fontSize: 13, color: '#888', background: 'none', border: 'none',
            cursor: 'pointer', padding: 0, textDecoration: 'underline', fontFamily: 'inherit' }}>
          ← Back
        </button>
      )}
    </div>
  );
}

function EmailOptIn({ onContinue, onEmailSubmit, category }: {
  onContinue: () => void;
  onEmailSubmit?: (email: string, category: CategoryId) => Promise<void> | void;
  category: CategoryId;
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) { setError('Please enter a valid email.'); setStatus('error'); return; }
    setStatus('loading');
    try {
      if (onEmailSubmit) await onEmailSubmit(email.trim(), category);
      onContinue();
    } catch {
      setError('Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <p style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: RED }}>Almost there</p>
      <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 'clamp(1.4rem, 3.5vw, 1.75rem)',
        fontWeight: 700, lineHeight: 1.2, margin: '0.75rem 0 0.5rem', color: '#111' }}>
        Want more recommendations like this?
      </h2>
      <p style={{ fontSize: 15, color: '#555', margin: '0 0 2rem', lineHeight: 1.6 }}>
        Sign up for <em>D Brief</em>, our newsletter, and we'll send you the best of Dallas every morning.
      </p>
      <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '0 auto' }}>
        <input type="email" value={email} onChange={e => { setEmail(e.target.value); setStatus('idle'); }}
          placeholder="your@email.com"
          style={{ width: '100%', padding: '12px 16px', border: '1px solid #e5e5e5', borderRadius: 8,
            fontSize: 16, fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box',
            marginBottom: error ? 6 : 12 }} />
        {status === 'error' && <p style={{ color: '#dc2626', fontSize: 13, margin: '0 0 10px' }}>{error}</p>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button type="submit" disabled={status === 'loading'}
            style={{ height: 48, background: RED, color: '#fff', border: 'none', borderRadius: 8,
              fontSize: 16, fontWeight: 600, cursor: 'pointer', opacity: status === 'loading' ? 0.6 : 1,
              fontFamily: 'inherit' }}>
            {status === 'loading' ? 'Signing up…' : 'Sign me up →'}
          </button>
          <button type="button" onClick={onContinue}
            style={{ background: 'none', border: 'none', color: '#888', fontSize: 13,
              cursor: 'pointer', textDecoration: 'underline', fontFamily: 'inherit' }}>
            Skip to my results
          </button>
        </div>
      </form>
    </div>
  );
}

function ResultView({ result, onReset }: {
  result: { primary: Book; alternates: Book[]; info: { name: string; tagline: string } };
  onReset: () => void;
}) {
  const { primary, alternates, info } = result;
  return (
    <div>
      <p style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: RED, margin: 0 }}>
        Your next read
      </p>
      <h2 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
        fontWeight: 700, lineHeight: 1.1, margin: '0.75rem 0 0.25rem', color: '#111' }}>
        {primary.title}
      </h2>
      <p style={{ fontStyle: 'italic', color: '#666', margin: '0 0 1.5rem', fontSize: 15 }}>
        by {primary.author}
      </p>
      <div style={{ borderLeft: `3px solid ${RED}`, paddingLeft: 18, marginBottom: '2.5rem' }}>
        <p style={{ lineHeight: 1.65, color: '#333', margin: '0 0 12px', fontSize: 16 }}>{primary.blurb}</p>
        <p style={{ fontSize: 13, fontWeight: 600, color: '#111', margin: 0 }}>— {primary.recommendedBy}</p>
        <p style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase',
          color: '#888', margin: '4px 0 0' }}>{info.name}</p>
      </div>

      {alternates.length > 0 && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            borderBottom: '1px solid #e5e5e5', paddingBottom: 10, marginBottom: 4 }}>
            <h3 style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.25rem',
              fontWeight: 700, margin: 0 }}>Also consider</h3>
            <span style={{ fontSize: 11, color: '#888', letterSpacing: '0.1em',
              textTransform: 'uppercase' }}>{info.tagline}</span>
          </div>
          {alternates.map(b => (
            <div key={b.title} style={{ padding: '16px 0', borderBottom: '1px solid #f0f0f0' }}>
              <p style={{ fontFamily: 'Fraunces, Georgia, serif', fontSize: '1.05rem',
                fontWeight: 700, margin: '0 0 2px' }}>{b.title}</p>
              <p style={{ fontStyle: 'italic', color: '#666', fontSize: 13, margin: '0 0 8px' }}>
                by {b.author}
              </p>
              <p style={{ fontSize: 14, color: '#555', lineHeight: 1.6, margin: '0 0 6px' }}>{b.blurb}</p>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#111', margin: 0 }}>— {b.recommendedBy}</p>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem', display: 'flex', gap: 12 }}>
        <button onClick={onReset}
          style={{ height: 44, padding: '0 24px', background: RED, color: '#fff',
            border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit' }}>
          Retake quiz
        </button>
      </div>
    </div>
  );
}
