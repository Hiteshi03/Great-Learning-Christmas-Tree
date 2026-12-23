import { useEffect, useRef, useState } from 'react';
import { ADMIN_PASSCODE, ORNAMENT_META } from '../data/ornaments';
import type { Wish } from '../types/wish';

interface AdminModerationModalProps {
  open: boolean;
  isAdmin: boolean;
  wishes: Wish[];
  onClose: () => void;
  onUnlock: () => void;
  onLock: () => void;
  onDeleteWish: (id: number) => void;
}

export function AdminModerationModal({
  open,
  isAdmin,
  wishes,
  onClose,
  onUnlock,
  onLock,
  onDeleteWish,
}: AdminModerationModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);
  const [confirmRowId, setConfirmRowId] = useState<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setError(false);
      setConfirmRowId(null);
      if (!dialog.open && typeof dialog.showModal === 'function') {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === ADMIN_PASSCODE) {
      setError(false);
      setPasscode('');
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="admin-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl max-w-lg w-[calc(100%-2rem)] text-light-on-surface m-auto"
    >
      <header className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined text-headline-md text-light-primary" aria-hidden="true">
            admin_panel_settings
          </span>
          <h2 id="admin-modal-title" className="font-headline text-headline-md text-light-on-surface">
            Admin Moderation
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close admin dialog"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            close
          </span>
        </button>
      </header>

      {!isAdmin ? (
        <form onSubmit={handleUnlockSubmit} className="flex flex-col gap-3">
          <p className="font-body text-body-md text-light-on-surface-variant">
            Enter the admin passcode to manage and delete wishes on the tree.
          </p>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Passcode</span>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter admin passcode"
              className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-body text-body-lg text-light-on-surface focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
            />
          </label>
          {error && (
            <p role="alert" className="font-label text-label-sm text-light-error">
              Incorrect passcode. Please try again.
            </p>
          )}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
            >
              <span>Unlock Admin</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="font-body text-body-md text-light-on-surface-variant">
            Delete any wish below, or tap an ornament on the tree to remove it directly.
          </p>
          <div className="max-h-72 overflow-y-auto flex flex-col gap-2.5 pr-1">
            {wishes.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
                No wishes on the tree yet.
              </p>
            ) : (
              wishes.map((wish) => {
                const meta = ORNAMENT_META[wish.ornament] || ORNAMENT_META.bauble;
                const isConfirming = confirmRowId === wish.id;
                return (
                  <div
                    key={wish.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-title text-title-md text-light-on-surface truncate">
                        {wish.name} <span className="font-label text-label-sm text-light-secondary">· {meta.name}</span>
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 mt-0.5">
                        {wish.text}
                      </p>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5">
                      {isConfirming ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setConfirmRowId(null)}
                            className="px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-sm hover:bg-light-surface-container-high cursor-pointer whitespace-nowrap"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteWish(wish.id);
                              setConfirmRowId(null);
                            }}
                            className="px-3 py-1.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm cursor-pointer whitespace-nowrap"
                          >
                            Confirm
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmRowId(wish.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-light-error text-light-error font-label text-label-sm hover:bg-light-error-container cursor-pointer whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            delete
                          </span>
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <footer className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => {
                onLock();
                onClose();
              }}
              className="px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high cursor-pointer whitespace-nowrap"
            >
              Exit Admin Mode
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
            >
              Done
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}
