import { useEffect, useRef, useState } from 'react';
import { ORNAMENT_META } from '../data/ornaments';
import type { Wish } from '../types/wish';

interface WishDetailModalProps {
  wish: Wish | null;
  isAdmin: boolean;
  onClose: () => void;
  onToggleLike: (id: number) => void;
  onDelete: (id: number) => void;
}

export function WishDetailModal({
  wish,
  isAdmin,
  onClose,
  onToggleLike,
  onDelete,
}: WishDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (wish) {
      setConfirmingDelete(false);
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [wish]);

  const meta = wish ? ORNAMENT_META[wish.ornament] || ORNAMENT_META.bauble : ORNAMENT_META.bauble;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-wish-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl max-w-md w-[calc(100%-2rem)] text-light-on-surface m-auto"
    >
      {wish && (
        <>
          <header className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-12 h-12 rounded-full ${meta.badgeClass} border border-light-outline-variant flex items-center justify-center shrink-0`}
              >
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {meta.icon}
                </span>
              </div>
              <div className="min-w-0">
                <h2
                  id="modal-wish-title"
                  className="font-headline text-headline-md text-light-on-surface truncate"
                >
                  {wish.name}
                </h2>
                <p className="font-label text-label-sm text-light-secondary mt-0.5 truncate">
                  {wish.categoryLabel}
                  {wish.team ? ` · ${wish.team}` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          <div className="mb-6 bg-light-surface-container-low rounded-md p-4 border border-light-outline-variant">
            <p className="font-body text-body-lg text-light-on-surface break-words">“{wish.text}”</p>
            <p className="font-mono text-mono-sm text-light-on-surface-variant mt-3">
              {meta.name} · Hung {wish.date}
            </p>
          </div>

          {confirmingDelete && isAdmin && (
            <div className="mb-4 flex items-center justify-between gap-3 rounded-lg bg-light-error-container px-4 py-3 border border-light-error">
              <p className="font-label text-label-lg text-light-on-error-container">
                Delete this wish from the tree?
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(false)}
                  className="px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDelete(wish.id);
                    onClose();
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm cursor-pointer whitespace-nowrap"
                >
                  Confirm Delete
                </button>
              </div>
            </div>
          )}

          <footer className="flex items-center justify-between gap-2 pt-4 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => onToggleLike(wish.id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-label text-label-lg cursor-pointer whitespace-nowrap ${
                wish.liked
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
              }`}
            >
              <span
                className={`material-symbols-outlined text-title-md ${wish.liked ? 'material-symbols-filled' : ''}`}
                aria-hidden="true"
              >
                favorite
              </span>
              <span className="tabular-nums">
                {wish.liked ? `Liked (${wish.likes})` : `Like Wish (${wish.likes})`}
              </span>
            </button>
            <div className="flex items-center gap-2">
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-light-error text-light-error font-label text-label-lg hover:bg-light-error-container cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    delete
                  </span>
                  <span>Delete</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
            </div>
          </footer>
        </>
      )}
    </dialog>
  );
}
