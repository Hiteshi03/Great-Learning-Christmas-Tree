import type { OrnamentId } from '../types/wish';

interface OrnamentArtworkProps {
  id: OrnamentId;
  className?: string;
}

export function OrnamentArtwork({ id, className = 'w-16 h-18 drop-shadow-md' }: OrnamentArtworkProps) {
  switch (id) {
    case 'bauble':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="d-bauble" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#FFB4AB" />
              <stop offset="28%" stopColor="#D93848" />
              <stop offset="72%" stopColor="#8C1222" />
              <stop offset="100%" stopColor="#45050D" />
            </radialGradient>
            <linearGradient id="d-cap1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="50%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
          <path d="M32 2 C28 2 26 6 26 10 H38 C38 6 36 2 32 2 Z" fill="none" stroke="#B45309" strokeWidth="2" />
          <rect x="25" y="10" width="14" height="6" rx="2" fill="url(#d-cap1)" />
          <circle cx="32" cy="40" r="23" fill="url(#d-bauble)" />
          <path d="M10 42 Q32 48 54 42" fill="none" stroke="#FDE047" strokeWidth="1.6" opacity="0.55" />
          <ellipse cx="23" cy="29" rx="6.5" ry="3.8" fill="#FFFFFF" opacity="0.52" transform="rotate(-28 23 29)" />
          <circle cx="20" cy="36" r="1.8" fill="#FFFFFF" opacity="0.45" />
        </svg>
      );

    case 'emerald':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="d-emerald" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="32%" stopColor="#1D7A47" />
              <stop offset="75%" stopColor="#0B4224" />
              <stop offset="100%" stopColor="#042111" />
            </radialGradient>
          </defs>
          <path d="M32 2 C28 2 26 6 26 10 H38 C38 6 36 2 32 2 Z" fill="none" stroke="#B45309" strokeWidth="2" />
          <rect x="25" y="10" width="14" height="6" rx="2" fill="#D4A017" />
          <circle cx="32" cy="40" r="23" fill="url(#d-emerald)" />
          <path
            d="M11 35 Q32 27 53 35 M11 45 Q32 53 53 45"
            fill="none"
            stroke="#FDE047"
            strokeWidth="1.4"
            opacity="0.65"
          />
          <ellipse cx="23" cy="29" rx="6" ry="3.5" fill="#FFFFFF" opacity="0.48" transform="rotate(-28 23 29)" />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="d-star" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="40%" stopColor="#FACC15" />
              <stop offset="75%" stopColor="#CA8A04" />
              <stop offset="100%" stopColor="#713F12" />
            </linearGradient>
          </defs>
          <line x1="32" y1="2" x2="32" y2="12" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="32" cy="12" r="2.8" fill="#FDE047" stroke="#92400E" strokeWidth="1" />
          <polygon
            points="32,12 38.5,27 55,29 43,40.5 46,57 32,49 18,57 21,40.5 9,29 25.5,27"
            fill="url(#d-star)"
            stroke="#92400E"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <polygon points="32,16 36.5,28 32,35 27.5,28" fill="#FFFFFF" opacity="0.35" />
        </svg>
      );

    case 'bell':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="d-bell" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="30%" stopColor="#FEF08A" />
              <stop offset="62%" stopColor="#D4A017" />
              <stop offset="100%" stopColor="#713F12" />
            </linearGradient>
          </defs>
          <line x1="32" y1="2" x2="32" y2="13" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="32" cy="54" r="5" fill="#991B1B" />
          <path
            d="M32 14 C20 14 17 25 14 39 L9 49 H55 L50 39 C47 25 44 14 32 14 Z"
            fill="url(#d-bell)"
            stroke="#854D0E"
            strokeWidth="1"
          />
          <ellipse cx="32" cy="49" rx="23" ry="3.2" fill="#A16207" />
          <path d="M23 15 Q17 10 19 18 Q25 19 29 15 Z" fill="#15803D" />
          <path d="M41 15 Q47 10 45 18 Q39 19 35 15 Z" fill="#166534" />
          <circle cx="32" cy="16" r="3" fill="#DC2626" />
          <circle cx="28" cy="17.5" r="2.3" fill="#B91C1C" />
        </svg>
      );

    case 'snowflake':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="d-snow" cx="32%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="35%" stopColor="#1D4ED8" />
              <stop offset="78%" stopColor="#0E39A9" />
              <stop offset="100%" stopColor="#071952" />
            </radialGradient>
          </defs>
          <line x1="32" y1="2" x2="32" y2="10" stroke="#B45309" strokeWidth="2" />
          <rect x="25" y="10" width="14" height="6" rx="2" fill="#E2E8F0" />
          <circle cx="32" cy="40" r="23" fill="url(#d-snow)" />
          <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.92">
            <line x1="32" y1="23" x2="32" y2="57" />
            <line x1="17" y1="31.5" x2="47" y2="48.5" />
            <line x1="47" y1="31.5" x2="17" y2="48.5" />
            <path d="M28 27 L32 30 L36 27 M28 53 L32 50 L36 53" fill="none" />
          </g>
          <ellipse cx="22" cy="28" rx="5.5" ry="3" fill="#FFFFFF" opacity="0.4" transform="rotate(-25 22 28)" />
        </svg>
      );

    case 'gingerbread':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="d-ginger" cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#E6A15C" />
              <stop offset="60%" stopColor="#B4622A" />
              <stop offset="100%" stopColor="#78350F" />
            </radialGradient>
          </defs>
          <line x1="32" y1="2" x2="32" y2="11" stroke="#B45309" strokeWidth="2" />
          <circle cx="32" cy="21" r="10" fill="url(#d-ginger)" />
          <path
            d="M14 33 C14 30 50 30 50 33 C52 36 47 40 42 39 L44 58 C44 62 36 63 35 58 L32 48 L29 58 C28 63 20 62 20 58 L22 39 C17 40 12 36 14 33 Z"
            fill="url(#d-ginger)"
          />
          <circle cx="28.5" cy="19.5" r="1.5" fill="#FFFBEB" />
          <circle cx="35.5" cy="19.5" r="1.5" fill="#FFFBEB" />
          <path d="M28.5 24 Q32 27 35.5 24" fill="none" stroke="#FFFBEB" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="32,32 27,29 27,35" fill="#DC2626" />
          <polygon points="32,32 37,29 37,35" fill="#DC2626" />
          <circle cx="32" cy="39" r="2" fill="#FFFBEB" />
          <circle cx="32" cy="45" r="2" fill="#16A34A" />
        </svg>
      );

    case 'heart':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="d-heart" cx="34%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="48%" stopColor="#C85A32" />
              <stop offset="100%" stopColor="#7C2D12" />
            </radialGradient>
          </defs>
          <line x1="32" y1="2" x2="32" y2="15" stroke="#B45309" strokeWidth="2" />
          <path
            d="M32 58 C32 58 10 44 10 27 C10 19 16 14 23 14 C27.2 14 30.2 16.2 32 19 C33.8 16.2 36.8 14 41 14 C48 14 54 19 54 27 C54 44 32 58 32 58 Z"
            fill="url(#d-heart)"
          />
          <path
            d="M32 53 C32 53 14 41 14 27 C14 21.5 18 18 23 18 C26.5 18 29.5 20 32 23 C34.5 20 37.5 18 41 18 C46 18 50 21.5 50 27 C50 41 32 53 32 53 Z"
            fill="none"
            stroke="#FFFBEB"
            strokeWidth="1.8"
            strokeDasharray="3 3"
            opacity="0.85"
          />
          <ellipse cx="21" cy="24" rx="4" ry="2.2" fill="#FFFFFF" opacity="0.4" transform="rotate(-30 21 24)" />
        </svg>
      );

    case 'candy':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <line x1="32" y1="2" x2="32" y2="14" stroke="#B45309" strokeWidth="2" />
          <path
            d="M39 58 V27 C39 19 32 14 25.5 14 C19 14 16 19 16 24"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M39 58 V27 C39 19 32 14 25.5 14 C19 14 16 19 16 24"
            fill="none"
            stroke="#FFFDFB"
            strokeWidth="10"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
          <path
            d="M37 56 V27 C37 21 31 16 25.5 16"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity="0.45"
            strokeLinecap="round"
          />
          <circle cx="39" cy="35" r="3.5" fill="#15803D" />
          <polygon points="39,35 31,30 31,40" fill="#16A34A" />
          <polygon points="39,35 47,30 47,40" fill="#16A34A" />
        </svg>
      );

    case 'stocking':
      return (
        <svg viewBox="0 0 64 72" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="d-stock" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="65%" stopColor="#991B1B" />
              <stop offset="100%" stopColor="#5C0A0A" />
            </linearGradient>
          </defs>
          <path d="M22 4 C19 4 19 13 22 13" fill="none" stroke="#D4A017" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M22 16 H42 V38 C42 42 49 44 51 50 C53 56 47 61 40 60 L23 56 C18 55 17 49 20 44 L22 39 Z"
            fill="url(#d-stock)"
          />
          <rect x="19" y="13" width="26" height="10" rx="4" fill="#FFFBEB" stroke="#E5E7EB" strokeWidth="1" />
          <path d="M24 38 Q30 36 36 42" fill="none" stroke="#FDE047" strokeWidth="1.5" opacity="0.6" />
        </svg>
      );
  }
}
