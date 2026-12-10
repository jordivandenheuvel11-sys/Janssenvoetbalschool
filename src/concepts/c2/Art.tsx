import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export function Ball(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="32" cy="32" r="26" />
      <path d="M32 23l8.6 6.3-3.3 10.1H26.7l-3.3-10.1z" />
      <path d="M32 23V6M40.6 29.3L56.7 24M37.3 39.4L47.3 53M26.7 39.4L16.7 53M23.4 29.3L7.3 24" />
    </svg>
  );
}

export function BallFriend(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="32" cy="30" r="22" />
      <path d="M32 12l6 4.4-2.3 7h-7.4l-2.3-7z" />
      <circle cx="24" cy="30" r="2.2" fill="currentColor" stroke="none" />
      <circle cx="40" cy="30" r="2.2" fill="currentColor" stroke="none" />
      <path d="M23 38q9 8 18 0" />
      <path d="M22 52l-3 8M42 52l3 8M16 60h7M41 60h7" />
      <path d="M10 34q-7-3-6-11M54 34q7-3 6-11" />
    </svg>
  );
}

export function Cone(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M32 8L50 52H14z" />
      <path d="M24 30h16M20 42h24" />
      <path d="M8 56h48" />
    </svg>
  );
}

export function Whistle(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="24" cy="40" r="15" />
      <circle cx="24" cy="40" r="4" />
      <path d="M36 28l22-8v11l-18 8" />
      <path d="M18 14q6-6 14 0" />
      <path d="M12 8l3 4M24 4v5M36 8l-3 4" />
    </svg>
  );
}

export function Pitch(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="6" y="12" width="52" height="40" rx="5" />
      <path d="M32 12v40" />
      <circle cx="32" cy="32" r="8" />
      <path d="M6 24h10v16H6M58 24H48v16h10" />
    </svg>
  );
}

export function Stopwatch(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="32" cy="36" r="21" />
      <path d="M32 15V9M25 8h14M32 36V24M32 36l9 6M50 16l4-4" />
    </svg>
  );
}

export function Boot(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M8 18l10-2 4 10c8 2 20 6 32 14v10H8z" />
      <path d="M22 26l4-6M28 29l4-6" />
      <path d="M14 52v6M26 52v6M38 52v6M50 52v6" />
    </svg>
  );
}

export function Smile(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="32" cy="32" r="24" />
      <circle cx="24" cy="26" r="2" fill="currentColor" stroke="none" />
      <circle cx="40" cy="26" r="2" fill="currentColor" stroke="none" />
      <path d="M21 37q11 12 22 0" />
    </svg>
  );
}

export function Star(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M32 6l7.4 15.2 16.6 2.4-12 11.8 2.8 16.6L32 44.1 17.2 52l2.8-16.6-12-11.8 16.6-2.4z" />
    </svg>
  );
}

export function Arrow(p: P) {
  return (
    <svg {...base} strokeWidth={2} {...p}>
      <path d="M10 32h42M36 16l16 16-16 16" />
    </svg>
  );
}

export function Pin(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M32 58C18 42 12 34 12 25a20 20 0 0140 0c0 9-6 17-20 33z" />
      <circle cx="32" cy="25" r="7" />
    </svg>
  );
}

export function Phone(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M14 8h10l4 12-6 4a34 34 0 0018 18l4-6 12 4v10a6 6 0 01-6 6C26 56 8 38 8 14a6 6 0 016-6z" />
    </svg>
  );
}

export function Mail(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="6" y="12" width="52" height="40" rx="6" />
      <path d="M8 16l24 20 24-20" />
    </svg>
  );
}

export function Eye(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M4 32q28-26 56 0-28 26-56 0z" />
      <circle cx="32" cy="32" r="8" />
      <circle cx="32" cy="32" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Heart(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M32 54C10 38 6 26 10 18c5-9 17-8 22 2 5-10 17-11 22-2 4 8 0 20-22 36z" />
    </svg>
  );
}

export function Sun(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="32" cy="32" r="10" />
      <path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.6 5.6M44.8 44.8l5.6 5.6M13.6 50.4l5.6-5.6M44.8 19.2l5.6-5.6" />
    </svg>
  );
}
