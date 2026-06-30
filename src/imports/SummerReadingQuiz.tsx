import { useEffect, useMemo, useState } from "react";

// --- Types ---
type CategoryId =
  | "historical"
  | "literary"
  | "thrillers"
  | "history_bio"
  | "selfhelp"
  | "business"
  | "speculative"
  | "memoir";

type Book = { title: string; author: string; blurb: string; recommendedBy: string };

// --- Data ---
const CATEGORIES: Record<CategoryId, { name: string; tagline: string; books: Book[] }> = {
  historical: {
    name: "Historical Fiction & Classics",
    tagline: "Sweeping stories with the patina of another era.",
    books: [
      { title: "James", author: "Percival Everett", blurb: "A powerful and redemptive retelling of Huckleberry Finn. It elevates the character Jim's voice and is a great illustration of how a person's standing in community can render people either unseen or regarded as lesser. Important, but a humorous take and a wonderful read.", recommendedBy: "Bill Holston" },
      { title: "Frankenstein", author: "Mary Shelley", blurb: "Published before cinema, it had a major influence on the American horror film genre. Worth reading while thinking of how it influenced not only cinema but our sense of what is beyond.", recommendedBy: "Bart Weiss" },
      { title: "The Bright Sword", author: "Lev Grossman", blurb: "Introduces so many different types of mythology likely present in the Middle Ages. A compelling story — a nice summer escape with a satisfying ending.", recommendedBy: "Philip Haigh" },
      { title: "The Luck of Barry Lyndon", author: "William M. Thackeray", blurb: "Curiosity about how much of Kubrick's Barry Lyndon is Kubrick and how much is Thackeray.", recommendedBy: "Bart Weiss" },
      { title: "Catch-22", author: "Joseph Heller", blurb: "A touchstone of the early 1970s — a chance to see how the novel differs from the Mike Nichols film.", recommendedBy: "Bart Weiss" },
    ],
  },
  literary: {
    name: "Literary Fiction",
    tagline: "Sentence-level pleasures and stories that linger.",
    books: [
      { title: "Conjure Women", author: "Afia Atakora", blurb: "The story of a Black healer/midwife and her daughter, living through slavery and the years immediately after emancipation. Mixes history, folk healing, midwifery, and mystery as rumors about a cursed child spread through the community, forcing people to confront old secrets and what freedom really means.", recommendedBy: "Deah Mitchell" },
      { title: "Mourner's Bench", author: "Sanderia Faye", blurb: "Historically informative and spiritually reflective — a strong choice for those interested in the intersection of faith, community, race relations, and the transformative power of hope.", recommendedBy: "Richie Butler" },
      { title: "Kin", author: "Tayari Jones", blurb: "A powerful novel about mothers and daughters and the complexities of being a woman in the American South.", recommendedBy: "Nancy Perot" },
      { title: "Someone Like Us", author: "Dinaw Mengestu", blurb: "A different take on the immigration story, told by a 1st generation Ethiopian. Fresh, funny, and cuts through the stereotypes. Moving and innovative.", recommendedBy: "Bill Holston" },
      { title: "Cosmicomics", author: "Italo Calvino", blurb: "Playful, philosophical short fictions told from the edge of the universe.", recommendedBy: "Drew Dawson" },
    ],
  },
  thrillers: {
    name: "Thrillers & Mysteries",
    tagline: "One-more-chapter reads that earn the late night.",
    books: [
      { title: "Beautiful Ugly", author: "Alice Feeney", blurb: "About 30% in and impossible to put down — no idea where it's headed, which makes it utterly compelling. A first Alice Feeney novel that's likely to send readers down a rabbit hole of her other books.", recommendedBy: "Sharon Lyle" },
      { title: "Guess Again", author: "Charlie Donlea", blurb: "A thriller with an incredible twist. Think Silence of the Lambs — haunting but worth it.", recommendedBy: "Laura Harris" },
      { title: "The Ending Writes Itself", author: "Evelyn Clark", blurb: "A delightful murder mystery set in a Scottish castle. A great summer read.", recommendedBy: "Nancy Perot" },
      { title: "London Falling", author: "Patrick Radden Keefe", blurb: "A true crime story of London's underworld.", recommendedBy: "Nancy Perot" },
    ],
  },
  history_bio: {
    name: "History & Biography",
    tagline: "Real lives and big ideas, told with narrative force.",
    books: [
      { title: "African Founders", author: "David Hackett Fischer", blurb: "Makes us appreciate how so many cultures contributed to who we are as Americans. A great book for folks celebrating the 250th of our country.", recommendedBy: "Tre Black" },
      { title: "Guido Goldman: Transatlantic Bridge Builder", author: "Martin Klingst", blurb: "The unique story of a Swiss-born Harvard professor who co-founded the German Marshall Fund after WWII, became a major benefactor of the Alvin Ailey Theater, and left a legacy felt on both sides of the Atlantic.", recommendedBy: "David J. Kramer" },
      { title: "Truman", author: "David McCullough", blurb: "A tremendous storyteller. As we celebrate America at 250, any of McCullough's works are a must-read.", recommendedBy: "David J. Kramer" },
      { title: "Stalin: The Court of the Red Tsar", author: "Simon Sebag Montefiore", blurb: "Inside the paranoid inner circle of one of history's darkest rulers.", recommendedBy: "Drew Dawson" },
      { title: "Alive", author: "Piers Paul Read", blurb: "The Andes survival story that still defines the genre.", recommendedBy: "Drew Dawson" },
    ],
  },
  selfhelp: {
    name: "Self-Help, Creativity & Spirituality",
    tagline: "Quiet reads that recalibrate how you work and live.",
    books: [
      { title: "The Creative Act", author: "Rick Rubin", blurb: "Not a 'how to create' book — it's a 'way of being creative' book. Almost any page yields a useful perspective on creativity. A book worth returning to whenever you need a spark or want to get grounded as a creative person.", recommendedBy: "George Esquivel" },
      { title: "Autobiography of a Yogi", author: "Paramahansa Yogananda", blurb: "Autobiographies reveal what makes a person who they are — the little nuances that prove to have the biggest influence. The surprise lies in the 'flow of the pen.'", recommendedBy: "Autumn Smink" },
      { title: "The Daily Stoic", author: "Ryan Holiday", blurb: "We can learn from history.", recommendedBy: "Jim Severson" },
      { title: "Prayer", author: "Tim Keller", blurb: "A thoughtful guide to a practice many know they want to deepen.", recommendedBy: "Will Beecherl" },
      { title: "Chasing Daylight", author: "Eugene O'Kelly", blurb: "A CEO's clear-eyed reckoning with a sudden terminal diagnosis.", recommendedBy: "Will Beecherl" },
    ],
  },
  business: {
    name: "Business, Careers & Success",
    tagline: "Field notes from people who built something.",
    books: [
      { title: "The Third Door", author: "Alex Banayan", blurb: "Tracks down the world's most successful people to learn how they got where they are. A great story involving determination, creativity, and hustle — plus the question of whether there's a shortcut the rest of us somehow missed.", recommendedBy: "Martha Jackson" },
      { title: "The Diary of a CEO", author: "Steven Bartlett", blurb: "Part business book, part life guide — explores the habits, mindsets, and lessons that help people succeed. Goes beyond business advice to focus on how people think, make decisions, and navigate challenges.", recommendedBy: "Martha Jackson" },
      { title: "They All Came to Barneys", author: "Gene Pressman", blurb: "Perfect for planes, trains, and automobiles. A personal connection to Barneys — it was a place that made a young dreamer from the suburbs feel important and somehow seen.", recommendedBy: "Brian Bolke" },
      { title: "The Pint Man", author: "Steve Rushin", blurb: "Rushin does cartwheels across the pages, demonstrating a unique talent for wordplay. His obsession with English's quirks is one of the novel's main selling points.", recommendedBy: "Dan Koller" },
    ],
  },
  speculative: {
    name: "Time Travel & Speculative Fiction",
    tagline: "Tilt the world a few degrees and see what falls out.",
    books: [
      { title: "This Time Tomorrow", author: "Emma Straub", blurb: "A time travel story that shows we may not have as much choose-your-own-adventure power as we think. Ultimately centers on the most meaningful relationship — the one with her father.", recommendedBy: "Keri Mitchell" },
      { title: "Memories of the Future", author: "Sigizmund Krzhizhanovsky", blurb: "Lost early-Soviet stories about time, identity, and the city.", recommendedBy: "Drew Dawson" },
    ],
  },
  memoir: {
    name: "Memoir & Literary Nonfiction",
    tagline: "True stories, beautifully told.",
    books: [
      { title: "The World She Edited", author: "Amy Reading", blurb: "About Katharine White, who developed a taste for fiction in The New Yorker and made it a critical staple. While Harold Ross gave the magazine style, it was White who gave it a brain — championing Elizabeth Bishop, Nadine Gordimer, and many other women writers.", recommendedBy: "Lee Cullum" },
      { title: "Misty of Chincoteague", author: "Marguerite Henry", blurb: "A childhood favorite revisited on a milestone birthday — the story that inspired the wild ponies of Assateague Island and their annual swim to Chincoteague.", recommendedBy: "Paige Flink" },
      { title: "Arsenio: A Memoir", author: "Arsenio Hall", blurb: "Details the comedian and former late-night host's rise in show business.", recommendedBy: "Lt. Lance Koppa" },
    ],
  },
};

type Option = { label: string; weights: Partial<Record<CategoryId, number>> };
type Question = { id: string; prompt: string; subtitle: string; weight: number; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: "What are you looking for this summer?",
    subtitle: "Question 1 of 3 · Reading intent",
    weight: 3,
    options: [
      { label: "Escape", weights: { historical: 1, literary: 1 } },
      { label: "A page-turner", weights: { thrillers: 1 } },
      { label: "Perspective", weights: { history_bio: 1, memoir: 1 } },
      { label: "Inspiration", weights: { selfhelp: 1, business: 1 } },
      { label: "Something different", weights: { speculative: 1 } },
    ],
  },
  {
    id: "q2",
    prompt: "Pick your ideal reading pace.",
    subtitle: "Question 2 of 3 · Pace",
    weight: 2,
    options: [
      { label: "Slow & immersive", weights: { literary: 1, historical: 1 } },
      { label: "Fast & addictive", weights: { thrillers: 1, business: 1 } },
      { label: "Thoughtful & layered", weights: { history_bio: 1, memoir: 1, selfhelp: 1 } },
      { label: "Easy & flexible", weights: { memoir: 1, literary: 1 } },
    ],
  },
  {
    id: "q3",
    prompt: "What do you want to take away from it?",
    subtitle: "Question 3 of 3 · Takeaway",
    weight: 2,
    options: [
      { label: "A great story", weights: { literary: 1, historical: 1, thrillers: 1, speculative: 1 } },
      { label: "Something to talk about", weights: { thrillers: 1, history_bio: 1 } },
      { label: "A new idea", weights: { selfhelp: 1, business: 1, speculative: 1 } },
      { label: "Motivation", weights: { selfhelp: 1, business: 1 } },
      { label: "Understanding of people & history", weights: { history_bio: 1, memoir: 1, literary: 1 } },
    ],
  },
];

function scoreCategories(answers: number[]): CategoryId {
  const scores: Record<string, number> = {};
  QUESTIONS.forEach((q, qi) => {
    const opt = q.options[answers[qi]];
    if (!opt) return;
    for (const [cat, w] of Object.entries(opt.weights)) {
      scores[cat] = (scores[cat] ?? 0) + (w ?? 0) * q.weight;
    }
  });
  const q1Cats = Object.keys(QUESTIONS[0].options[answers[0]].weights) as CategoryId[];
  let best: CategoryId = q1Cats[0];
  let bestScore = -Infinity;
  for (const cat of Object.keys(scores) as CategoryId[]) {
    const s = scores[cat];
    if (s > bestScore || (s === bestScore && q1Cats.includes(cat) && !q1Cats.includes(best))) {
      best = cat;
      bestScore = s;
    }
  }
  return best;
}

// --- Component ---

interface SummerReadingQuizProps {
  // Optional callback when user submits email (replace with your own backend)
  onEmailSubmit?: (email: string, category: CategoryId) => Promise<void> | void;
}

export function SummerReadingQuiz({ onEmailSubmit }: SummerReadingQuizProps) {
  const [step, setStep] = useState(1); // 1..3 = questions, 4 = email opt-in, 5 = results
  const [answers, setAnswers] = useState<number[]>([]);

  const total = QUESTIONS.length;
  const progress = step === 0 ? 0 : step > total ? 100 : ((step - 1) / total) * 100;

  const result = useMemo(() => {
    if (answers.length < total) return null;
    const cat = scoreCategories(answers);
    const c = CATEGORIES[cat];
    return { cat, primary: c.books[0], alternates: c.books.slice(1, 5), info: c };
  }, [answers, total]);

  const reset = () => {
    setAnswers([]);
    setStep(1);
  };

  const pick = (optIdx: number) => {
    const next = [...answers, optIdx];
    setAnswers(next);
    setStep((s) => s + 1);
  };

  // Send height to parent window for iframe auto-resize
  useEffect(() => {
    const sendHeight = () => {
      const height = document.documentElement.scrollHeight;
      window.parent.postMessage({ type: "resize", height }, "*");
    };
    sendHeight();
    const timer = setTimeout(sendHeight, 350); // after CSS transitions
    window.addEventListener("resize", sendHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", sendHeight);
    };
  }, [step]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="h-px w-full bg-border">
        <div
          className="h-px bg-accent transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="mx-auto flex max-w-3xl flex-col justify-center px-6 py-12">
        {step > 0 && step <= total && (
          <QuestionView
            key={step}
            question={QUESTIONS[step - 1]}
            onPick={pick}
            onBack={step > 1 ? () => { setAnswers(answers.slice(0, -1)); setStep(step - 1); } : undefined}
          />
        )}
        {step === total + 1 && result && (
          <EmailOptIn onContinue={() => setStep(total + 2)} category={result.cat} onEmailSubmit={onEmailSubmit} />
        )}
        {step > total + 1 && result && <Result result={result} onReset={reset} />}
      </main>
    </div>
  );
}

function QuestionView({
  question,
  onPick,
  onBack,
}: {
  question: Question;
  onPick: (idx: number) => void;
  onBack?: () => void;
}) {
  return (
    <div>
      <p className="font-headline text-xs uppercase tracking-[0.22em] text-accent">{question.subtitle}</p>
      <h2 className="mt-4 font-headline text-[28px] font-bold leading-tight">
        {question.prompt}
      </h2>

      <ul className="mt-8 space-y-3">
        {question.options.map((opt, i) => (
          <li key={opt.label}>
            <button
              onClick={() => onPick(i)}
              className="group flex w-full items-center justify-between rounded-lg border border-border bg-card px-5 py-4 text-left text-lg transition-all hover:border-accent hover:bg-secondary"
            >
              <span className="font-medium">{opt.label}</span>
              <span className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent">
                →
              </span>
            </button>
          </li>
        ))}
      </ul>

      {onBack && (
        <button
          onClick={onBack}
          className="mt-8 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          ← Back
        </button>
      )}
    </div>
  );
}

function EmailOptIn({
  onContinue,
  category,
  onEmailSubmit,
}: {
  onContinue: () => void;
  category: CategoryId;
  onEmailSubmit?: (email: string, category: CategoryId) => Promise<void> | void;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      if (onEmailSubmit) {
        await onEmailSubmit(email.trim(), category);
      }
      onContinue();
    } catch {
      setErrorMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="text-center">
      <p className="font-headline text-xs uppercase tracking-[0.22em] text-accent">Almost there</p>
      <h2 className="mt-4 font-headline text-[24px] font-bold leading-tight md:text-[28px]">
        We think you&apos;d like our newsletter <em>D Brief</em>, want to sign up?
      </h2>

      <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-md">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="your@email.com"
          className="w-full rounded-lg border bg-background px-5 py-4 text-lg outline-none transition-colors focus:border-ring focus:ring-1 focus:ring-ring"
          required
        />
        {status === "error" && (
          <p className="mt-2 text-sm text-destructive">{errorMsg}</p>
        )}
        <div className="mt-4 flex flex-col gap-3">
          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-base font-headline font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {status === "loading" ? "Signing up..." : "Sign me up"}
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Skip to results
          </button>
        </div>
      </form>
    </div>
  );
}

function Result({
  result,
  onReset,
}: {
  result: { cat: CategoryId; primary: Book; alternates: Book[]; info: (typeof CATEGORIES)[CategoryId] };
  onReset: () => void;
}) {
  const { primary, alternates, info } = result;
  return (
    <article className="py-4">
      <p className="font-headline text-xs uppercase tracking-[0.22em] text-accent">Your next read</p>

      <h2 className="mt-4 font-headline text-[28px] font-bold leading-tight">{primary.title}</h2>
      <p className="mt-3 italic text-muted-foreground">by {primary.author}</p>

      <div className="mt-6 max-w-2xl border-l-2 border-accent pl-5">
        <p className="leading-[1.5]">{primary.blurb}</p>
        <p className="mt-3 text-sm font-semibold text-foreground">— {primary.recommendedBy}</p>
        <p className="mt-1 font-headline text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Filed under · {info.name}
        </p>
      </div>

      {alternates.length > 0 && (
        <section className="mt-12">
          <div className="flex items-baseline justify-between border-b border-border pb-2">
            <h3 className="font-headline text-[24px] font-bold">Also consider</h3>
            <span className="font-headline text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {info.tagline}
            </span>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {alternates.map((b) => (
              <li key={b.title} className="grid gap-1 py-4 md:grid-cols-[1fr_2fr] md:gap-6">
                <div>
                  <p className="font-headline text-lg font-semibold leading-tight">{b.title}</p>
                  <p className="text-sm italic text-muted-foreground">by {b.author}</p>
                </div>
                <div>
                  <p className="text-sm leading-[1.5] text-muted-foreground md:text-base">{b.blurb}</p>
                  <p className="mt-2 text-sm font-semibold text-foreground">— {b.recommendedBy}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-12 flex flex-wrap gap-3">
        <button
          onClick={onReset}
          className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-headline font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Retake quiz
        </button>
      </div>
    </article>
  );
}
