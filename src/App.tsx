import { useEffect, useState } from 'react';
import { HangAWishView } from './components/HangAWishView';
import { TreeRoomView } from './components/TreeRoomView';
import { useWishes } from './hooks/useWishes';

type ViewMode = 'tree' | 'hang-wish';

function getInitialView(): ViewMode {
  if (typeof window !== 'undefined' && window.location.hash === '#/hang-wish') {
    return 'hang-wish';
  }
  return 'tree';
}

export default function App() {
  const { wishes, addWish, toggleLike, deleteWish } = useWishes();
  const [view, setView] = useState<ViewMode>(getInitialView);

  useEffect(() => {
    const handleHashChange = () => {
      setView(getInitialView());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.title =
      view === 'hang-wish'
        ? 'Hang a Wish — 3D Placement'
        : 'Great Learning Christmas Tree — 3D Room';
  }, [view]);

  const navigateTo = (next: ViewMode) => {
    const targetHash = next === 'hang-wish' ? '#/hang-wish' : '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setView(next);
  };

  if (view === 'hang-wish') {
    return (
      <HangAWishView
        existingWishes={wishes}
        onBackToTree={() => navigateTo('tree')}
        onPlaceWish={addWish}
      />
    );
  }

  return (
    <TreeRoomView
      wishes={wishes}
      onOpenHangWish={() => navigateTo('hang-wish')}
      onToggleLike={toggleLike}
      onDeleteWish={deleteWish}
    />
  );
}
