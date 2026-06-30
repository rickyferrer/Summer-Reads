import { useState } from 'react';
import { HubPage } from './components/HubPage';
import { DetailPage } from './components/DetailPage';

type View = 'hub' | 'detail';

export default function App() {
  const [view, setView] = useState<View>('hub');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function handleSelectPick(id: string) {
    setSelectedId(id);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBack() {
    setView('hub');
    setSelectedId(null);
  }

  return (
    <div style={{ width: '100%', minHeight: '100vh', background: '#FFFDF8' }}>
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
