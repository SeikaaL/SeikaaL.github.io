import { useState } from 'react';
import PixelSpriteCanvas from './PixelSpriteCanvas';

const RAIN_DROPS = [
  { x: 18, delay: '0s', dur: '0.8s' },
  { x: 42, delay: '0.25s', dur: '0.95s' },
  { x: 68, delay: '0.5s', dur: '0.75s' },
  { x: 96, delay: '0.1s', dur: '0.9s' },
  { x: 126, delay: '0.4s', dur: '0.82s' },
  { x: 154, delay: '0.65s', dur: '0.88s' },
  { x: 180, delay: '0.2s', dur: '0.78s' },
  { x: 204, delay: '0.55s', dur: '0.92s' },
];

const STARS = [
  { cx: 26, cy: 24, r: 2, delay: '0s' },
  { cx: 64, cy: 18, r: 1.6, delay: '0.7s' },
  { cx: 112, cy: 32, r: 2.2, delay: '1.3s' },
  { cx: 158, cy: 20, r: 1.7, delay: '0.4s' },
  { cx: 194, cy: 36, r: 2, delay: '1.1s' },
  { cx: 88, cy: 48, r: 1.4, delay: '1.8s' },
];

export default function CozyRoomScene({
  mood,
  lampOn,
  lofiPlaying,
  completedQuests,
  onOpenApp,
  onCycleWeather,
  onToggleLamp,
  onToggleLofi,
  onSipCoffee,
  onPetSlime,
}) {
  const [slimeSquish, setSlimeSquish] = useState(false);

  const handleSlimeClick = (e) => {
    setSlimeSquish(false);
    window.requestAnimationFrame(() => setSlimeSquish(true));
    onPetSlime(e);
  };

  const hasQuest = (questId) => !completedQuests.includes(questId);

  const moodLabels = {
    sunset: 'JENDELA • Sore Hangat (Klik Ganti)',
    night: 'JENDELA • Malam Lo-Fi (Klik Ganti)',
    rain: 'JENDELA • Hujan Rintik (Klik Ganti)',
  };

  return (
    <div className="room-container">
      {/* Wall + Wainscoting Trim */}
      <div className="room-wall">
        <div className="wall-trim" />
      </div>

      {/* Wooden Desk Tabletop (Full-Width Grounding) */}
      <div className="desk-surface">
        <div className="desk-mat" />
      </div>

      {/* Atmospheric Lighting Overlays */}
      <div className="sunbeam-overlay" />
      <div className="lamp-glow-overlay" />
      <div className="room-vignette" />

      {/* Interactive Cozy Room Diorama Stage */}
      <div className="diorama-stage">
        {/* ================================================================
            1. ANIMATED WINDOW (TOP LEFT WALL) — Weather / Time of Day
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onCycleWeather}
          aria-label="Ganti suasana cuaca dan waktu"
          style={{
            left: '3.5%',
            top: '13%',
            width: 'clamp(170px, 21vw, 252px)',
            zIndex: 8,
          }}
        >
          <span className="hotspot-label below">{moodLabels[mood]}</span>
          <svg viewBox="0 0 240 185" width="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id="skySunset" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3c265a" />
                <stop offset="48%" stopColor="#c45c6a" />
                <stop offset="100%" stopColor="#ffbe6b" />
              </linearGradient>
              <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d1026" />
                <stop offset="60%" stopColor="#1c254a" />
                <stop offset="100%" stopColor="#2f3b6e" />
              </linearGradient>
              <linearGradient id="skyRain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b2436" />
                <stop offset="55%" stopColor="#32435c" />
                <stop offset="100%" stopColor="#526882" />
              </linearGradient>
              <clipPath id="windowGlassClip">
                <rect x="18" y="16" width="204" height="146" rx="4" />
              </clipPath>
            </defs>

            {/* Outer Wooden Window Frame */}
            <rect x="6" y="6" width="228" height="168" rx="8" fill="#5e3a29" stroke="#261614" strokeWidth="4" />
            <rect x="14" y="14" width="212" height="150" rx="4" fill="#3a2319" />

            {/* Sky Viewport */}
            <g clipPath="url(#windowGlassClip)">
              <rect
                x="18"
                y="16"
                width="204"
                height="146"
                fill={
                  mood === 'sunset'
                    ? 'url(#skySunset)'
                    : mood === 'night'
                    ? 'url(#skyNight)'
                    : 'url(#skyRain)'
                }
              />

              {mood === 'sunset' && (
                <>
                  <circle cx="158" cy="96" r="24" fill="#ffe18c" opacity="0.92" />
                  <circle cx="158" cy="96" r="34" fill="#ffb766" opacity="0.28" />
                  <g className="cloud-drift" opacity="0.88">
                    <rect x="34" y="44" width="56" height="12" rx="6" fill="#ffd4a8" />
                    <rect x="46" y="36" width="32" height="12" rx="6" fill="#ffe5c4" />
                    <rect x="140" y="54" width="48" height="10" rx="5" fill="#ffc599" />
                  </g>
                </>
              )}

              {mood === 'night' && (
                <>
                  {STARS.map((s, idx) => (
                    <circle
                      key={idx}
                      cx={s.cx}
                      cy={s.cy}
                      r={s.r}
                      fill="#fff6c7"
                      className="star-twinkle"
                      style={{ animationDelay: s.delay }}
                    />
                  ))}
                  <circle cx="172" cy="48" r="16" fill="#fef3b8" />
                  <circle cx="179" cy="44" r="14" fill="#182040" />
                </>
              )}

              {mood === 'rain' && (
                <>
                  <g className="cloud-drift" opacity="0.8">
                    <rect x="24" y="24" width="84" height="18" rx="9" fill="#445570" />
                    <rect x="122" y="30" width="90" height="16" rx="8" fill="#3a4b63" />
                  </g>
                  {RAIN_DROPS.map((drop, i) => (
                    <line
                      key={i}
                      x1={drop.x}
                      y1="14"
                      x2={drop.x - 10}
                      y2="34"
                      stroke="#a9d4ff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="rain-drop"
                      style={{ animationDelay: drop.delay, animationDuration: drop.dur }}
                    />
                  ))}
                </>
              )}

              {/* Distant Pixel City Skyline */}
              <g fill={mood === 'sunset' ? '#3a2247' : '#13172b'}>
                <rect x="18" y="114" width="26" height="50" />
                <rect x="48" y="98" width="28" height="66" />
                <rect x="82" y="118" width="24" height="46" />
                <rect x="110" y="106" width="32" height="58" />
                <rect x="148" y="122" width="28" height="42" />
                <rect x="180" y="102" width="42" height="62" />
              </g>

              <g fill={mood === 'sunset' ? '#ffd27d' : '#ffda7a'} opacity={mood === 'sunset' ? 0.55 : 0.9}>
                <rect x="54" y="108" width="5" height="5" />
                <rect x="64" y="108" width="5" height="5" />
                <rect x="54" y="120" width="5" height="5" />
                <rect x="118" y="116" width="5" height="5" />
                <rect x="128" y="128" width="5" height="5" />
                <rect x="190" y="112" width="6" height="5" />
                <rect x="204" y="124" width="6" height="5" />
                <rect x="26" y="126" width="5" height="5" />
              </g>

              <polygon points="24,18 52,18 24,58" fill="#ffffff" opacity="0.11" />
              <polygon points="150,18 172,18 118,98 102,98" fill="#ffffff" opacity="0.06" />
            </g>

            {/* Inner Window Crossbars */}
            <rect x="116" y="14" width="8" height="150" fill="#6b4430" stroke="#261614" strokeWidth="2" />
            <rect x="14" y="88" width="212" height="8" fill="#6b4430" stroke="#261614" strokeWidth="2" />

            {/* Windowsill & Mini Plant */}
            <rect x="0" y="166" width="240" height="15" rx="4" fill="#82533b" stroke="#261614" strokeWidth="3.5" />
            <polygon points="34,166 56,166 52,148 38,148" fill="#c96543" stroke="#261614" strokeWidth="2.5" />
            <rect x="35" y="144" width="20" height="5" rx="2" fill="#de7854" stroke="#261614" strokeWidth="2" />
            <circle cx="45" cy="136" r="8" fill="#49b675" stroke="#261614" strokeWidth="2.2" />
            <circle cx="38" cy="140" r="6" fill="#67d48f" stroke="#261614" strokeWidth="2" />
            <circle cx="52" cy="140" r="6" fill="#3a9c60" stroke="#261614" strokeWidth="2" />
          </svg>
        </button>

        {/* ================================================================
            2. CORKBOARD / PINBOARD (WALL CENTER-LEFT) — Opens Profile App
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('profile')}
          aria-label="Buka papan profil dan perjalanan semester 3"
          style={{
            left: '28%',
            top: '13.5%',
            width: 'clamp(165px, 19.5vw, 236px)',
            zIndex: 8,
          }}
        >
          {hasQuest('inspect_profile') && <span className="quest-beacon">!</span>}
          <span className="hotspot-label below">[1] PINBOARD • Profil & TI Sem 3</span>
          <svg viewBox="0 0 220 155" width="100%" style={{ display: 'block' }}>
            <rect x="4" y="4" width="212" height="147" rx="8" fill="#7c4e33" stroke="#241518" strokeWidth="4" />
            <rect x="14" y="14" width="192" height="127" rx="4" fill="#c28e5b" stroke="#533220" strokeWidth="2.5" />
            <path d="M56 38 L120 44 L164 88" fill="none" stroke="#d94848" strokeWidth="2.2" strokeDasharray="4 2" />

            {/* Polaroid Card Featuring Real Warisan Rasa Game Icon! */}
            <g transform="rotate(-4 58 62)">
              <rect x="26" y="26" width="64" height="76" rx="3" fill="#fff7e8" stroke="#2b1b24" strokeWidth="2.5" />
              <rect x="32" y="33" width="52" height="46" rx="2" fill="#2c1d2e" />
              <image
                href="assets/warisan-rasa/app_icon.png"
                x="35"
                y="34"
                width="46"
                height="44"
                preserveAspectRatio="xMidYMid meet"
                style={{ imageRendering: 'pixelated' }}
              />
              <text x="58" y="93" textAnchor="middle" fill="#2b1b24" fontSize="7.4" fontFamily="monospace" fontWeight="700">
                FARID • TI3
              </text>
              <circle cx="58" cy="29" r="4" fill="#ef4444" stroke="#241518" strokeWidth="1.8" />
            </g>

            {/* Yellow Sticky Note: GODOT */}
            <g transform="rotate(3 132 52)">
              <rect x="104" y="26" width="54" height="46" rx="2" fill="#fde068" stroke="#2b1b24" strokeWidth="2.2" />
              <text x="131" y="45" textAnchor="middle" fill="#2b1b24" fontSize="8.5" fontFamily="monospace" fontWeight="700">
                WARISAN
              </text>
              <text x="131" y="58" textAnchor="middle" fill="#5a4116" fontSize="8" fontFamily="monospace" fontWeight="700">
                RASA!
              </text>
              <circle cx="131" cy="29" r="3.5" fill="#3b82f6" stroke="#241518" strokeWidth="1.6" />
            </g>

            {/* Mint Sticky Note: ASEPRITE */}
            <g transform="rotate(-3 166 104)">
              <rect x="138" y="82" width="56" height="44" rx="2" fill="#86efac" stroke="#2b1b24" strokeWidth="2.2" />
              <text x="166" y="102" textAnchor="middle" fill="#1b3022" fontSize="8" fontFamily="monospace" fontWeight="700">
                PIXEL
              </text>
              <text x="166" y="114" textAnchor="middle" fill="#1b3022" fontSize="7.5" fontFamily="monospace">
                ASEPRITE
              </text>
              <circle cx="166" cy="85" r="3.5" fill="#a855f7" stroke="#241518" strokeWidth="1.6" />
            </g>

            {/* Small Pink Note */}
            <rect x="92" y="92" width="38" height="34" rx="2" fill="#fbcfe8" stroke="#2b1b24" strokeWidth="2" />
            <text x="111" y="112" textAnchor="middle" fill="#4c1d34" fontSize="8" fontFamily="monospace" fontWeight="700">
              BIO
            </text>
          </svg>
        </button>

        {/* ================================================================
            3. UNIFIED WALL SHELF ASSEMBLY (TOP RIGHT)
               All items sit strictly flush ON the wooden plank — ZERO floating!
           ================================================================ */}
        <div
          style={{
            position: 'absolute',
            right: '4.5%',
            top: '14%',
            width: 'clamp(255px, 33vw, 415px)',
            zIndex: 9,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top Row: Books + Lo-Fi Radio + Plant Pot sitting squarely on the plank */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              padding: '0 14px',
              gap: '8px',
              position: 'relative',
              zIndex: 3,
              marginBottom: '-2px',
            }}
          >
            {/* 3A. SKILL BOOKS & CARTRIDGE -> Opens Skills Grimoire App */}
            <button
              type="button"
              className="desk-hotspot"
              onClick={() => onOpenApp('skills')}
              aria-label="Buka buku skill tree Python, Java, Godot, dan Aseprite"
              style={{
                position: 'relative',
                width: '45%',
                zIndex: 4,
              }}
            >
              {hasQuest('inspect_skills') && <span className="quest-beacon" style={{ top: '-8px', right: '-4px' }}>!</span>}
              <span className="hotspot-label below">[3] SKILL GRIMOIRE • Python, Java, Godot</span>
              <svg viewBox="6 8 158 102" width="100%" style={{ display: 'block' }}>
                {/* Book 1: PYTHON */}
                <rect x="10" y="18" width="28" height="90" rx="4" fill="#eab308" stroke="#241518" strokeWidth="3" />
                <rect x="14" y="28" width="20" height="6" fill="#fef08a" />
                <text
                  x="24"
                  y="72"
                  textAnchor="middle"
                  fill="#241518"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                  transform="rotate(-90 24 72)"
                >
                  PYTHON
                </text>

                {/* Book 2: JAVA */}
                <rect x="41" y="12" width="30" height="96" rx="4" fill="#ea580c" stroke="#241518" strokeWidth="3" />
                <rect x="45" y="22" width="22" height="6" fill="#fed7aa" />
                <text
                  x="56"
                  y="70"
                  textAnchor="middle"
                  fill="#fff7ed"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  transform="rotate(-90 56 70)"
                >
                  JAVA
                </text>

                {/* Book 3: GODOT */}
                <rect x="74" y="20" width="32" height="88" rx="4" fill="#3b82f6" stroke="#241518" strokeWidth="3" />
                <rect x="78" y="30" width="24" height="6" fill="#bfdbfe" />
                <text
                  x="90"
                  y="72"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9"
                  fontFamily="monospace"
                  fontWeight="700"
                  transform="rotate(-90 90 72)"
                >
                  GODOT
                </text>

                {/* Retro Game Cartridge Standing Flush on Shelf */}
                <rect x="112" y="40" width="46" height="68" rx="5" fill="#7c3aed" stroke="#241518" strokeWidth="3" />
                <rect x="118" y="49" width="34" height="32" rx="3" fill="#ede9fe" stroke="#241518" strokeWidth="2" />
                <text x="135" y="65" textAnchor="middle" fill="#4c1d95" fontSize="8" fontFamily="monospace" fontWeight="700">
                  SKILL
                </text>
                <text x="135" y="74" textAnchor="middle" fill="#6d28d9" fontSize="7" fontFamily="monospace" fontWeight="700">
                  TREE
                </text>
                <line x1="120" y1="90" x2="150" y2="90" stroke="#4c1d95" strokeWidth="3" />
                <line x1="120" y1="96" x2="150" y2="96" stroke="#4c1d95" strokeWidth="3" />
              </svg>
            </button>

            {/* 3B. RETRO LO-FI RADIO SPEAKER -> Toggle Cozy Audio */}
            <button
              type="button"
              className="desk-hotspot"
              onClick={onToggleLofi}
              aria-label="Putar atau matikan musik Lo-Fi"
              style={{
                position: 'relative',
                width: '30%',
                zIndex: 4,
              }}
            >
              <span className="hotspot-label below">
                {lofiPlaying ? 'RADIO LO-FI • Aktif ♪ (Klik Matikan)' : 'RADIO LO-FI • Putar Musik Chill ♪'}
              </span>
              {lofiPlaying && (
                <>
                  <span className="music-note" style={{ left: '15%', top: '-12px' }}>
                    ♪
                  </span>
                  <span className="music-note" style={{ right: '14%', top: '-18px', animationDelay: '0.9s' }}>
                    ♫
                  </span>
                </>
              )}
              <svg viewBox="4 0 108 82" width="100%" style={{ display: 'block' }}>
                <line x1="22" y1="22" x2="44" y2="4" stroke="#d8c3a5" strokeWidth="3" strokeLinecap="round" />
                <circle cx="44" cy="4" r="3.5" fill="#f5b95b" stroke="#241518" strokeWidth="1.5" />
                {/* Retro Wood/Coral Boombox Body sitting flush at y=80 */}
                <rect x="6" y="20" width="104" height="60" rx="8" fill="#d97746" stroke="#241518" strokeWidth="3.5" />
                <rect x="13" y="27" width="90" height="46" rx="5" fill="#3a2838" />
                <circle cx="38" cy="50" r="16" fill="#241926" stroke="#e6b873" strokeWidth="2.5" />
                <circle cx="38" cy="50" r="8" fill={lofiPlaying ? '#f5b95b' : '#4f3a54'} />
                <rect
                  x="62"
                  y="34"
                  width="34"
                  height="16"
                  rx="3"
                  fill={lofiPlaying ? '#58d68d' : '#2a2233'}
                  stroke="#1b131e"
                  strokeWidth="2"
                />
                <text
                  x="79"
                  y="45"
                  textAnchor="middle"
                  fill={lofiPlaying ? '#16261d' : '#8b7999'}
                  fontSize="8"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {lofiPlaying ? 'LO-FI' : 'OFF'}
                </text>
                <circle cx="70" cy="62" r="5" fill="#e6b873" stroke="#1b131e" strokeWidth="2" />
                <circle cx="88" cy="62" r="5" fill="#e6b873" stroke="#1b131e" strokeWidth="2" />
              </svg>
            </button>

            {/* 3C. HANGING IVY POT — Pot sits flat on shelf, vines drape over front edge */}
            <div
              style={{
                position: 'relative',
                width: '18%',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            >
              <svg viewBox="10 4 56 64" width="100%" style={{ display: 'block', overflow: 'visible' }}>
                <polygon points="16,66 54,66 49,38 21,38" fill="#d97a54" stroke="#241518" strokeWidth="3" />
                <rect x="17" y="32" width="36" height="8" rx="3" fill="#eb916c" stroke="#241518" strokeWidth="2.5" />
                <circle cx="24" cy="26" r="10" fill="#4ade80" stroke="#241518" strokeWidth="2.5" />
                <circle cx="44" cy="24" r="11" fill="#22c55e" stroke="#241518" strokeWidth="2.5" />
                <circle cx="34" cy="17" r="10" fill="#86efac" stroke="#241518" strokeWidth="2.5" />
                {/* Trailing Vines Draping Down Over the Wooden Plank Front */}
                <path d="M50 38 Q64 68 53 102" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
                <circle cx="57" cy="58" r="5.5" fill="#4ade80" stroke="#241518" strokeWidth="2" />
                <circle cx="54" cy="80" r="5" fill="#22c55e" stroke="#241518" strokeWidth="2" />
                <circle cx="55" cy="99" r="4.5" fill="#86efac" stroke="#241518" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Wooden Shelf Plank Directly Underneath Objects */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '16px',
              background: 'linear-gradient(180deg, #a66c48 0%, #74452b 100%)',
              border: '3px solid #241518',
              borderRadius: '6px',
              boxShadow: '0 8px 16px rgba(0,0,0,0.44)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            {/* Left & Right Shelf Brackets */}
            <div
              style={{
                position: 'absolute',
                left: '14%',
                top: '12px',
                width: '12px',
                height: '22px',
                background: '#3d252b',
                border: '2.5px solid #1e1318',
                borderRadius: '0 0 4px 4px',
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: '14%',
                top: '12px',
                width: '12px',
                height: '22px',
                background: '#3d252b',
                border: '2.5px solid #1e1318',
                borderRadius: '0 0 4px 4px',
              }}
            />
          </div>
        </div>

        {/* ================================================================
            4. STEAMING COFFEE MUG (LEFT DESK) — Restore Energy +25
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onSipCoffee}
          aria-label="Minum kopi hangat untuk menambah energi"
          style={{
            left: '5.5%',
            bottom: '19%',
            width: 'clamp(64px, 7vw, 88px)',
            zIndex: 12,
          }}
        >
          <span className="hotspot-label">KOPI HANGAT • +25 Energi ⚡</span>
          <svg viewBox="0 0 92 104" width="100%" style={{ display: 'block' }}>
            <path
              className="steam-puff"
              d="M32 34 Q27 24 34 14"
              fill="none"
              stroke="#fff4df"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              className="steam-puff delay-1"
              d="M46 32 Q52 20 45 10"
              fill="none"
              stroke="#fff4df"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              className="steam-puff delay-2"
              d="M58 35 Q62 25 56 16"
              fill="none"
              stroke="#fff4df"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse cx="44" cy="92" rx="34" ry="8" fill="rgba(16,8,18,0.42)" />
            <ellipse cx="44" cy="89" rx="30" ry="7" fill="#c48a54" stroke="#241518" strokeWidth="2.5" />
            <path d="M64 52 C80 52 80 76 64 76" fill="none" stroke="#f5e6d3" strokeWidth="7" strokeLinecap="round" />
            <path d="M64 52 C80 52 80 76 64 76" fill="none" stroke="#241518" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="20" y="42" width="48" height="46" rx="8" fill="#fff5e6" stroke="#241518" strokeWidth="3.5" />
            <ellipse cx="44" cy="44" rx="22" ry="6" fill="#4f2918" stroke="#241518" strokeWidth="2.5" />
            <rect x="38" y="60" width="5" height="5" fill="#ef4444" />
            <rect x="45" y="60" width="5" height="5" fill="#ef4444" />
            <rect x="36" y="63" width="16" height="5" fill="#ef4444" />
            <rect x="39" y="68" width="10" height="4" fill="#ef4444" />
            <rect x="42" y="72" width="4" height="3" fill="#ef4444" />
          </svg>
        </button>

        {/* ================================================================
            5. PIKO THE PIXEL SLIME (LEFT-CENTER DESK) — Interactive Pet
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={handleSlimeClick}
          aria-label="Elus Piko si Pixel Slime"
          style={{
            left: '16.5%',
            bottom: '20.5%',
            width: 'clamp(76px, 7.6vw, 96px)',
            zIndex: 13,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span className="hotspot-label">PIKO SLIME • Elus (+15 Mood ♥)</span>
          <div className={slimeSquish ? 'slime-squish' : ''} style={{ position: 'relative', zIndex: 2 }}>
            <PixelSpriteCanvas spriteKey="slime" size={76} fps={2.5} />
          </div>
          <div
            style={{
              width: '74px',
              height: '16px',
              marginTop: '-12px',
              borderRadius: '999px',
              background: '#3d6b47',
              border: '3px solid #22141c',
              boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
            }}
          />
        </button>

        {/* ================================================================
            6. MAIN GAME DEV MONITOR + KEYBOARD (CENTER DESK)
               Displays REAL Warisan Rasa World Map inside Godot 4 Viewport!
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('projects')}
          aria-label="Buka Monitor PC untuk melihat proyek Warisan Rasa, AETHERYA, JULLCOM dan mini-game"
          style={{
            left: '50%',
            bottom: '15.5%',
            transform: 'translateX(-50%)',
            width: 'clamp(280px, 31vw, 405px)',
            zIndex: 14,
          }}
        >
          {hasQuest('inspect_projects') && <span className="quest-beacon" style={{ top: '-10px', right: '14px' }}>!</span>}
          <span className="hotspot-label">[2] MONITOR GODOT • Proyek &amp; Playable Mini-Game!</span>
          <svg viewBox="0 0 400 280" width="100%" style={{ display: 'block' }}>
            <defs>
              <clipPath id="godotViewportClip">
                <rect x="123" y="51" width="152" height="94" rx="2" />
              </clipPath>
            </defs>

            <rect x="28" y="8" width="344" height="196" rx="18" fill="#58a6df" opacity={mood === 'sunset' ? '0.16' : '0.28'} />

            {/* Stand */}
            <ellipse cx="200" cy="226" rx="74" ry="12" fill="rgba(10,6,18,0.48)" />
            <rect x="174" y="196" width="52" height="28" fill="#3b304f" stroke="#1c1424" strokeWidth="3.5" />
            <rect x="142" y="218" width="116" height="13" rx="5" fill="#52436b" stroke="#1c1424" strokeWidth="3.5" />

            {/* Casing & Bezel */}
            <rect x="34" y="14" width="332" height="188" rx="14" fill="#3a2f4d" stroke="#1a1222" strokeWidth="4.5" />
            <rect x="48" y="28" width="304" height="156" rx="6" fill="#181c2e" stroke="#251d33" strokeWidth="3" />

            {/* Top Editor Bar */}
            <rect x="48" y="28" width="304" height="18" fill="#232942" />
            <circle cx="59" cy="37" r="3.5" fill="#f87171" />
            <circle cx="70" cy="37" r="3.5" fill="#fbbf24" />
            <circle cx="81" cy="37" r="3.5" fill="#4ade80" />
            <text x="198" y="40" textAnchor="middle" fill="#a8c5eb" fontSize="8.5" fontFamily="monospace" fontWeight="700">
              Godot 4 — WarisanRasa.tscn
            </text>
            <polygon points="334,33 343,37 334,41" fill="#58d68d" />

            {/* Left Scene Tree Panel */}
            <rect x="52" y="50" width="66" height="129" rx="3" fill="#1e2438" />
            <text x="58" y="63" fill="#7aa6d8" fontSize="7" fontFamily="monospace" fontWeight="700">
              Scene
            </text>
            <rect x="56" y="69" width="56" height="12" rx="2" fill="#2c3a5e" />
            <text x="60" y="78" fill="#e2eeff" fontSize="6.6" fontFamily="monospace">
              WarungMap
            </text>
            <text x="62" y="92" fill="#9cc6f0" fontSize="6.4" fontFamily="monospace">
              TileMap
            </text>
            <text x="62" y="105" fill="#86efac" fontSize="6.4" fontFamily="monospace">
              Raka
            </text>
            <text x="62" y="118" fill="#fde047" fontSize="6.4" fontFamily="monospace">
              CookingMgr
            </text>
            <text x="62" y="131" fill="#c4b5fd" fontSize="6.4" fontFamily="monospace">
              NPCVillage
            </text>
            <text x="58" y="168" fill="#64748b" fontSize="6.2" fontFamily="monospace">
              v1.1.0 OK
            </text>

            {/* Center 2D Godot Viewport Showing REAL Warisan Rasa World Map! */}
            <rect x="122" y="50" width="154" height="96" rx="3" fill="#1b2638" stroke="#3b5a8a" strokeWidth="1.5" />
            <g clipPath="url(#godotViewportClip)">
              <image
                href="assets/warisan-rasa/world_map_art.png"
                x="123"
                y="51"
                width="152"
                height="94"
                preserveAspectRatio="xMidYMid slice"
                style={{ imageRendering: 'pixelated' }}
              />
            </g>

            {/* Bottom Output Console */}
            <rect x="122" y="150" width="154" height="29" rx="3" fill="#151929" />
            <text x="128" y="162" fill="#58d68d" fontSize="6.8" fontFamily="monospace">
              &gt; Klik PC: Lihat Proyek
            </text>
            <text x="128" y="173" fill="#fbbf24" fontSize="6.8" fontFamily="monospace">
              &gt; + Playable Mini-Game!
            </text>

            {/* Right Inspector Panel */}
            <rect x="280" y="50" width="68" height="129" rx="3" fill="#1e2438" />
            <text x="286" y="63" fill="#f5b95b" fontSize="7" fontFamily="monospace" fontWeight="700">
              Inspector
            </text>
            <image
              href="assets/warisan-rasa/dish_rendang.png"
              x="296"
              y="69"
              width="36"
              height="36"
              style={{ imageRendering: 'pixelated' }}
            />
            <rect x="286" y="110" width="54" height="6" rx="2" fill="#334155" />
            <rect x="286" y="110" width="44" height="6" rx="2" fill="#58d68d" />
            <rect x="286" y="122" width="54" height="18" rx="3" fill="#2c3e5a" />
            <text x="313" y="134" textAnchor="middle" fill="#a5f3fc" fontSize="6.5" fontFamily="monospace" fontWeight="700">
              RUN ▶
            </text>

            <circle cx="342" cy="193" r="3" fill="#58d68d" className="led-blink" />

            {/* Mechanical Keyboard */}
            <rect x="76" y="238" width="198" height="36" rx="7" fill="#3c314f" stroke="#1a1222" strokeWidth="3.5" />
            <g fill="#f5e9d6">
              <rect x="86" y="245" width="13" height="7" rx="1.5" fill="#f5b95b" />
              <rect x="103" y="245" width="13" height="7" rx="1.5" />
              <rect x="120" y="245" width="13" height="7" rx="1.5" />
              <rect x="137" y="245" width="13" height="7" rx="1.5" />
              <rect x="154" y="245" width="13" height="7" rx="1.5" />
              <rect x="171" y="245" width="13" height="7" rx="1.5" />
              <rect x="188" y="245" width="13" height="7" rx="1.5" />
              <rect x="205" y="245" width="13" height="7" rx="1.5" />
              <rect x="222" y="245" width="13" height="7" rx="1.5" />
              <rect x="239" y="245" width="24" height="7" rx="1.5" fill="#a78bfa" />

              <rect x="86" y="256" width="20" height="7" rx="1.5" fill="#7c6899" />
              <rect x="110" y="256" width="14" height="7" rx="1.5" />
              <rect x="128" y="256" width="68" height="7" rx="1.5" fill="#e6b873" />
              <rect x="200" y="256" width="14" height="7" rx="1.5" />
              <rect x="218" y="256" width="14" height="7" rx="1.5" />
              <rect x="236" y="256" width="27" height="7" rx="1.5" fill="#58a6df" />
            </g>

            {/* Mouse */}
            <rect x="292" y="241" width="30" height="33" rx="13" fill="#efe3d1" stroke="#1a1222" strokeWidth="3" />
            <line x1="307" y1="242" x2="307" y2="256" stroke="#1a1222" strokeWidth="2" />
            <rect x="305" y="248" width="4" height="7" rx="2" fill="#f5b95b" />
          </svg>
        </button>

        {/* ================================================================
            7. ASEPRITE PEN TABLET (RIGHT-CENTER DESK) — Shows Real Warisan Rasa Sprite!
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('aseprite')}
          aria-label="Buka Aseprite Pixel Art Studio dan galeri aset Warisan Rasa"
          style={{
            right: '17%',
            bottom: '16.5%',
            width: 'clamp(124px, 12.8vw, 166px)',
            zIndex: 13,
          }}
        >
          {hasQuest('try_aseprite') && <span className="quest-beacon">!</span>}
          <span className="hotspot-label">[4] PEN TABLET • Aset Warisan Rasa &amp; Aseprite</span>
          <svg viewBox="0 0 176 122" width="100%" style={{ display: 'block' }}>
            <ellipse cx="86" cy="108" rx="74" ry="10" fill="rgba(12,6,18,0.44)" />
            <rect x="10" y="18" width="146" height="88" rx="10" fill="#2c243b" stroke="#16101e" strokeWidth="3.5" />
            <rect x="18" y="32" width="8" height="12" rx="2" fill="#53446e" />
            <rect x="18" y="48" width="8" height="12" rx="2" fill="#53446e" />
            <rect x="18" y="64" width="8" height="12" rx="2" fill="#f5b95b" />
            <rect x="18" y="80" width="8" height="12" rx="2" fill="#53446e" />
            <rect x="32" y="26" width="114" height="72" rx="5" fill="#463b5c" stroke="#16101e" strokeWidth="2.5" />

            {/* Checkered Aseprite Canvas + Real Dish Rendang Sprite! */}
            <rect x="52" y="34" width="56" height="56" fill="#d8d4e0" />
            <rect x="52" y="34" width="14" height="14" fill="#b7b1c4" />
            <rect x="80" y="34" width="14" height="14" fill="#b7b1c4" />
            <rect x="66" y="48" width="14" height="14" fill="#b7b1c4" />
            <rect x="94" y="48" width="14" height="14" fill="#b7b1c4" />
            <rect x="52" y="62" width="14" height="14" fill="#b7b1c4" />
            <rect x="80" y="62" width="14" height="14" fill="#b7b1c4" />
            <rect x="66" y="76" width="14" height="14" fill="#b7b1c4" />
            <rect x="94" y="76" width="14" height="14" fill="#b7b1c4" />

            <image
              href="assets/warisan-rasa/dish_rendang.png"
              x="54"
              y="36"
              width="52"
              height="52"
              style={{ imageRendering: 'pixelated' }}
            />

            <rect x="37" y="35" width="9" height="9" fill="#4ade80" />
            <rect x="37" y="47" width="9" height="9" fill="#60a5fa" />
            <rect x="37" y="59" width="9" height="9" fill="#fde047" />
            <rect x="37" y="71" width="9" height="9" fill="#f472b6" />
            <rect x="37" y="83" width="9" height="9" fill="#a78bfa" />

            <g transform="rotate(24 148 64)">
              <rect x="142" y="18" width="11" height="80" rx="5" fill="#e2d9f3" stroke="#16101e" strokeWidth="2.5" />
              <polygon points="142,96 153,96 147.5,108" fill="#16101e" />
              <rect x="144" y="40" width="7" height="14" rx="2" fill="#a78bfa" />
            </g>
          </svg>
        </button>

        {/* ================================================================
            8. RETRO COMMUNICATOR PHONE (RIGHT DESK) — Contact & Collab
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('contact')}
          aria-label="Buka kontak dan ajak kolaborasi"
          style={{
            right: '8.5%',
            bottom: '15%',
            width: 'clamp(62px, 6.4vw, 82px)',
            zIndex: 14,
          }}
        >
          {hasQuest('open_contact') && <span className="quest-beacon">!</span>}
          <span className="hotspot-label">[5] KONTAK • GitHub &amp; Email</span>
          <svg viewBox="0 0 84 114" width="100%" style={{ display: 'block' }}>
            <ellipse cx="42" cy="105" rx="30" ry="7" fill="rgba(12,6,18,0.44)" />
            <rect x="16" y="88" width="52" height="16" rx="4" fill="#6d4128" stroke="#1a1222" strokeWidth="3" />
            <rect x="14" y="10" width="56" height="84" rx="10" fill="#e6b873" stroke="#1a1222" strokeWidth="3.5" />
            <rect x="21" y="20" width="42" height="50" rx="5" fill="#1e2742" stroke="#1a1222" strokeWidth="2.5" />
            <rect x="29" y="34" width="26" height="18" rx="2" fill="#fff5df" stroke="#1a1222" strokeWidth="1.8" />
            <polyline points="29,35 42,45 55,35" fill="none" stroke="#ea580c" strokeWidth="2.2" />
            <text x="42" y="64" textAnchor="middle" fill="#58d68d" fontSize="7" fontFamily="monospace" fontWeight="700">
              HI DEV!
            </text>
            <circle cx="57" cy="16" r="3" fill="#58d68d" className="led-blink" />
            <circle cx="42" cy="81" r="5" fill="#46334f" stroke="#1a1222" strokeWidth="2" />
          </svg>
        </button>

        {/* ================================================================
            9. COZY ARCHITECT DESK LAMP (FAR RIGHT) — Toggle Warm Light
           ================================================================ */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onToggleLamp}
          aria-label="Nyalakan atau matikan lampu meja"
          style={{
            right: '1.8%',
            bottom: '25.5%',
            width: 'clamp(92px, 10.5vw, 134px)',
            zIndex: 11,
          }}
        >
          <span className="hotspot-label">
            LAMPU MEJA • {lampOn ? 'Menyala (Klik Matikan)' : 'Mati (Klik Nyalakan)'}
          </span>
          <svg viewBox="0 0 140 190" width="100%" style={{ display: 'block' }}>
            {lampOn && (
              <polygon points="32,72 82,84 106,184 0,184" fill="#ffcf75" opacity="0.22" />
            )}
            <ellipse cx="98" cy="176" rx="32" ry="9" fill="rgba(12,6,18,0.45)" />
            <path d="M72 174 C72 158 124 158 124 174 Z" fill="#d97a4a" stroke="#1d131c" strokeWidth="3.5" />
            <line x1="98" y1="160" x2="114" y2="96" stroke="#d8c3a5" strokeWidth="7" strokeLinecap="round" />
            <line x1="98" y1="160" x2="114" y2="96" stroke="#1d131c" strokeWidth="2" />
            <line x1="114" y1="96" x2="64" y2="52" stroke="#d8c3a5" strokeWidth="7" strokeLinecap="round" />
            <circle cx="114" cy="96" r="7" fill="#e6b873" stroke="#1d131c" strokeWidth="3" />
            <path
              d="M72 44 L86 78 L26 70 L50 38 Z"
              fill="#e07a47"
              stroke="#1d131c"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <ellipse
              cx="55"
              cy="75"
              rx="14"
              ry="7"
              fill={lampOn ? '#fff2b2' : '#574659'}
              stroke="#1d131c"
              strokeWidth="2.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
