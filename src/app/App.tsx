import { useState, useEffect } from 'react';
import { HubPage } from './components/HubPage';
import { DetailPage } from './components/DetailPage';

type View = 'hub' | 'detail';

export default function App() {
  const [view, setView] = useState<View>('hub');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // On load, check for a hash like #pick-17 and open that pick directly
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('pick-')) {
      setSelectedId(hash);
      setView('detail');
    }
  }, []);

  function handleSelectPick(id: string) {
    setSelectedId(id);
    setView('detail');
    window.location.hash = id;
  }

  function handleBack() {
    setView('hub');
    setSelectedId(null);
    // Clear the hash without adding a browser history entry
    history.replaceState(null, '', window.location.pathname);
  }

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#FFFFFF' }}>
      {view === 'hub' && (
        <HubPage onSelectPick={handleSelectPick} />
      )}
      {view === 'detail' && selectedId && (
        <DetailPage
          pickId={selectedId}
          onBack={handleBack}
          onSelectPick={handleSelectPick}
        />
      )}
    </div>
  );
}
