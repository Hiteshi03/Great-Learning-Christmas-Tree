import { useState } from 'react';
import { ORNAMENTS, ORNAMENT_META } from '../data/ornaments';
import type { OrnamentId, Wish, WishCategory } from '../types/wish';
import { OrnamentArtwork } from './OrnamentArtwork';
import { RoomBackdrop } from './RoomBackdrop';
import { ThreePickerStage, type PlacementPoint } from './ThreePickerStage';

interface HangAWishViewProps {
  existingWishes: Wish[];
  onBackToTree: () => void;
  onPlaceWish: (wish: Wish) => void;
}

type Step = 1 | 2 | 3 | 'done';

export function HangAWishView({ existingWishes, onBackToTree, onPlaceWish }: HangAWishViewProps) {
  const [step, setStep] = useState<Step>(1);
  const [selectedOrnament, setSelectedOrnament] = useState<OrnamentId>('bauble');
  const [category, setCategory] = useState<WishCategory>('great-learning');
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [wishText, setWishText] = useState('');
  const [step2Error, setStep2Error] = useState(false);
  const [chosenPoint, setChosenPoint] = useState<PlacementPoint>({ x: 0.55, y: 1.35, z: 0.95 });

  const handleStepNav = (target: 1 | 2 | 3) => {
    if (step === 'done') return;
    if (target === 3) {
      if (!name.trim() || !wishText.trim()) {
        setStep(2);
        setStep2Error(true);
        return;
      }
      setStep2Error(false);
    }
    setStep(target);
  };

  const handleContinueToStep3 = () => {
    if (!name.trim() || !wishText.trim()) {
      setStep2Error(true);
      return;
    }
    setStep2Error(false);
    setStep(3);
  };

  const handlePlaceWish = () => {
    const cleanName = name.trim() || 'Great Learner';
    const cleanTeam = team.trim();
    const cleanText =
      wishText.trim() || 'Wishing everyone at Great Learning a wonderful holiday season!';
    const newWish: Wish = {
      id: Date.now(),
      name: cleanName,
      team: cleanTeam,
      category,
      categoryLabel: category === 'great-learning' ? 'For Great Learning' : 'Christmas Wish',
      ornament: selectedOrnament,
      px: chosenPoint.x,
      py: chosenPoint.y,
      pz: chosenPoint.z,
      likes: 1,
      liked: true,
      date: 'Just now',
      text: cleanText,
    };
    onPlaceWish(newWish);
    setStep('done');
  };

  const selectedOrnamentDef = ORNAMENT_META[selectedOrnament] || ORNAMENTS[0];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Focused Task Flow Header */}
      <header className="w-full border-b border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-4xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={onBackToTree}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Tree</span>
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-md bg-great-learning-blue text-light-on-primary flex items-center justify-center font-title text-label-lg">
              <span>GL</span>
            </div>
            <span className="font-title text-title-md text-light-on-surface whitespace-nowrap">
              Hang a Wish
            </span>
          </div>

          <span className="font-label text-label-sm text-light-secondary px-3 py-1 rounded-full bg-light-secondary-container whitespace-nowrap shrink-0">
            No sign-in needed
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-lg">
        {/* Stepper */}
        <nav aria-label="Hang a wish steps" className="grid grid-cols-3 gap-3 max-w-xl mx-auto w-full">
          {(
            [
              { num: 1, label: 'Ornament' },
              { num: 2, label: 'Your Wish' },
              { num: 3, label: 'Place in 3D' },
            ] as const
          ).map((item) => {
            const isActive = step === item.num;
            return (
              <button
                key={item.num}
                type="button"
                onClick={() => handleStepNav(item.num)}
                className={
                  isActive
                    ? 'flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer whitespace-nowrap'
                    : 'flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant font-label text-label-lg hover:bg-light-surface-container-low cursor-pointer whitespace-nowrap'
                }
              >
                <span className="font-mono text-mono-sm">{item.num}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Step 1: Choose an Ornament */}
        {step === 1 && (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-gutter-lg">
            <div className="text-center max-w-lg mx-auto">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Choose your ornament
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-2">
                Pick the ornament that will hang on the Great Learning 3D tree.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {ORNAMENTS.map((o) => {
                const isSelected = o.id === selectedOrnament;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => setSelectedOrnament(o.id)}
                    className={
                      isSelected
                        ? 'bg-light-surface-variant/45 border-2 border-light-primary rounded-xl p-4 flex flex-col items-center gap-2.5 cursor-pointer shadow-md transition-all'
                        : 'bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col items-center gap-2.5 cursor-pointer hover:bg-light-surface-container-low transition-all'
                    }
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-b from-light-surface-container-low to-light-surface-container-lowest border border-light-outline-variant flex items-center justify-center shadow-inner">
                      <OrnamentArtwork id={o.id} />
                    </div>
                    <div className="text-center">
                      <h3 className="font-title text-title-md text-light-on-surface">{o.name}</h3>
                      <p className="font-label text-label-sm text-light-on-surface-variant">{o.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-4 border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
              >
                <span>Write Your Wish</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Step 2: Write Wish & Name */}
        {step === 2 && (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-gutter-lg">
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-surface">Write your wish</h1>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
                Share a Christmas or New Year wish for Great Learning, or something you’re wishing
                for this season.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">
                Who is this wish for?
              </span>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCategory('great-learning')}
                  className={
                    category === 'great-learning'
                      ? 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer whitespace-nowrap'
                      : 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg cursor-pointer whitespace-nowrap'
                  }
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    groups
                  </span>
                  <span>For Great Learning</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('personal')}
                  className={
                    category === 'personal'
                      ? 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer whitespace-nowrap'
                      : 'inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg cursor-pointer whitespace-nowrap'
                  }
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    redeem
                  </span>
                  <span>My Christmas Wish</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-label-lg text-light-on-surface">Your name *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (step2Error) setStep2Error(false);
                  }}
                  placeholder="e.g., Priya Nair"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
                />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Required · shown under your ornament
                </span>
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-label text-label-lg text-light-on-surface">
                  Team or Cohort (optional)
                </span>
                <input
                  type="text"
                  value={team}
                  onChange={(e) => setTeam(e.target.value)}
                  placeholder="e.g., Product, Mentor, PGP-DSBA"
                  className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-light-on-surface">Your wish *</span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {wishText.length} / 240
                </span>
              </div>
              <textarea
                rows={4}
                maxLength={240}
                value={wishText}
                onChange={(e) => {
                  setWishText(e.target.value);
                  if (step2Error) setStep2Error(false);
                }}
                placeholder="Write your Christmas or New Year wish here..."
                className="w-full rounded-DEFAULT border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus-visible:ring-2 focus-visible:ring-light-primary focus:outline-none"
              />
            </label>

            {step2Error && (
              <p role="alert" className="font-label text-label-lg text-light-error">
                Please enter your name and write a wish before continuing.
              </p>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-light-outline-variant gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Change Ornament</span>
              </button>
              <button
                type="button"
                onClick={handleContinueToStep3}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
              >
                <span>Select 3D Placement</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Step 3: Free-Form 3D Placement & 360° Rotation */}
        {step === 3 && (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-gutter-lg">
            <div className="text-center max-w-lg mx-auto">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Place anywhere on the 3D tree
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant mt-1">
                Drag to rotate the 3D tree 360°, then click any branch to place your ornament.
              </p>
            </div>

            <div className="relative w-full h-[460px] rounded-xl overflow-hidden border border-light-outline-variant">
              <RoomBackdrop alt="Cozy room backdrop" />
              <ThreePickerStage
                selectedOrnament={selectedOrnament}
                existingWishes={existingWishes}
                point={chosenPoint}
                onChangePoint={setChosenPoint}
              />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-light-outline-variant gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-high cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_back
                </span>
                <span>Edit Wish</span>
              </button>
              <button
                type="button"
                onClick={handlePlaceWish}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check_circle
                </span>
                <span>Place on Tree</span>
              </button>
            </div>
          </section>
        )}

        {/* Confirmation State */}
        {step === 'done' && (
          <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-gutter-md max-w-lg mx-auto">
            <div
              className="w-20 h-20 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center shadow-md"
              aria-label={selectedOrnamentDef.name}
            >
              <OrnamentArtwork id={selectedOrnament} />
            </div>
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              Your wish is on the tree!
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Your ornament is now hanging on the Great Learning 3D Christmas Tree for everyone to
              view and like.
            </p>
            <button
              type="button"
              onClick={onBackToTree}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-primary-container mt-2 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                park
              </span>
              <span>View on 3D Tree</span>
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
