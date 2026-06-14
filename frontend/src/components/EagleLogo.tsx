import { useId } from 'react'

export default function EagleLogo({ size = 32 }: { size?: number }) {
  const uid = useId().replace(/:/g, '')
  const gl = `gl${uid}`  // gold gradient
  const gs = `gs${uid}`  // shine gradient

  return (
    <svg width={size} height={size} viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gl} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#FFE55C"/>
          <stop offset="45%"  stopColor="#FFD700"/>
          <stop offset="100%" stopColor="#A87200"/>
        </linearGradient>
        <linearGradient id={gs} x1="0" y1="0" x2="0.7" y2="1">
          <stop offset="0%"   stopColor="#FFFDE0" stopOpacity="0.75"/>
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0"/>
        </linearGradient>
      </defs>

      {/* ── CUP BOWL ───────────────────────────────────────────────── */}
      <path d="M7 5 H41 C42 14 42 23 39 29 C36 34 30 37 24 37 C18 37 12 34 9 29 C6 23 6 14 7 5 Z"
            fill={`url(#${gl})`} stroke="#AA7800" strokeWidth="0.8"/>

      {/* Shine wash on left side */}
      <path d="M7 5 C6 14 6 23 9 29 C10 31 12 33 15 35"
            fill="none" stroke={`url(#${gs})`} strokeWidth="7" strokeLinecap="round"/>

      {/* Rim — top ellipse gives depth */}
      <ellipse cx="24" cy="5" rx="17" ry="3.2"
               fill={`url(#${gl})`} stroke="#AA7800" strokeWidth="0.7"/>
      <ellipse cx="24" cy="5" rx="13"  ry="1.9"
               fill="#FFE55C" opacity="0.55"/>

      {/* ── HANDLES ────────────────────────────────────────────────── */}
      {/* Drawn three layers: gold body · dark shadow · bright edge */}
      <path d="M7 11 C2 11 1 19 3.5 24 C5 27.5 7 26.5 7 23.5"
            stroke={`url(#${gl})`} strokeWidth="3.8" fill="none" strokeLinecap="round"/>
      <path d="M7 11 C2 11 1 19 3.5 24 C5 27.5 7 26.5 7 23.5"
            stroke="#AA7800" strokeWidth="3.8" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M7 11 C2 11 1 19 3.5 24 C5 27.5 7 26.5 7 23.5"
            stroke="#FFE55C" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.55"/>

      <path d="M41 11 C46 11 47 19 44.5 24 C43 27.5 41 26.5 41 23.5"
            stroke={`url(#${gl})`} strokeWidth="3.8" fill="none" strokeLinecap="round"/>
      <path d="M41 11 C46 11 47 19 44.5 24 C43 27.5 41 26.5 41 23.5"
            stroke="#AA7800" strokeWidth="3.8" fill="none" strokeLinecap="round" opacity="0.35"/>
      <path d="M41 11 C46 11 47 19 44.5 24 C43 27.5 41 26.5 41 23.5"
            stroke="#FFE55C" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.55"/>

      {/* ── STEM ───────────────────────────────────────────────────── */}
      <rect x="19" y="37" width="10" height="8" rx="1.5"
            fill={`url(#${gl})`} stroke="#AA7800" strokeWidth="0.6"/>
      <rect x="19.5" y="37.5" width="4" height="6" rx="0.75"
            fill="#FFE55C" opacity="0.3"/>

      {/* ── BASE — two stepped platforms ───────────────────────────── */}
      <rect x="13" y="45" width="22" height="4.5" rx="2.25"
            fill={`url(#${gl})`} stroke="#AA7800" strokeWidth="0.6"/>
      <rect x="14" y="45.5" width="12" height="1.4" rx="0.7"
            fill="#FFE55C" opacity="0.35"/>

      <rect x="9" y="49.5" width="30" height="5" rx="2.5"
            fill={`url(#${gl})`} stroke="#AA7800" strokeWidth="0.6"/>
      <rect x="10" y="50" width="15" height="1.5" rx="0.75"
            fill="#FFE55C" opacity="0.32"/>
    </svg>
  )
}
