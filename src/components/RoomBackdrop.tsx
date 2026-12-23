import { useState } from 'react';
import { ROOM_BACKDROP_FALLBACK, ROOM_BACKDROP_PRIMARY } from '../data/ornaments';

interface RoomBackdropProps {
  alt: string;
}

export function RoomBackdrop({ alt }: RoomBackdropProps) {
  const [src, setSrc] = useState(ROOM_BACKDROP_PRIMARY);
  const [failedAll, setFailedAll] = useState(false);

  const handleError = () => {
    if (src === ROOM_BACKDROP_PRIMARY) {
      setSrc(ROOM_BACKDROP_FALLBACK);
    } else {
      setFailedAll(true);
    }
  };

  if (failedAll) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-[#231814] via-[#3A241B] to-[#1A120E] select-none pointer-events-none"
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
    />
  );
}
