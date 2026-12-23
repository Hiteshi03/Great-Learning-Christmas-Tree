import { useEffect, useRef, useState } from 'react';
import type { Wish } from '../types/wish';
import { HolidayMusicBox } from '../utils/holidayMusic';
import { AdminModerationModal } from './AdminModerationModal';
import { RoomBackdrop } from './RoomBackdrop';
import { ThreeTreeStage } from './ThreeTreeStage';
import { WishDetailModal } from './WishDetailModal';

interface TreeRoomViewProps {
  wishes: Wish[];
  onOpenHangWish: () => void;
  onToggleLike: (id: number) => void;
  onDeleteWish: (id: number) => void;
}

export function TreeRoomView({
  wishes,
  onOpenHangWish,
  onToggleLike,
  onDeleteWish,
}: TreeRoomViewProps) {
  const [autoSpin, setAutoSpin] = useState(true);
  const [musicState, setMusicState] = useState<'idle' | 'on' | 'off'>('idle');
  const [copied, setCopied] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [selectedWishId, setSelectedWishId] = useState<number | null>(null);

  const musicBoxRef = useRef<HolidayMusicBox | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const box = new HolidayMusicBox();
    musicBoxRef.current = box;
    return () => {
      box.dispose();
      musicBoxRef.current = null;
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleToggleMusic = () => {
    const nextOn = musicState !== 'on';
    if (nextOn) {
      void musicBoxRef.current?.start();
      setMusicState('on');
    } else {
      musicBoxRef.current?.stop();
      setMusicState('off');
    }
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard API may be blocked in restricted iframes; still confirm feedback
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const activeWish = selectedWishId !== null ? wishes.find((w) => w.id === selectedWishId) ?? null : null;
  const count = wishes.length;
  const countLabel = count === 1 ? '1 ornament' : `${count} ornaments`;
  const bannerText =
    count === 0
      ? 'Drag 360° to rotate · Be the first to hang a wish!'
      : 'Drag 360° to rotate · Tap any ornament to read & like';

  const musicIcon =
    musicState === 'on' ? 'volume_up' : musicState === 'off' ? 'music_off' : 'music_note';
  const musicLabel =
    musicState === 'on' ? 'Music On' : musicState === 'off' ? 'Music Off' : 'Music';

  return (
    <main className="relative flex-1 w-full min-h-[760px] h-screen overflow-hidden flex flex-col justify-between">
      <RoomBackdrop alt="Cozy Great Learning holiday living room with snowy window and warm fireplace" />

      <ThreeTreeStage
        wishes={wishes}
        autoSpin={autoSpin}
        onSelectWish={(id) => setSelectedWishId(id)}
      />

      {/* Floating Top Bar */}
      <header className="relative z-20 max-w-6xl w-full mx-auto px-gutter-lg pt-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant shadow-md">
          <div className="w-9 h-9 rounded-full bg-great-learning-blue text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0">
            <span>GL</span>
          </div>
          <div>
            <h1 className="font-headline text-title-lg text-light-on-surface leading-tight">
              Great Learning Christmas Tree
            </h1>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              <span className="tabular-nums">{countLabel}</span> · <span>{bannerText}</span>
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant font-label text-label-lg shadow-md hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              link
            </span>
            <span>{copied ? 'Link Copied!' : 'Copy Share Link'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant font-label text-label-lg shadow-md hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {autoSpin ? 'pause' : 'play_arrow'}
            </span>
            <span>{autoSpin ? 'Auto-Spin' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMusic}
            className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant font-label text-label-lg shadow-md hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {musicIcon}
            </span>
            <span>{musicLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => setAdminModalOpen(true)}
            className={
              isAdmin
                ? 'shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-md cursor-pointer whitespace-nowrap'
                : 'shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface border border-light-outline-variant font-label text-label-lg shadow-md hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap'
            }
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              admin_panel_settings
            </span>
            <span>{isAdmin ? 'Admin On' : 'Admin'}</span>
          </button>
        </div>
      </header>

      {/* Floating Bottom CTA */}
      <footer className="relative z-20 max-w-6xl w-full mx-auto px-gutter-lg pb-gutter-lg flex flex-col items-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenHangWish}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg hover:bg-light-primary-container active:scale-95 transition-transform duration-150 cursor-pointer whitespace-nowrap"
          >
            <span>Hang a Wish</span>
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </footer>

      <WishDetailModal
        wish={activeWish}
        isAdmin={isAdmin}
        onClose={() => setSelectedWishId(null)}
        onToggleLike={onToggleLike}
        onDelete={onDeleteWish}
      />

      <AdminModerationModal
        open={adminModalOpen}
        isAdmin={isAdmin}
        wishes={wishes}
        onClose={() => setAdminModalOpen(false)}
        onUnlock={() => setIsAdmin(true)}
        onLock={() => setIsAdmin(false)}
        onDeleteWish={onDeleteWish}
      />
    </main>
  );
}
