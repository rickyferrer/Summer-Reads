import billHolstonPhoto from '../../imports/Bill_Holston.jpg';

export type Genre =
  | 'Historical Fiction & Classics'
  | 'Literary Fiction'
  | 'Thrillers & Mysteries'
  | 'History & Biography'
  | 'Self-Help, Creativity & Spirituality'
  | 'Business, Careers & Success'
  | 'Time Travel & Speculative Fiction'
  | 'Memoir & Literary Nonfiction'
  | 'Romance'
  | 'Science Fiction'
  | 'Fantasy'
  | "Children's Book";

export const GENRE_SHORT_LABELS: Record<Genre, string> = {
  'Historical Fiction & Classics':        'Historical Fiction',
  'Literary Fiction':                     'Literary',
  'Thrillers & Mysteries':                'Thrillers',
  'History & Biography':                  'History',
  'Self-Help, Creativity & Spirituality': 'Self-Help',
  'Business, Careers & Success':          'Business',
  'Time Travel & Speculative Fiction':    'Speculative',
  'Memoir & Literary Nonfiction':         'Memoir',
  'Romance':                              'Romance',
  'Science Fiction':                      'Sci-Fi',
  'Fantasy':                              'Fantasy',
  "Children's Book":                      "Children's",
};

export const GENRE_COLORS: Record<Genre, { bg: string; text: string }> = {
  'Historical Fiction & Classics':        { bg: '#FAEEDA', text: '#633806' },
  'Literary Fiction':                     { bg: '#E6F1FB', text: '#0C447C' },
  'Thrillers & Mysteries':                { bg: '#FAECE7', text: '#993C1D' },
  'History & Biography':                  { bg: '#F5EEF8', text: '#6B2D7F' },
  'Self-Help, Creativity & Spirituality': { bg: '#E1F5EE', text: '#085041' },
  'Business, Careers & Success':          { bg: '#FEF3EC', text: '#8B3A0F' },
  'Time Travel & Speculative Fiction':    { bg: '#EEEDFE', text: '#3C3489' },
  'Memoir & Literary Nonfiction':         { bg: '#EDF6FB', text: '#0C5A7C' },
  'Romance':                              { bg: '#FEF0F5', text: '#9B1D5A' },
  'Science Fiction':                      { bg: '#EDFAF3', text: '#1A5C39' },
  'Fantasy':                              { bg: '#F5F0FE', text: '#5C2D91' },
  "Children's Book":                      { bg: '#FEFCE8', text: '#854D0E' },
};

export interface Recommender {
  id: string;
  pickNumber: number;
  name: string;
  role: string;
  headshotUrl: string;
  book: {
    title: string;
    author: string;
    genre: Genre;
    year: number;
    summary: string;
    coverImageUrl: string;
    bookshopUrl: string;
    bnUrl: string;
    amazonUrl: string;
    interabangUrl: string;
  };
  shortQuote: string;
  fullQuote: string;
}

type Raw = Omit<Recommender, 'id' | 'pickNumber'>;

const RAW: Raw[] = [
  {
    name: 'Bill Holston', role: 'Attorney, ED Human Rights Initiative', headshotUrl: billHolstonPhoto,
    book: { title: 'James', author: 'Percival Everett', genre: 'Historical Fiction & Classics', year: 2024, summary: 'A gripping reimagining of Huckleberry Finn told from Jim\'s perspective. It reveals James as a brilliant, literate man who feigns ignorance to survive, detailing his harrowing journey to protect his family and claim his freedom.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/James-By-Percival-Everett-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fjames-a-novel-percival-everett%2Fb56d9fd60338aeee%3Fean%3D9780593862735%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+pxNKuelAz1u9SXBwEHG6fw', amazonUrl: 'https://on.ltk.com/+UbWmhhL3TeJ-tZKjph0uow', interabangUrl: 'https://interabangbooks.com/book/9780593862735' },
    shortQuote: 'A powerful and redemptive retelling of Huckleberry Finn. It elevates the character Jim\'s voice and is a great illustration of how a person\'s standing in community can render people either unseen or regarded as lesser. Important, but a humorous take and a wonderful read.',
    fullQuote: 'A powerful and redemptive retelling of Huckleberry Finn. It elevates the character Jim\'s voice and is a great illustration of how a person\'s standing in community can render people either unseen or regarded as lesser. Important, but a humorous take and a wonderful read.',
  },
  {
    name: 'Bart Weiss', role: 'Professor, UT Arlington · Founder, Dallas Video Festival', headshotUrl: '',
    book: { title: 'Frankenstein', author: 'Mary Shelley', genre: 'Historical Fiction & Classics', year: 1818, summary: 'A classic gothic novel about young scientist Victor Frankenstein, who creates a sentient, grotesque creature in a dangerous experiment — with devastating consequences for both creator and creation.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Frankenstein-By-Mary-Shelley--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Ffrankenstein-by-mary-shelley-2014-edition%2Fc9a6d7da3223ba4d%3Fean%3D9781495937248%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+rsyHN37yYJUtTv9E-cC7mA', amazonUrl: 'https://on.ltk.com/+3LNRleNUcR8UxBiOCQMzVg', interabangUrl: 'https://interabangbooks.com/book/9780307743312' },
    shortQuote: 'Published before cinema, it had a major influence on the American horror film genre. Worth reading while thinking of how it influenced not only cinema but our sense of what is beyond.',
    fullQuote: 'Published before cinema, it had a major influence on the American horror film genre. Worth reading while thinking of how it influenced not only cinema but our sense of what is beyond.',
  },
  {
    name: 'Bart Weiss', role: 'Professor, UT Arlington · Founder, Dallas Video Festival', headshotUrl: '',
    book: { title: 'The Luck of Barry Lyndon', author: 'William M. Thackeray', genre: 'Historical Fiction & Classics', year: 1844, summary: 'Tracks the chaotic rise of Barry Lyndon from impoverished youth to English aristocrat through gambling, soldiering, and marrying for money.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Luck-of-Barry-Lyndon-By-William-M.-Thackeray-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-luck-of-barry-lyndon-the-luck-of-barry-lyndon-william-makepeace-thackeray%2F33c0ae4d0d4ef03f%3Fean%3D9788027341023%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+U4sLdUhGO7ilMionajzHRQ', amazonUrl: 'https://on.ltk.com/+BdahqXufDfwz90MLi5ZdBQ', interabangUrl: 'https://interabangbooks.com/book/9788027341023' },
    shortQuote: 'Curiosity about how much of Kubrick\'s Barry Lyndon is Kubrick and how much is Thackeray.',
    fullQuote: 'Curiosity about how much of Kubrick\'s Barry Lyndon is Kubrick and how much is Thackeray.',
  },
  {
    name: 'Bart Weiss', role: 'Professor, UT Arlington · Founder, Dallas Video Festival', headshotUrl: '',
    book: { title: 'Catch-22', author: 'Joseph Heller', genre: 'Historical Fiction & Classics', year: 1961, summary: 'A satirical novel about Captain Yossarian, a US Air Force bombardier in WWII, who desperately wants to be grounded from dangerous missions but is trapped by absurd military bureaucracy.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Catch-22-By-Mike-Nichols--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fcatch-22-50th-anniversary-edition-joseph-heller%2Fe5abbd33e1ad768b%3Fean%3D9781451626650%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+ZMheBMZ8eamjVZyPtoLuMg', amazonUrl: 'https://on.ltk.com/+5RRuea6fZxjPwrppmWcGRw', interabangUrl: 'https://interabangbooks.com/book/9781451626650' },
    shortQuote: 'A touchstone of the early 1970s — a chance to see how the novel differs from the Mike Nichols film.',
    fullQuote: 'A touchstone of the early 1970s — a chance to see how the novel differs from the Mike Nichols film.',
  },
  {
    name: 'Deah Mitchell', role: 'Journalist, Historian', headshotUrl: '',
    book: { title: 'Conjure Women', author: 'Afia Atakora', genre: 'Literary Fiction', year: 2020, summary: 'Spanning eras and generations, it tells of three unforgettable women living through slavery and emancipation, weaving together history, folk healing, midwifery, and mystery.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Conjure-Women-By-Afia-Atakora-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fconjure-women-a-novel-afia-atakora%2F9e5e512dc68f4967%3Fean%3D9780525511502%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+Yp8p20AiYPaMAAkEykdLFA', amazonUrl: 'https://on.ltk.com/+9Dx2N1fuQFUxslt5yVz35A', interabangUrl: 'https://interabangbooks.com/book/9780525511489' },
    shortQuote: 'The story of a Black healer and her daughter, living through slavery and the years immediately after emancipation. It mixes history, folk healing, midwifery, and mystery as rumors about a cursed child spread through the community, forcing people to confront old secrets and what freedom really means.',
    fullQuote: 'The story of a Black healer and her daughter, living through slavery and the years immediately after emancipation. It mixes history, folk healing, midwifery, and mystery as rumors about a cursed child spread through the community, forcing people to confront old secrets and what freedom really means.',
  },
  {
    name: 'Florencia Fortner', role: 'The Concilio', headshotUrl: '',
    book: { title: 'The Count of Monte Cristo', author: 'Alexandre Dumas', genre: 'Literary Fiction', year: 1846, summary: 'An epic adventure about betrayal, massive wealth, and meticulous revenge. Edmond Dantès, wrongfully imprisoned, escapes and uses a fortune to exact elaborate revenge on those who betrayed him.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Count-of-Monte-Cristo.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-count-of-monte-cristo-alexandre-dumas%2Fa48983a5b7db9e1f%3Fean%3D9780140449266%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+yNJdWxa9-m8J2Eg0peR1qQ', amazonUrl: 'https://on.ltk.com/+Hk9_6HyZe9gY3Sd31T3QPA', interabangUrl: 'https://interabangbooks.com/book/9780140449266' },
    shortQuote: 'I\'m a devoted nonfiction reader, but my all-time favorite remains The Count of Monte Cristo. I return to it for its timeless lessons on perseverance and reinvention.',
    fullQuote: 'I\'m a devoted nonfiction reader, but my all-time favorite remains The Count of Monte Cristo. I return to it for its timeless lessons on perseverance and reinvention.',
  },
  {
    name: 'Richie Butler', role: 'Senior Pastor, St. Luke\'s', headshotUrl: '',
    book: { title: 'Mourner\'s Bench', author: 'Sanderia Faye', genre: 'Literary Fiction', year: 2015, summary: 'The story of a young girl coming to terms with religion, racism, and feminism while navigating early adolescence and her place in family and community.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Mourners-Bench-By-Sanderia-Faye-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fmourner-s-bench-sanderia-faye%2Fe006c7aa68c23586%3Fean%3D9781557286789%26next%3Dt&sref=summer-reading-guide', bnUrl: '', amazonUrl: 'https://on.ltk.com/+klXEQlckXbR9iQm7GeHpvQ', interabangUrl: 'https://interabangbooks.com/book/9781557286789' },
    shortQuote: 'Historically informative and spiritually reflective — a strong choice for those interested in the intersection of faith, community, race relations, and the transformative power of hope.',
    fullQuote: 'Historically informative and spiritually reflective — a strong choice for those interested in the intersection of faith, community, race relations, and the transformative power of hope.',
  },
  {
    name: 'Nancy Perot', role: 'Co-owner & Founder, Interabang Books', headshotUrl: '',
    book: { title: 'Kin', author: 'Tayari Jones', genre: 'Literary Fiction', year: 2025, summary: 'A historical novel set in 1950s–60s Jim Crow Louisiana following lifelong friends Vernice and Annie, bonded by trauma, navigating love, loss, and womanhood in the American South.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Kin-by-Tayari-Jones-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fkin-oprah-s-book-club-a-novel-tayari-jones%2Fb39cfc2eee0fdadf%3Fean%3D9780525659181%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+xmUJUwgjz8lvuKSKZSXGzg', amazonUrl: 'https://on.ltk.com/+hr31DS94fk5nHwFALlaxTQ', interabangUrl: 'https://interabangbooks.com/book/9780525659181' },
    shortQuote: 'A powerful novel about mothers and daughters and the complexities of being a woman in the American South.',
    fullQuote: 'A powerful novel about mothers and daughters and the complexities of being a woman in the American South.',
  },
  {
    name: 'Will Evans', role: 'Owner, Deep Vellum Books', headshotUrl: '',
    book: { title: 'The Tunnel', author: 'William H. Gass', genre: 'Literary Fiction', year: 1995, summary: 'Follows a bitter history professor who, tasked with introducing his magnum opus on Nazi Germany, finds himself writing a dark, obsessive memoir instead.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Tunnel-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-tunnel-william-gass%2Ff1b2953f4a419390%3Fean%3D9781628976366%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+gQwgYSt82hhNGKixL2pJKw', amazonUrl: 'https://on.ltk.com/+3qtdimzQrBLOA41YXxRT5A', interabangUrl: 'https://interabangbooks.com/book/9781628976366' },
    shortQuote: 'The terrifyingly timely and poignantly perfect book for the political hell-summer we\'re all about to endure.',
    fullQuote: 'The terrifyingly timely and poignantly perfect book for the political hell-summer we\'re all about to endure.',
  },
  {
    name: 'Bill Holston', role: 'Attorney, ED Human Rights Initiative', headshotUrl: billHolstonPhoto,
    book: { title: 'Someone Like Us', author: 'Dinaw Mengestu', genre: 'Literary Fiction', year: 2024, summary: 'Follows Mamush, a journalist of Ethiopian descent, investigating his late father figure\'s hidden past across America, confronting family secrets and his own unresolved trauma.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Someone-Like-Us-by-Dinaw-Mengestu-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fsomeone-like-us-a-novel-dinaw-mengestu%2F35526750b2ab6c64%3Fean%3D9780345805676%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+SnFRf9bTGoci2LGqPczPtw', amazonUrl: 'https://on.ltk.com/+XWJvl0odseDYx5sanGA1yg', interabangUrl: 'https://interabangbooks.com/book/9780385350006' },
    shortQuote: 'A different take on the immigration story, told by a first-generation Ethiopian. Fresh, funny, and cuts through the stereotypes. Moving and innovative.',
    fullQuote: 'A different take on the immigration story, told by a first-generation Ethiopian. Fresh, funny, and cuts through the stereotypes. Moving and innovative.',
  },
  {
    name: 'Drew Dawson', role: 'Co-owner, Bird\'s Bookstore', headshotUrl: '',
    book: { title: 'The Complete Cosmicomics', author: 'Italo Calvino', genre: 'Literary Fiction', year: 1965, summary: 'A collection of 12 surreal, playful stories that weave astrophysics and evolutionary biology into everyday human drama, narrated by an ageless being who witnessed the entire history of the universe.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Cosmicomics-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-complete-cosmicomics-italo-calvino%2F104c45fea82bb150%3Fean%3D9780544577879%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+eVgw-ugAfWjcAUTVkI0dQw', amazonUrl: 'https://on.ltk.com/+2Fli8zjvGEAIGX6hla3-7A', interabangUrl: 'https://interabangbooks.com/book/9780544577879' },
    shortQuote: 'Surreal, playful stories that weave astrophysics into everyday human drama. One of Calvino\'s most inventive works.',
    fullQuote: 'Surreal, playful stories that weave astrophysics into everyday human drama. One of Calvino\'s most inventive works.',
  },
  {
    name: 'Jaclyn Wooten', role: 'Owner, Blush Bookstore', headshotUrl: '',
    book: { title: 'This Story Might Save Your Life', author: 'Tiffany Crum', genre: 'Thrillers & Mysteries', year: 2025, summary: 'Best friends Benny and Joy have been saving each other\'s lives since they met — until the day Joy disappears and Benny is suspected of murder.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/This-Story-Might-Save-Your-Life-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthis-story-might-save-your-life-a-novel-tiffany-crum%2Ff83a8f20e914f0b1%3Fean%3D9781250395238%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+N5UK-UFkjXnOUmth92pEbg', amazonUrl: 'https://on.ltk.com/+Wq9U_FSj9IOYMisaL8FMXg', interabangUrl: 'https://interabangbooks.com/book/9781250395238' },
    shortQuote: 'Imagine a Venn diagram of mystery thriller readers, romance readers, and fans of the hit true-crime podcast My Favorite Murder. In the center, you will find this book. A romantic mystery thriller that centers on the co-hosts of a survival story podcast that you could easily read in one sitting.',
    fullQuote: 'Imagine a Venn diagram of mystery thriller readers, romance readers, and fans of the hit true-crime podcast My Favorite Murder. In the center, you will find this book. A romantic mystery thriller that centers on the co-hosts of a survival story podcast that you could easily read in one sitting.',
  },
  {
    name: 'Jade Garrett', role: 'D Magazine Digital Producer', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Jade-Garrett-Headshot-scaled.webp',
    book: { title: 'Black Sun', author: 'Owen Matthews', genre: 'Thrillers & Mysteries', year: 2025, summary: 'A Cold War thriller set in a secret Soviet city where scientists are building a hydrogen bomb. When a physicist is murdered, KGB Major Vasin investigates, uncovering deadly political intrigue.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Black-Sun.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fblack-sun-a-novel-based-on-an-incredible-true-story-owen-matthews%2F60dd2911c86dbb73%3Fean%3D9780525436119%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+rEGSNEm8N0wQ55O5p1KIbQ', amazonUrl: 'https://on.ltk.com/+rk4XQxMsAe396Xqm9ZpPIw', interabangUrl: 'https://interabangbooks.com/book/9780525436119' },
    shortQuote: 'Layered with complex and unreliable narrators that kept me guessing. Perfect for crime junkies looking for another fix.',
    fullQuote: 'Layered with complex and unreliable narrators that kept me guessing. Perfect for crime junkies looking for another fix.',
  },
  {
    name: 'Sharon Lyle', role: 'Founder & President, Ensemble', headshotUrl: '',
    book: { title: 'Beautiful Ugly', author: 'Alice Feeney', genre: 'Thrillers & Mysteries', year: 2025, summary: 'A struggling author retreats to a remote Scottish island after his wife vanishes, only to uncover a dark web of deceit and a shocking truth about who she really was.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Beautiful-Ugly-By-Alice-Feeney--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fbeautiful-ugly-a-novel-alice-feeney%2F5488001ddf60300a%3Fean%3D9781250337801%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+hJBmXXfsyW0JZYLVOyybsg', amazonUrl: 'https://on.ltk.com/+KFGePZlc6Hw35w2gn-ajUA', interabangUrl: 'https://interabangbooks.com/book/9781250337801' },
    shortQuote: 'I\'m about 30 percent in and it\'s impossible to put down. I have no idea where it\'s headed, which makes it utterly compelling. A first Alice Feeney novel that\'s likely to send readers down a rabbit hole of her other books.',
    fullQuote: 'I\'m about 30 percent in and it\'s impossible to put down. I have no idea where it\'s headed, which makes it utterly compelling. A first Alice Feeney novel that\'s likely to send readers down a rabbit hole of her other books.',
  },
  {
    name: 'Laura Harris', role: 'NBC 5 Anchor', headshotUrl: '',
    book: { title: 'Guess Again', author: 'Charlie Donlea', genre: 'Thrillers & Mysteries', year: 2025, summary: 'Former detective turned ER doctor Ethan Hall returns to solve a cold case — uncovering small-town secrets and dangerous connections to his own dark past.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Guess-Again-By-Charlie-Dunlea-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fguess-again-charlie-donlea%2F1e7d40f93fbdb5d4%3Fean%3D9781496753960%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+2HVZQcN3rTQKKwKXbXb7Ow', amazonUrl: 'https://on.ltk.com/+11V-iwWZPfZbQuvMhMJG4w', interabangUrl: 'https://interabangbooks.com/book/9781496753960' },
    shortQuote: 'A thriller with an incredible twist. Think Silence of the Lambs — haunting but worth it.',
    fullQuote: 'A thriller with an incredible twist. Think Silence of the Lambs — haunting but worth it.',
  },
  {
    name: 'Nancy Perot', role: 'Co-owner & Founder, Interabang Books', headshotUrl: '',
    book: { title: 'The Ending Writes Itself', author: 'Evelyn Clark', genre: 'Thrillers & Mysteries', year: 2025, summary: 'Six authors compete to write the ending of a famous deceased author\'s unfinished novel on a Scottish island — and the 72-hour challenge turns deadly.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Ending-Writes-Itself-by-Evelyn-Clark-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-ending-writes-itself-a-novel-evelyn-clarke%2F7bb745293b87a144%3Fean%3D9780063444614%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+axkfnAsbSLdpq5dP68CkKg', amazonUrl: 'https://on.ltk.com/+E9azP0T3gzGZUZuO-4vmYg', interabangUrl: 'https://interabangbooks.com/book/9780063444614' },
    shortQuote: 'A delightful murder mystery set in a Scottish castle. A great summer read.',
    fullQuote: 'A delightful murder mystery set in a Scottish castle. A great summer read.',
  },
  {
    name: 'Nancy Perot', role: 'Co-owner & Founder, Interabang Books', headshotUrl: '',
    book: { title: 'London Falling', author: 'Patrick Radden Keefe', genre: 'Thrillers & Mysteries', year: 2025, summary: 'A true-crime account of a 19-year-old Londoner who jumped into the Thames. His family discovered he had been masquerading as the wealthy heir of a Russian oligarch.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/London-Falling-by-Patrick-Radden-Keefe--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Flondon-falling-a-mysterious-death-in-a-gilded-city-and-a-family-s-search-for-truth-patrick-radden-keefe%2F3ae558d23df98afa%3Fean%3D9780385548533%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+lxATb0zHbXsqk55Bewjq1Q', amazonUrl: 'https://on.ltk.com/+hAcOjeNiOgQsYZX1q0XGbA', interabangUrl: 'https://interabangbooks.com/book/9780385548533' },
    shortQuote: 'A true crime story of London\'s underworld.',
    fullQuote: 'A true crime story of London\'s underworld.',
  },
  {
    name: 'David J. Kramer', role: 'Executive Director, George W. Bush Institute', headshotUrl: '',
    book: { title: 'Guido Goldman: Transatlantic Bridge Builder', author: 'Martin Klingst', genre: 'History & Biography', year: 2023, summary: 'The life of a German Jew driven from his homeland who devoted himself to transatlantic relations, co-founding the German Marshall Fund and becoming a major Alvin Ailey benefactor.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Guido-Goldman-Transatlantic-Bridge-Builder-by-Martin-Klingst-scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fguido-goldman-transatlantic-bridge-builder-martin-klingst%2Fe66ba33354db563a%3Fean%3D9781800732636%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+Wg9dhcUncjeCdA4CINqhoQ', amazonUrl: 'https://on.ltk.com/+EfV3YZ34cvHUFY_iibXuMw', interabangUrl: 'https://interabangbooks.com/book/9781800732636' },
    shortQuote: 'The unique story of a Swiss-born Harvard professor who co-founded the German Marshall Fund and left a legacy felt on both sides of the Atlantic.',
    fullQuote: 'The unique story of a Swiss-born Harvard professor who co-founded the German Marshall Fund and left a legacy felt on both sides of the Atlantic.',
  },
  {
    name: 'Mike Piellucci', role: 'Senior Editor, D Magazine', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2021/12/mike-pielulcci-headshot.png',
    book: { title: 'American Kings: A Biography of the Quarterback', author: 'Seth Wickersham', genre: 'History & Biography', year: 2024, summary: 'ESPN\'s Seth Wickersham explores the cultural mythology of the quarterback position, examining the immense pressure, sacrifice, and dark personal costs of striving for this idolized status.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/American-Kings-A-Biography-of-the-Quarterback-scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Famerican-kings-a-biography-of-the-quarterback-seth-wickersham%2F480481f50b333ec6%3Fean%3D9781368099189%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+iAnbgF7Xwmf2HQxIYW0_0Q', amazonUrl: 'https://on.ltk.com/+usr1Gwaugef9qBvlldxPTw', interabangUrl: 'https://interabangbooks.com/book/9781368099189' },
    shortQuote: 'A sociological examination of why one position has taken on such an outsized role in American society. The prose and reporting will keep you hooked whether or not you\'re a football fan.',
    fullQuote: 'A sociological examination of why one position has taken on such an outsized role in American society. The prose and reporting will keep you hooked whether or not you\'re a football fan.',
  },
  {
    name: 'Madison Noelle McNair', role: 'Sales Associate, Poets Books', headshotUrl: '',
    book: { title: 'Braiding Sweetgrass', author: 'Robin Wall Kimmerer', genre: 'History & Biography', year: 2013, summary: 'Kimmerer argues ecological consciousness requires viewing the earth as a system of reciprocal gifts, beautifully blending Indigenous wisdom, storytelling, and personal memoir.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Braiding-Sweetgrass-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fbraiding-sweetgrass-indigenous-wisdom-scientific-knowledge-and-the-teachings-of-plants-robin-wall-kimmerer%2F6fa4d296293d20e8%3Fean%3D9781571313560%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+-dOPJ51PGEy7bRMQoxB2Yw', amazonUrl: 'https://on.ltk.com/+Zyu9rq4hvkVexnoyWs698A', interabangUrl: 'https://interabangbooks.com/book/9781571313560' },
    shortQuote: 'My book club just finished it and we were very inspired. It beautifully blends Indigenous wisdom, storytelling, and memoir to explore humanity\'s relationship with the natural world.',
    fullQuote: 'My book club just finished it and we were very inspired. It beautifully blends Indigenous wisdom, storytelling, and memoir to explore humanity\'s relationship with the natural world.',
  },
  {
    name: 'Jade Garrett', role: 'D Magazine Digital Producer', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Jade-Garrett-Headshot-scaled.webp',
    book: { title: 'A Little History of the World', author: 'E. H. Gombrich', genre: 'History & Biography', year: 1935, summary: 'A captivating overview of human history from the Stone Age through WWII, focusing on narrative storytelling rather than dry facts.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/A-Little-History-of-the-World.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fa-little-history-of-the-world-professor-e-h-gombrich%2F3f85b3cdf8ad0da3%3Fean%3D9780300143324%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+cTBDF43J3GSOrt5UYzK64Q', amazonUrl: 'https://on.ltk.com/+2xXhxpZUcFblvHqJ6aR_gQ', interabangUrl: 'https://interabangbooks.com/book/9780300283259' },
    shortQuote: 'For those looking to brush up on history, this is a palatable read that offers a surface-level perspective. The narrator is the best museum tour guide you could wish for.',
    fullQuote: 'For those looking to brush up on history, this is a palatable read that offers a surface-level perspective. The narrator is the best museum tour guide you could wish for.',
  },
  {
    name: 'Akwete Tyehimba', role: 'Owner, Pan-African Connection', headshotUrl: '',
    book: { title: 'Black AF History: The Un-Whitewashed Story of America', author: 'Michael Harriot', genre: 'History & Biography', year: 2023, summary: 'Michael Harriot uses meticulous research and satire to dismantle mainstream American history, re-centering the narrative around Black and Indigenous resilience and culture.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Black-AF-History-TheUn-Whitewashed-Story-of-America-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fblack-af-history-the-un-whitewashed-story-of-america-michael-harriot%2F477c46f12ab025e8%3Fean%3D9780358439165%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+OfJi3SRp38gNZq5l-UOVEQ', amazonUrl: 'https://on.ltk.com/+7Je2x4cMimfPyUsAfAxNYg', interabangUrl: 'https://interabangbooks.com/book/9780358439165' },
    shortQuote: 'It has a lot of good history information, but it\'s written to where it doesn\'t seem like a history book. History doesn\'t need to be boring — and this book has a lot of humor.',
    fullQuote: 'It has a lot of good history information, but it\'s written to where it doesn\'t seem like a history book. History doesn\'t need to be boring — and this book has a lot of humor.',
  },
  {
    name: 'Tre Black', role: 'CEO, On-Target Supplies & Logistics', headshotUrl: '',
    book: { title: 'African Founders: How Enslaved People Expanded American Ideals', author: 'David Hackett Fischer', genre: 'History & Biography', year: 2022, summary: 'Pulitzer Prize-winning historian Fischer argues that enslaved Africans were active architects of American culture, bringing distinct skills and ethics that fundamentally expanded American ideals of freedom.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/African-Founders-How-Enslaved-People-Expanded-American-Ideals-By-David-Hackett-Fischer-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fafrican-founders-how-enslaved-people-expanded-american-ideals-david-hackett-fischer%2F7d84b34c35f712d1%3Fean%3D9781982145095%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+kRjnxCB9XO7rlbLGv8Ax7g', amazonUrl: 'https://on.ltk.com/+kiP4D57zL_I_fHP9F9pUwQ', interabangUrl: 'https://interabangbooks.com/book/9781982145095' },
    shortQuote: 'Makes us appreciate how so many cultures contributed to who we are as Americans. A great book for folks celebrating the 250th of our country.',
    fullQuote: 'Makes us appreciate how so many cultures contributed to who we are as Americans. A great book for folks celebrating the 250th of our country.',
  },
  {
    name: 'David J. Kramer', role: 'Executive Director, George W. Bush Institute', headshotUrl: '',
    book: { title: 'Truman', author: 'David McCullough', genre: 'History & Biography', year: 1992, summary: 'Truman\'s remarkable rise from humble Missouri farmer to the unexpected president who guided the U.S. through WWII\'s end, the Cold War\'s dawn, and the Korean War.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Truman-by-David-McCullough.--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Ftruman-david-mccullough%2Fc9a49f2e6bd76480%3Fean%3D9780671869205%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+rHwsJ2abbHp3TCeBc5LzhA', amazonUrl: 'https://on.ltk.com/+GH3AM8XNG39FDEC3RwVj6w', interabangUrl: 'https://interabangbooks.com/book/9780671869205' },
    shortQuote: 'A tremendous storyteller. As we celebrate America at 250, any of McCullough\'s works are a must-read.',
    fullQuote: 'A tremendous storyteller. As we celebrate America at 250, any of McCullough\'s works are a must-read.',
  },
  {
    name: 'Drew Dawson', role: 'Co-owner, Bird\'s Bookstore', headshotUrl: '',
    book: { title: 'Stalin: The Court of the Red Tsar', author: 'Simon Sebag Montefiore', genre: 'History & Biography', year: 2003, summary: 'A gripping history of Stalin\'s inner circle, grounded in newly opened Russian archives, revealing how he ruled through paranoia, terror, and the unwavering loyalty of his henchmen.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Stalin-The-Court-of-the-Red-Tsar-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fstalin-the-court-of-the-red-tsar-simon-sebag-montefiore%2F73dbeee8ecf8347b%3Fean%3D9781400076789%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+i6rxOsTJQjoHHS0DWAZZEQ', amazonUrl: 'https://on.ltk.com/+9NJD1ROCHHDobARJ6FQH5w', interabangUrl: 'https://interabangbooks.com/book/9781400076789' },
    shortQuote: 'A gripping history grounded in newly opened Russian archives — revealing how Stalin ruled through paranoia, terror, and unwavering loyalty.',
    fullQuote: 'A gripping history grounded in newly opened Russian archives — revealing how Stalin ruled through paranoia, terror, and unwavering loyalty.',
  },
  {
    name: 'Brian Reinhart', role: 'D Magazine Dining Critic', headshotUrl: '',
    book: { title: 'Invitation to a Banquet: The Story of Chinese Food', author: 'Fuchsia Dunlop', genre: 'History & Biography', year: 2023, summary: 'James Beard Award-winner Dunlop explores the deep history, philosophy, and culinary techniques of Chinese cuisine through thirty iconic dishes.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Invitation-to-a-Banquet-The-Story-of-Chinese-Food.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Finvitation-to-a-banquet-the-story-of-chinese-food-fuchsia-dunlop%2F83cec2b60d34be18%3Fean%3D9781324105190%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+Dob1Wn2DNr0ODInDl9Puvw', amazonUrl: 'https://on.ltk.com/+MqUV5ZfzJybcoU5cIhF4Sw', interabangUrl: 'https://interabangbooks.com/book/9781324105190' },
    shortQuote: 'Every chapter will make you hungry, so find a beach right next to a great Chinese restaurant. Some of the meals described sound like they came from a culinary fantasy novel. I had to limit myself to only reading after dinner.',
    fullQuote: 'Every chapter will make you hungry, so find a beach right next to a great Chinese restaurant. Some of the meals described sound like they came from a culinary fantasy novel. I had to limit myself to only reading after dinner.',
  },
  {
    name: 'Drew Dawson', role: 'Co-owner, Bird\'s Bookstore', headshotUrl: '',
    book: { title: 'Alive: The Story of the Andes Survivors', author: 'Piers Paul Read', genre: 'History & Biography', year: 1974, summary: '45 passengers, mostly a Uruguayan rugby team, crash in the Andes in 1972. Stranded for 72 days, they face unimaginable conditions and desperate choices to survive.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Alive-The-Story-of-the-Andes-Survivors.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Falive-the-story-of-the-andes-survivors-piers-paul-read%2F099998f14ec1cf84%3Fean%3D9780808510666%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+831FBAIYyslwpgyGHrRCnA', amazonUrl: 'https://on.ltk.com/+sGvSIuvmuNTUDzRB1GFJvg', interabangUrl: 'https://interabangbooks.com/book/9780060778668' },
    shortQuote: 'One of the most gripping nonfiction books ever written — a true story of survival, resilience, and impossible choices.',
    fullQuote: 'One of the most gripping nonfiction books ever written — a true story of survival, resilience, and impossible choices.',
  },
  {
    name: 'Tracy Skeans', role: 'Chief People Officer and COO, Yum! Brands', headshotUrl: '',
    book: { title: 'The Boys in the Boat', author: 'Daniel James Brown', genre: 'History & Biography', year: 2013, summary: 'Nine working-class University of Washington rowers, struggling through the Great Depression, bond into a world-class team competing for gold at the 1936 Berlin Olympics.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Boys-in-the-Boat.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-boys-in-the-boat-movie-tie-in-nine-americans-and-their-epic-quest-for-gold-at-the-1936-berlin-olympics-daniel-james-brown%2Faa2c47420b6fd1a6%3Fean%3D9780143125471%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+qF5y9dIZes2yYoGhX4ROqg', amazonUrl: 'https://on.ltk.com/+CWLCDj1g7jkcP6LUKXzLog', interabangUrl: 'https://interabangbooks.com/book/9780143125471' },
    shortQuote: 'Displays the significance of teamwork, emphasizing that each role is essential and that, collectively, individuals can achieve any objective.',
    fullQuote: 'Displays the significance of teamwork, emphasizing that each role is essential and that, collectively, individuals can achieve any objective.',
  },
  {
    name: 'Bethany Erickson', role: 'Editor, D Magazine', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2022/01/D_Bethany-Erickson-headshot.jpg',
    book: { title: 'The U.S. Constitution: A Comprehensive and Annotated Guide', author: 'Melissa Murray', genre: 'History & Biography', year: 2024, summary: 'NYU Law Professor Melissa Murray gives an accessible breakdown of the founding document, connecting historical text to modern debates over democracy and rights.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-U.S.-Constitution-A-Comprehensive-and-Annotated-Guide-for-the-Modern-Reader.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-u-s-constitution-a-comprehensive-and-annotated-guide-for-the-modern-reader-melissa-murray%2Fcc1e2652954b46f7%3Fean%3D9781668221938%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+u6yDvqfDZxrEJcjMdS1EOw', amazonUrl: 'https://on.ltk.com/+zxBbvMo3mzpUwnH-geX3vw', interabangUrl: 'https://interabangbooks.com/book/9781668221938' },
    shortQuote: 'I know, I know, not a beach read, kinda nerdy. But as someone who never read the entire original Constitution, I\'m finding this fascinating — and extremely helpful for giving me new things to yell at the TV.',
    fullQuote: 'I know, I know, not a beach read, kinda nerdy. But as someone who never read the entire original Constitution, I\'m finding this fascinating — and extremely helpful for giving me new things to yell at the TV.',
  },
  {
    name: 'George Esquivel', role: 'Co-Founder, Four Corners Brewery', headshotUrl: '',
    book: { title: 'The Creative Act: A Way of Being', author: 'Rick Rubin', genre: 'Self-Help, Creativity & Spirituality', year: 2023, summary: 'Rick Rubin explores creativity not as a rare profession, but as a foundational state of consciousness available to everyone.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Creative-Act-A-Way-of-Being-By-Rick-Rubin-.jpg--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-creative-act-a-way-of-being-rick-rubin%2F7884653d3a8189a4%3Fean%3D9780593652886%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+r9YbozM3Lyyu4ra4mKyj2w', amazonUrl: 'https://on.ltk.com/+k_-f806qlXpnqe5H8AlC1g', interabangUrl: 'https://interabangbooks.com/book/9780593652886' },
    shortQuote: 'Not a "how to create" book — it\'s a "way of being creative" book. Almost any page yields a useful perspective. A book worth returning to whenever you need a spark or want to get grounded as a creative person.',
    fullQuote: 'Not a "how to create" book — it\'s a "way of being creative" book. Almost any page yields a useful perspective. A book worth returning to whenever you need a spark or want to get grounded as a creative person.',
  },
  {
    name: 'Autumn Smink', role: 'Pioneer of Modern Retail Design', headshotUrl: '',
    book: { title: 'Autobiography of a Yogi', author: 'Paramahansa Yogananda', genre: 'Self-Help, Creativity & Spirituality', year: 1946, summary: 'A spiritual memoir chronicling an upbringing in India and a dedication to introducing Eastern spiritual teachings and Kriya Yoga to the West.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Autobiography-of-a-Yogi-by-Paramahansa-Yogananda.-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fautobiography-of-a-yogi%2F3a0b0c08169a417e%3Fean%3D9780876120798%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+QgfcO2Marl5SSbh2XFvOkA', amazonUrl: 'https://on.ltk.com/+cCE3pxdUS3N8YSYcCy0XAA', interabangUrl: 'https://interabangbooks.com/book/9780876120798' },
    shortQuote: 'Autobiographies reveal what makes a person who they are — the little nuances that prove to have the biggest influence. The surprise lies in the flow of the pen.',
    fullQuote: 'Autobiographies reveal what makes a person who they are — the little nuances that prove to have the biggest influence. The surprise lies in the flow of the pen.',
  },
  {
    name: 'Jim Severson', role: 'Owner, Sevy\'s Grill', headshotUrl: '',
    book: { title: 'The Daily Stoic', author: 'Ryan Holiday', genre: 'Self-Help, Creativity & Spirituality', year: 2016, summary: '2,000 years of ancient Stoic wisdom distilled into 366 daily meditations. While you cannot control external events, you can completely control your perceptions, actions, and will.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Daily-Stoic.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-daily-stoic-366-meditations-on-wisdom-perseverance-and-the-art-of-living-ryan-holiday%2Fb42f8f2584b10faf%3Fean%3D9780735211735%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+MI12L_t1qBj2rrPuwkjsLw', amazonUrl: 'https://on.ltk.com/+I2J_sLhyN5HvY3Fgq_KIdQ', interabangUrl: 'https://interabangbooks.com/book/9780735211735' },
    shortQuote: 'We can learn from history.',
    fullQuote: 'We can learn from history.',
  },
  {
    name: 'Brandy Richardson', role: 'CFO, Saks Global', headshotUrl: '',
    book: { title: 'The One Thing', author: 'Gary Keller & Jay Papasan', genre: 'Self-Help, Creativity & Spirituality', year: 2012, summary: 'Extraordinary results come from extreme focus. By identifying and dedicating time to the single most important task, you create a domino effect that makes everything else easier or unnecessary.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-One-thing.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-one-thing-the-surprisingly-simple-truth-about-extraordinary-results-gary-keller%2F266003%3Fean%3D9781885167774%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+MyDuTN0Jh-irzW3FkO_TKA', amazonUrl: 'https://on.ltk.com/+eBd4lBL-J_thSZBv0YKZeg', interabangUrl: 'https://interabangbooks.com/book/9781885167774' },
    shortQuote: 'Teaches you to focus your energy on the one thing that will best set you up for success. It breaks down big goals into steps, instead of trying to boil the ocean.',
    fullQuote: 'Teaches you to focus your energy on the one thing that will best set you up for success. It breaks down big goals into steps, instead of trying to boil the ocean.',
  },
  {
    name: 'Torey Littlejohn', role: 'Senior Managing Director, JLL', headshotUrl: '',
    book: { title: 'The Let Them Theory', author: 'Mel Robbins', genre: 'Self-Help, Creativity & Spirituality', year: 2026, summary: 'A mindset shift that advises you to stop wasting energy trying to control how other people think, act, or feel — and simply "let them" be themselves.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Let-them-Theory.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-let-them-theory-a-life-changing-tool-that-millions-of-people-can-t-stop-talking-about-mel-robbins%2F8931482daebcd6e1%3Fean%3D9781401971366%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+KkVx75jp7FNammzwsH6Cdg', amazonUrl: 'https://on.ltk.com/+zbbrdhB1DvpD_5HS6tPbgQ', interabangUrl: 'https://interabangbooks.com/book/9781401971366' },
    shortQuote: 'Encouraged me to focus on what I can control: my thoughts, opinions, actions, and reactions. Energy spent trying to control others is wasted and stressful.',
    fullQuote: 'Encouraged me to focus on what I can control: my thoughts, opinions, actions, and reactions. Energy spent trying to control others is wasted and stressful.',
  },
  {
    name: 'Will Beecherl', role: 'Mayor, Highland Park', headshotUrl: '',
    book: { title: 'Prayer', author: 'Tim Keller', genre: 'Self-Help, Creativity & Spirituality', year: 2014, summary: 'The late Tim Keller defines prayer as both a conversation and an encounter with God, blending theological depth with practical guidance.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Prayer-by-Tim-Keller-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fprayer-experiencing-awe-and-intimacy-with-god-timothy-keller%2F34a6f2bfbc2db2b7%3Fean%3D9780143108580%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+6kupVF7Oourmu2taATZyOw', amazonUrl: 'https://on.ltk.com/+OJQjwTV2Psc-2y5_aSHS-A', interabangUrl: '' },
    shortQuote: 'A profound guide to prayer that balances theological depth with genuine practicality — awe and intimacy with God in equal measure.',
    fullQuote: 'A profound guide to prayer that balances theological depth with genuine practicality — awe and intimacy with God in equal measure.',
  },
  {
    name: 'Will Beecherl', role: 'Mayor, Highland Park', headshotUrl: '',
    book: { title: 'Chasing Daylight', author: 'Eugene O\'Kelly', genre: 'Self-Help, Creativity & Spirituality', year: 2006, summary: 'Eugene O\'Kelly transforms his life after a terminal brain cancer diagnosis, shifting from workaholic corporate leader to seeking spiritual fulfillment in his final 100 days.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Chasing-Daylight-How-My-Forthcoming-Death-Transformed-My-Life-A-Final-Account-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fchasing-daylight-how-my-forthcoming-death-transformed-my-life-gene-o-kelly%2F69e5d1dbb85287d2%3Fean%3D9780071499934%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+wnKtm2q3t-El2Z8jf5MhWw', amazonUrl: 'https://on.ltk.com/+50g3lALlMhlvy3b65xQl-Q', interabangUrl: 'https://interabangbooks.com/book/9780071499934' },
    shortQuote: 'A remarkable account of what truly matters, written by a CEO with 100 days left to live. Shifts your perspective on work, time, and what a life well-lived looks like.',
    fullQuote: 'A remarkable account of what truly matters, written by a CEO with 100 days left to live. Shifts your perspective on work, time, and what a life well-lived looks like.',
  },
  {
    name: 'Jennifer Chandler', role: 'Managing Director, Bank of America', headshotUrl: '',
    book: { title: 'Good to Great', author: 'Jim Collins', genre: 'Business, Careers & Success', year: 2001, summary: 'Jim Collins identifies the key factors that allow ordinary companies to transition into industry powerhouses that outperform the stock market by at least 3× over 15 years.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Good-to-Great.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fgood-to-great-why-some-companies-make-the-leap-and-other-s-don-t-jim-collins%2Fec0b317c56aaceb4%3Fean%3D9780066620992%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+cJl8iEbKs1iGZn2LNtM7WA', amazonUrl: 'https://on.ltk.com/+oiV0SVxFPnvsE7LE_2SRkg', interabangUrl: 'https://interabangbooks.com/book/9780066620992' },
    shortQuote: 'Who before what, get the right people on the bus first, and greatness isn\'t a function of circumstance but of conscious choice and discipline.',
    fullQuote: 'Who before what, get the right people on the bus first, and greatness isn\'t a function of circumstance but of conscious choice and discipline.',
  },
  {
    name: 'Martha Jackson', role: 'Host, The Bubble Lounge Podcast', headshotUrl: '',
    book: { title: 'The Third Door', author: 'Alex Banayan', genre: 'Business, Careers & Success', year: 2018, summary: 'An 18-year-old sets out to track down Bill Gates, Lady Gaga, and dozens more of the world\'s most successful people to uncover how they broke through and launched their careers.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Third-Door-The-Wild-Quest-to-Uncover-How-the-Worlds-Most-Successful-People-Launched-Their-Careers-by-Alex-Banayan.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-third-door-the-mindset-of-success-alex-banayan%2Faa9f9edab242f948%3Fean%3D9780804136662%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+LAyFgSEOyy-DC33676thEA', amazonUrl: 'https://on.ltk.com/+SpfL2urew_03rH85IZ58fw', interabangUrl: 'https://interabangbooks.com/book/9780804136662' },
    shortQuote: 'A great story involving determination, creativity, and hustle — plus the question of whether there\'s a shortcut the rest of us somehow missed.',
    fullQuote: 'A great story involving determination, creativity, and hustle — plus the question of whether there\'s a shortcut the rest of us somehow missed.',
  },
  {
    name: 'Martha Jackson', role: 'Host, The Bubble Lounge Podcast', headshotUrl: '',
    book: { title: 'The Diary of a CEO: The 33 Laws of Business and Life', author: 'Steven Bartlett', genre: 'Business, Careers & Success', year: 2023, summary: 'Steven Bartlett distills lessons from top entrepreneurs and scientists into 33 enduring psychological and behavioral laws for business and life.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Diary-of-a-CEO-The-33-Laws-of-Business-and-Life-by-Steven-Bartlett--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-diary-of-a-ceo-the-33-laws-of-business-and-life-steven-bartlett%2F33a5eefebbab0ded%3Fean%3D9780593715833%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+715yNkc7A1PA4ZEU9XZghg', amazonUrl: 'https://on.ltk.com/+JHU_e3SjVvr-SbLZ7wRdIg', interabangUrl: 'https://interabangbooks.com/book/9780593715833' },
    shortQuote: 'Part business book, part life guide. It explores the habits, mindsets, and lessons that help people succeed. Goes beyond business advice to focus on how people think, make decisions, and navigate challenges.',
    fullQuote: 'Part business book, part life guide. It explores the habits, mindsets, and lessons that help people succeed. Goes beyond business advice to focus on how people think, make decisions, and navigate challenges.',
  },
  {
    name: 'Marianne Fazen', role: 'DFW Business Group on Health', headshotUrl: '',
    book: { title: 'Nexus', author: 'Yuval Noah Harari', genre: 'Business, Careers & Success', year: 2024, summary: 'Harari explores how information flow has shaped civilization, and argues that AI — as the first non-human network member — threatens human agency in unprecedented ways.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Nexus.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fnexus-a-brief-history-of-information-networks-from-the-stone-age-to-ai-yuval-noah-harari%2Fa3ae480345740f08%3Fean%3D9780593734230%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+oq5vfivYBYzPvrFQW_0hWg', amazonUrl: 'https://on.ltk.com/+JBy329Z0jVyVnOn7gm4xDg', interabangUrl: 'https://interabangbooks.com/book/9780593734230' },
    shortQuote: 'Describes the history of information and connections, and covers tech progress toward and beyond the AI of today. It\'s scary.',
    fullQuote: 'Describes the history of information and connections, and covers tech progress toward and beyond the AI of today. It\'s scary.',
  },
  {
    name: 'Brian Bolke', role: 'Founder, The Conservatory · Style Guru', headshotUrl: '',
    book: { title: 'They All Came to Barneys', author: 'Gene Pressman', genre: 'Business, Careers & Success', year: 2022, summary: 'Gene Pressman chronicles how his family transformed Barneys from a discount shop into a global fashion empire, shaping culture alongside industry icons until ambition threatened its downfall.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/They-All-Came-To-Barneys-By-Gene-Pressman-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthey-all-came-to-barneys-a-personal-history-of-the-world-s-greatest-store-gene-pressman%2Fd399a5b8ff6b92ab%3Fean%3D9780593654798%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+cuVaxRvlOUwYT64gtToh8w', amazonUrl: 'https://on.ltk.com/+vkl5Igo6xBL-qYgym_JkjA', interabangUrl: 'https://interabangbooks.com/book/9780593654798' },
    shortQuote: 'Perfect for planes, trains, and automobiles. A personal connection to Barneys — it was a place that made a young dreamer from the suburbs feel important and somehow seen.',
    fullQuote: 'Perfect for planes, trains, and automobiles. A personal connection to Barneys — it was a place that made a young dreamer from the suburbs feel important and somehow seen.',
  },
  {
    name: 'Dan Koller', role: 'Journalist', headshotUrl: '',
    book: { title: 'The Pint Man', author: 'Steve Rushin', genre: 'Business, Careers & Success', year: 2010, summary: 'Rodney Poole, a lover of wordplay and TV sports, rethinks his priorities when his best friend gets married and moves away.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Pint-Man-By-Steve-Rushin--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-pint-man-a-novel-steve-rushin%2F81a8de065d628b02%3Fean%3D9780767931830%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+TfG5irBBQ9nUPpwRNNKTjw', amazonUrl: 'https://on.ltk.com/+TI_l1bNDIiAyEYXYkQM78w', interabangUrl: 'https://interabangbooks.com/book/9780767931830' },
    shortQuote: 'Rushin does cartwheels across the pages, demonstrating a unique talent for wordplay. His obsession with English\'s quirks is one of the novel\'s main selling points.',
    fullQuote: 'Rushin does cartwheels across the pages, demonstrating a unique talent for wordplay. His obsession with English\'s quirks is one of the novel\'s main selling points.',
  },
  {
    name: 'Saire Rickard', role: 'Manager, Bird\'s Bookstore', headshotUrl: '',
    book: { title: 'Westward Women', author: 'Alice Martin', genre: 'Time Travel & Speculative Fiction', year: 2025, summary: 'A mysterious virus compels young women to abandon their homes and head west toward the Pacific Ocean, where they vanish into an unknown fate.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Westward-Women-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fwestward-women-a-novel-alice-martin%2F70f54c696b240ee0%3Fean%3D9781250375308%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+mKQxiSwo3SEIxUAWetZ-Hg', amazonUrl: 'https://on.ltk.com/+JOeZt0cL3TCtOcVK6wGVHw', interabangUrl: 'https://interabangbooks.com/book/9781250375308' },
    shortQuote: 'Described by many reviewers as "feminist," "road trip thriller," and "fever dream." This book seems perfect for sweltering summer days.',
    fullQuote: 'Described by many reviewers as "feminist," "road trip thriller," and "fever dream." This book seems perfect for sweltering summer days.',
  },
  {
    name: 'Gillea Allison', role: 'President, D Magazine', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2022/05/gillea-allison-headshot.png',
    book: { title: 'Yesteryear', author: 'Caro Claire Burke', genre: 'Time Travel & Speculative Fiction', year: 2026, summary: 'A psychological thriller following a highly successful "tradwife" influencer who fakes a pastoral, traditional lifestyle — until the fiction unravels.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Yesteryear.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fyesteryear-a-novel-caro-claire-burke%2F3633cf5fc7b2b2b1%3Fean%3D9780593804216%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+C8n3uJOOJaMQbasglsVzrQ', amazonUrl: 'https://on.ltk.com/+OVNvIaY4LeCxto_ZhD_xYw', interabangUrl: 'https://interabangbooks.com/book/9780593804216' },
    shortQuote: 'Trust: it\'s smarter, funnier, and more unsettling than you think. Avoid spoilers. And line up a girlfriend to call when you finish, because you\'ll have thoughts.',
    fullQuote: 'Trust: it\'s smarter, funnier, and more unsettling than you think. Avoid spoilers. And line up a girlfriend to call when you finish, because you\'ll have thoughts.',
  },
  {
    name: 'Keri Mitchell', role: 'Founder, Dallas Free Press', headshotUrl: '',
    book: { title: 'This Time Tomorrow', author: 'Emma Straub', genre: 'Time Travel & Speculative Fiction', year: 2022, summary: 'A woman nearing 40 slips back to her 16th birthday, discovering what she truly wants from life by revisiting the past.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/This-Time-Tomorrow-By-Emma-Straub-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthis-time-tomorrow-a-novel-emma-straub%2Fee3bf3286f1a5f8a%3Fean%3D9780525539018%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+FTvwlT3S3jrPYRmJb_Rk_A', amazonUrl: 'https://on.ltk.com/+xhAP0Rtz8SdMerzjC3bdkw', interabangUrl: 'https://interabangbooks.com/book/9780525539018' },
    shortQuote: 'Shows we may not have as much choose-your-own-adventure power as we think. Ultimately centers on the most meaningful relationship — the one with her father.',
    fullQuote: 'Shows we may not have as much choose-your-own-adventure power as we think. Ultimately centers on the most meaningful relationship — the one with her father.',
  },
  {
    name: 'Drew Dawson', role: 'Co-owner, Bird\'s Bookstore', headshotUrl: '',
    book: { title: 'Memories of the Future', author: 'Sigizmund Krzhizhanovsky', genre: 'Time Travel & Speculative Fiction', year: 1929, summary: 'A collection exploring authoritarian control, human alienation, and philosophical absurdism through mind-bending, fantastical narratives set in Soviet Russia.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Memories-of-the-Future-Sigizmund-Krzhizhanovsky.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fmemories-of-the-future-sigizmund-krzhizhanovsky%2F44d1a91c3896cd42%3Fean%3D9781590173190%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+uH7vS5_HdBfiaSkWeqRwXw', amazonUrl: 'https://www.amazon.com/Memories-Future-Review-Books-Classics/dp/1590173198/', interabangUrl: 'https://interabangbooks.com/book/9781590173190' },
    shortQuote: 'Mind-bending fantastical narratives exploring authoritarian control and alienation — written in the 1920s but feeling urgently contemporary.',
    fullQuote: 'Mind-bending fantastical narratives exploring authoritarian control and alienation — written in the 1920s but feeling urgently contemporary.',
  },
  {
    name: 'Lee Cullum', role: 'Journalist · Host, CEO on KERA', headshotUrl: '',
    book: { title: 'The World She Edited', author: 'Amy Reading', genre: 'Memoir & Literary Nonfiction', year: 2024, summary: 'An intimate biography of Katharine White, The New Yorker\'s longtime fiction editor, who transformed 20th-century American literature by nurturing an astonishing array of talent.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-World-She-Edited-By-Amy-Reading--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-world-she-edited-katharine-s-white-at-the-new-yorker-amy-reading%2F951d5005d71969c7%3Fean%3D9780063278578%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+tcoySXi52AXdacJ5oW764A', amazonUrl: 'https://on.ltk.com/+Lkwg6QRYV_o0JVD2oRRwng', interabangUrl: 'https://interabangbooks.com/book/9780063278578' },
    shortQuote: 'While Harold Ross gave The New Yorker style, it was White who gave it a brain — championing Elizabeth Bishop, Nadine Gordimer, and many other women writers.',
    fullQuote: 'While Harold Ross gave The New Yorker style, it was White who gave it a brain — championing Elizabeth Bishop, Nadine Gordimer, and many other women writers.',
  },
  {
    name: 'Paige Flink', role: 'Founder, Family Place', headshotUrl: '',
    book: { title: 'Misty of Chincoteague', author: 'Marguerite Henry', genre: 'Memoir & Literary Nonfiction', year: 1947, summary: 'Siblings Paul and Maureen Beebe quest to capture a legendary wild mare on Chincoteague Island, Virginia, and bond with her gentle newborn colt, Misty.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Misty-of-Chincoteague-By-Marguerite-Henry--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fmisty-of-chincoteague-marguerite-henry%2Fc932402a5c4a982a%3Fean%3D9781416927839%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+6hkx6zJPSFPEK1Pa6NZD2g', amazonUrl: 'https://on.ltk.com/+KudNLGH7153XwweXF7LDMg', interabangUrl: 'https://interabangbooks.com/book/9781416927839' },
    shortQuote: 'A childhood favorite revisited on a milestone birthday — the story that inspired the wild ponies of Assateague Island and their annual swim to Chincoteague.',
    fullQuote: 'A childhood favorite revisited on a milestone birthday — the story that inspired the wild ponies of Assateague Island and their annual swim to Chincoteague.',
  },
  {
    name: 'Lt. Lance Koppa', role: 'Spokesperson, Highland Park Dept. of Public Safety', headshotUrl: '',
    book: { title: 'Arsenio: A Memoir', author: 'Arsenio Hall', genre: 'Memoir & Literary Nonfiction', year: 2024, summary: 'Arsenio Hall\'s rise from a shy kid in Cleveland to a cultural icon who revolutionized late-night television and championed Black culture on a national stage.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Arsenio-A-Memoir.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Farsenio-a-memoir-arsenio-hall%2F55f3204376b67d02%3Fean%3D9781982191368%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+XK0QTn3IaP4p_SDQBSIbww', amazonUrl: 'https://on.ltk.com/+f0e5HBsq30yZRd9EGGOMjA', interabangUrl: 'https://interabangbooks.com/book/9781982191368' },
    shortQuote: 'Details the comedian and former late-night host\'s rise in show business.',
    fullQuote: 'Details the comedian and former late-night host\'s rise in show business.',
  },
  {
    name: 'Emmaday Ormond', role: 'D Home Editor', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/headshot-BW-Large.webp',
    book: { title: 'The Seven Year Slip', author: 'Ashley Poston', genre: 'Romance', year: 2023, summary: 'An overworked book publicist grieving her aunt\'s death moves into her late aunt\'s magical Upper East Side apartment and discovers it can slip seven years into the past.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Seven-Year-Slip-.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-seven-year-slip-ashley-poston%2F19922021%3Fean%3D9780593336502%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+1EvWEBtcwb_YJhTadX0rYQ', amazonUrl: 'https://on.ltk.com/+Q2pxmcDM7R_tHCV3AbQnJQ', interabangUrl: 'https://interabangbooks.com/book/9780593336502' },
    shortQuote: 'The perfect poolside, beach, airplane, or road-trip read. Heartwarming romance meets a hint of magic. It\'s never too heavy, just the right amount of cheesy, and it has you falling in love not only with the leads but also with their best friends.',
    fullQuote: 'The perfect poolside, beach, airplane, or road-trip read. Heartwarming romance meets a hint of magic. It\'s never too heavy, just the right amount of cheesy, and it has you falling in love not only with the leads but also with their best friends.',
  },
  {
    name: 'Dawn Conner', role: 'Owner, The Plot Twist', headshotUrl: '',
    book: { title: 'No Place Like You', author: 'Jillian Meadows', genre: 'Romance', year: 2025, summary: 'Childhood friends turned high school rivals fall into a small-town fake dating scheme in this sweet, spicy, irresistible contemporary romance.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/No-Place-Like-You-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fno-place-like-you-a-novel-jillian-meadows%2F08dc3d3ab9db3832%3Fean%3D9780063416208%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+H--7JyNBT3X9i2rhGen1IA', amazonUrl: 'https://on.ltk.com/+w5StrjexA6BxNz8xDUKA8g', interabangUrl: 'https://interabangbooks.com/book/9780063416208' },
    shortQuote: 'A great light summer read that sets the tone for breezy days and new beginnings. One of my favorites for 2026 so far!',
    fullQuote: 'A great light summer read that sets the tone for breezy days and new beginnings. One of my favorites for 2026 so far!',
  },
  {
    name: 'Emily Bruce', role: 'PR Manager, Half Price Books', headshotUrl: '',
    book: { title: 'Summer Romance', author: 'Annabel Monaghan', genre: 'Romance', year: 2023, summary: 'Follows Ali Morris, a grieving single mother stuck in a rut after her divorce, whose life takes an unexpected turn when her dog pees on a handsome stranger at the park.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Summer-Romance-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fsummer-romance-annabel-monaghan%2F3c624b7c8ac7cbb0%3Fean%3D9780593714089%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+Z4HTftG0y2gnZRF5WcusRA', amazonUrl: 'https://on.ltk.com/+41NJuUYyyCVp_BqOmd7GkQ', interabangUrl: 'https://interabangbooks.com/book/9780593714089' },
    shortQuote: 'Has everything you need for a great summer read: a charming town, a meet-cute at a dog park, a summer fling, and a second chance at love.',
    fullQuote: 'Has everything you need for a great summer read: a charming town, a meet-cute at a dog park, a summer fling, and a second chance at love.',
  },
  {
    name: 'Gillea Allison', role: 'President, D Magazine', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2022/05/gillea-allison-headshot.png',
    book: { title: 'How the Story Goes', author: 'Andrew Forrester', genre: 'Romance', year: 2026, summary: 'A young widower of a famous children\'s fantasy author teams up with a down-on-her-luck MFA dropout to write the final book in his late wife\'s series.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/How-the-Story-Goes.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fhow-the-story-goes-a-novel-andrew-forrester%2Fb004165335208477%3Fean%3D9780063452138%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+z-D7EsOLnfLSSV26R9Hcqg', amazonUrl: 'https://on.ltk.com/+VQ9TTvenuG--t_S2qH3UFA', interabangUrl: 'https://interabangbooks.com/book/9780063452138' },
    shortQuote: 'Forrester earned his Ph.D. at SMU, which means we\'re claiming him. His debut has been called one of the best books of the summer: heartwarming, smart, and genuinely funny. Pony up, readers.',
    fullQuote: 'Forrester earned his Ph.D. at SMU, which means we\'re claiming him. His debut has been called one of the best books of the summer: heartwarming, smart, and genuinely funny. Pony up, readers.',
  },
  {
    name: 'Alexandria Kominsky', role: 'Bookseller & Literary Agent, Interabang Books', headshotUrl: '',
    book: { title: 'American Fantasy', author: 'Emma Straub', genre: 'Romance', year: 2025, summary: 'A newly divorced 50-year-old woman reluctantly boards a boy-band cruise, finding a pathway to post-divorce healing and self-rediscovery.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/American-Fantasy-VERT-Dmag-June-2026.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Famerican-fantasy-a-novel-emma-straub%2F63286cea6b6b1faf%3Fean%3D9798217046850%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+0eJBVBWwtofbUrbR211JMQ', amazonUrl: 'https://on.ltk.com/+XnacX2hWuWEi2-flnBp4Pw', interabangUrl: 'https://interabangbooks.com/book/9798217046850' },
    shortQuote: 'The perfect summer read to throw in your beach bag — laughing-out-loud funny, lighthearted, and delicious. Extra fitting in light of Harry Styles\' upcoming tour!',
    fullQuote: 'The perfect summer read to throw in your beach bag — laughing-out-loud funny, lighthearted, and delicious. Extra fitting in light of Harry Styles\' upcoming tour!',
  },
  {
    name: 'Tim Rogers', role: 'Senior Editor, D Magazine', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2021/12/time-rogers-headshot.png',
    book: { title: 'Red Rising', author: 'Pierce Brown', genre: 'Science Fiction', year: 2014, summary: 'Darrow, a lowly miner on a terraformed Mars, discovers humanity\'s ruling class has enslaved his people. After his wife is executed, he\'s surgically transformed to infiltrate the elite and spark an uprising.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Red-Rising.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fred-rising-pierce-brown%2Fb6c32560ae828f3f%3Fean%3D9780345539809%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+n9NiBX0qjrjoKo0YBbjOxQ', amazonUrl: 'https://on.ltk.com/+eoihLEoUALw9c1mhk-hQTA', interabangUrl: 'https://interabangbooks.com/book/9780345539809' },
    shortQuote: 'My son brought it to our family vacation, and I stole it from him. Then I started reading and fell in love. It\'s like Dune, set on Mars. It ain\'t a new book, but it\'s my favorite summer read so far.',
    fullQuote: 'My son brought it to our family vacation, and I stole it from him. Then I started reading and fell in love. It\'s like Dune, set on Mars. It ain\'t a new book, but it\'s my favorite summer read so far.',
  },
  {
    name: 'Philip Haigh', role: 'Executive Director, The Loop Dallas', headshotUrl: '',
    book: { title: 'The Bright Sword', author: 'Lev Grossman', genre: 'Fantasy', year: 2024, summary: 'A young knight arrives in Camelot to join the Round Table, only to discover he is too late — the age of Arthur is ending.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-Bright-Sword-By-Lev-Grossman--scaled.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-bright-sword-a-novel-of-king-arthur-lev-grossman%2Fd6892917d07d17d2%3Fean%3D9780735224063%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+wN_vwcH41VRhrihRb4lCCA', amazonUrl: 'https://on.ltk.com/+F2inNxsQwKnpqc-fbva1kw', interabangUrl: 'https://interabangbooks.com/book/9780735224063' },
    shortQuote: 'Introduces so many different types of mythology likely present in the Middle Ages. A compelling story — a nice summer escape with a satisfying ending.',
    fullQuote: 'Introduces so many different types of mythology likely present in the Middle Ages. A compelling story — a nice summer escape with a satisfying ending.',
  },
  {
    name: 'Emmaday Ormond', role: 'D Home Editor', headshotUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/headshot-BW-Large.webp',
    book: { title: 'Throne of Glass', author: 'Sarah J. Maas', genre: 'Fantasy', year: 2012, summary: 'A deadly teenage assassin is offered her freedom if she can compete against other criminals to become the King\'s personal assassin for four years.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/Throne-of-Glass.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthrone-of-glass-sarah-j-maas%2Fb8cc5e9ed68e70da%3Fean%3D9781639730957%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+3i9aYtlyIvxgcR7edozfLw', amazonUrl: 'https://on.ltk.com/+yqknCe0JCmQWv1-Gkjek1Q', interabangUrl: 'https://interabangbooks.com/book/9781639730957' },
    shortQuote: 'A great entry point for anyone reluctant to dive into fantasy. The characters are human, many don\'t believe in magic, and the world-building is straightforward.',
    fullQuote: 'A great entry point for anyone reluctant to dive into fantasy. The characters are human, many don\'t believe in magic, and the world-building is straightforward.',
  },
  {
    name: 'Donna Letier', role: 'Founder, Gardenuity', headshotUrl: '',
    book: { title: 'The Little Engine That Could', author: 'Watty Piper', genre: "Children's Book", year: 1930, summary: 'An American folktale that teaches children the value of optimism and hard work. A small engine agrees to pull a heavy load over a mountain, repeating "I think I can" until she succeeds.', coverImageUrl: 'https://assets.dmagstatic.com/wp-content/uploads/2026/06/The-little-engine-that-could.webp', bookshopUrl: 'https://go.skimresources.com?id=254083X1738117&xs=1&url=https%3A%2F%2Fbookshop.org%2Fp%2Fbooks%2Fthe-little-engine-that-could-watty-piper%2F974c14805d7a19d6%3Fean%3D9780593426432%26next%3Dt&sref=summer-reading-guide', bnUrl: 'https://on.ltk.com/+yKveEL4I8D277euugrEqsQ', amazonUrl: 'https://on.ltk.com/+gqrdKvXpauqeR3QntoPynA', interabangUrl: 'https://interabangbooks.com/book/9780448405209' },
    shortQuote: '"I think I can" isn\'t just a phrase; it\'s a mindset. And the little engine didn\'t make it up the hill alone — together, belief and perseverance make the impossible possible.',
    fullQuote: '"I think I can" isn\'t just a phrase; it\'s a mindset. And the little engine didn\'t make it up the hill alone — together, belief and perseverance make the impossible possible.',
  },
];

export const READS: Recommender[] = RAW.map((r, i) => ({
  ...r,
  id: `pick-${String(i + 1).padStart(2, '0')}`,
  pickNumber: i + 1,
}));

// Advances one pick per calendar day — same for all visitors, no backend needed
const todayIndex = Math.floor(Date.now() / 86_400_000) % READS.length;
export const LATEST_PICK = READS[todayIndex];
export const PUBLISHED_READS = READS;
