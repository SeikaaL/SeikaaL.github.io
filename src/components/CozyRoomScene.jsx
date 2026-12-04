import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Coffee,
  FileText,
  FolderCode,
  Heart,
  Lamp,
  Mail,
  Music,
  Palette,
  Sparkles,
  User,
} from 'lucide-react';
import PixelSpriteCanvas from './PixelSpriteCanvas';
import { UI_TEXT } from '../data/i18n';
import { WALL_POSTER_OPTIONS } from '../data/portfolioData';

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

function formatClockParts(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return { hh, mm, colonVisible: date.getSeconds() % 2 === 0 };
}

function RoomStageContent({
  lang,
  mood,
  lampOn,
  lofiPlaying,
  deskTheme,
  mascotType,
  wallPoster,
  completedQuests,
  slimeSquish,
  hh,
  mm,
  colonVisible,
  onOpenApp,
  onCycleWeather,
  onSyncClockWeather,
  onToggleLamp,
  onToggleLofi,
  onSipCoffee,
  onSlimeClick,
  isMobileMiniature = false,
}) {
  const ui = UI_TEXT[lang] || UI_TEXT.id;
  const activePoster = WALL_POSTER_OPTIONS.find((p) => p.id === wallPoster) || WALL_POSTER_OPTIONS[0];
  const hasQuest = (questId) => !completedQuests.includes(questId);

  const renderMascotGraphic = (size = 72) => {
    if (mascotType === 'knight') {
      return <PixelSpriteCanvas spriteKey="knight" size={size} fps={2.5} />;
    }
    return <PixelSpriteCanvas spriteKey="slime" size={size} fps={2.5} />;
  };

  return (
    <>
      <div className="room-wall">
        <div className="wall-trim" />
      </div>

      <div className="desk-surface">
        <div className={`desk-mat desk-mat-${deskTheme}`} />
      </div>

      <div className="sunbeam-overlay" />
      <div className="lamp-glow-overlay" />
      <div className="room-vignette" />

      <div className="diorama-stage">
        {/* 1. ANIMATED WINDOW (TOP LEFT WALL) */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onCycleWeather}
          aria-label={ui.weatherHotspot[mood]}
          style={{
            left: '3.5%',
            top: isMobileMiniature ? '6%' : '13%',
            width: isMobileMiniature ? '210px' : 'clamp(170px, 21vw, 252px)',
            zIndex: 8,
          }}
        >
          <span className="hotspot-label below">{ui.weatherHotspot[mood]}</span>
          <svg viewBox="0 0 240 185" width="100%" style={{ display: 'block' }}>
            <defs>
              <linearGradient id={`skySunset-${isMobileMiniature ? 'm' : 'd'}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3c265a" />
                <stop offset="48%" stopColor="#c45c6a" />
                <stop offset="100%" stopColor="#ffbe6b" />
              </linearGradient>
              <linearGradient id={`skyNight-${isMobileMiniature ? 'm' : 'd'}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d1026" />
                <stop offset="60%" stopColor="#1c254a" />
                <stop offset="100%" stopColor="#2f3b6e" />
              </linearGradient>
              <linearGradient id={`skyRain-${isMobileMiniature ? 'm' : 'd'}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1b2436" />
                <stop offset="55%" stopColor="#32435c" />
                <stop offset="100%" stopColor="#526882" />
              </linearGradient>
              <clipPath id={`windowGlassClip-${isMobileMiniature ? 'm' : 'd'}`}>
                <rect x="18" y="16" width="204" height="146" rx="4" />
              </clipPath>
            </defs>

            <rect x="6" y="6" width="228" height="168" rx="8" fill="#5e3a29" stroke="#261614" strokeWidth="4" />
            <rect x="14" y="14" width="212" height="150" rx="4" fill="#3a2319" />

            <g clipPath={`url(#windowGlassClip-${isMobileMiniature ? 'm' : 'd'})`}>
              <rect
                x="18"
                y="16"
                width="204"
                height="146"
                fill={
                  mood === 'sunset'
                    ? `url(#skySunset-${isMobileMiniature ? 'm' : 'd'})`
                    : mood === 'night'
                    ? `url(#skyNight-${isMobileMiniature ? 'm' : 'd'})`
                    : `url(#skyRain-${isMobileMiniature ? 'm' : 'd'})`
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

            <rect x="116" y="14" width="8" height="150" fill="#6b4430" stroke="#261614" strokeWidth="2" />
            <rect x="14" y="88" width="212" height="8" fill="#6b4430" stroke="#261614" strokeWidth="2" />
            <rect x="0" y="166" width="240" height="15" rx="4" fill="#82533b" stroke="#261614" strokeWidth="3.5" />
            <polygon points="34,166 56,166 52,148 38,148" fill="#c96543" stroke="#261614" strokeWidth="2.5" />
            <rect x="35" y="144" width="20" height="5" rx="2" fill="#de7854" stroke="#261614" strokeWidth="2" />
            <circle cx="45" cy="136" r="8" fill="#49b675" stroke="#261614" strokeWidth="2.2" />
            <circle cx="38" cy="140" r="6" fill="#67d48f" stroke="#261614" strokeWidth="2" />
            <circle cx="52" cy="140" r="6" fill="#3a9c60" stroke="#261614" strokeWidth="2" />
          </svg>
        </button>

        {/* 2. CORKBOARD / PINBOARD */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('profile')}
          aria-label={ui.hotspots.pinboard}
          style={{
            left: '26.5%',
            top: isMobileMiniature ? '7%' : '13.5%',
            width: isMobileMiniature ? '195px' : 'clamp(160px, 18.8vw, 226px)',
            zIndex: 8,
          }}
        >
          {hasQuest('inspect_profile') && <span className="quest-beacon">!</span>}
          <span className="hotspot-label below">{ui.hotspots.pinboard}</span>
          <svg viewBox="0 0 220 155" width="100%" style={{ display: 'block' }}>
            <rect x="4" y="4" width="212" height="147" rx="8" fill="#7c4e33" stroke="#241518" strokeWidth="4" />
            <rect x="14" y="14" width="192" height="127" rx="4" fill="#c28e5b" stroke="#533220" strokeWidth="2.5" />
            <path d="M56 38 L120 44 L164 88" fill="none" stroke="#d94848" strokeWidth="2.2" strokeDasharray="4 2" />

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

            <rect x="92" y="92" width="38" height="34" rx="2" fill="#fbcfe8" stroke="#2b1b24" strokeWidth="2" />
            <text x="111" y="112" textAnchor="middle" fill="#4c1d34" fontSize="8" fontFamily="monospace" fontWeight="700">
              BIO
            </text>
          </svg>
        </button>

        {/* 2B. PERMANENT STUDIO DECOR / POSTER FRAME ON CENTER WALL (PC & MOBILE!) */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('shop')}
          aria-label={ui.hotspots.poster}
          style={{
            left: '48.2%',
            top: isMobileMiniature ? '8%' : '14%',
            width: isMobileMiniature ? '118px' : 'clamp(98px, 11vw, 134px)',
            zIndex: 8,
          }}
        >
          <span className="hotspot-label below">{ui.hotspots.poster}</span>
          <div
            style={{
              padding: '5px',
              borderRadius: '8px',
              background: '#6e432b',
              border: '3px solid #22141a',
              boxShadow: '0 8px 18px rgba(0,0,0,0.42)',
            }}
          >
            {activePoster.src ? (
              <img
                src={activePoster.src}
                alt={activePoster.id}
                className="pixel-canvas"
                style={{
                  width: '100%',
                  height: '76px',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  display: 'block',
                }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '76px',
                  borderRadius: '4px',
                  background: 'linear-gradient(135deg, #2b1f3b, #3a294d)',
                  border: '1.5px dashed #a78bfa',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  padding: '4px',
                }}
              >
                <Sparkles size={18} color="#f5b95b" />
                <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '8.5px', color: '#ffe8bd', textAlign: 'center' }}>
                  STUDIO DEKOR
                </span>
              </div>
            )}
          </div>
        </button>

        {/* 3. UNIFIED WALL SHELF ASSEMBLY */}
        <div
          style={{
            position: 'absolute',
            right: '4%',
            top: isMobileMiniature ? '7%' : '14%',
            width: isMobileMiniature ? '340px' : 'clamp(255px, 33vw, 415px)',
            zIndex: 9,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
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
            <button
              type="button"
              className="desk-hotspot"
              onClick={() => onOpenApp('skills')}
              aria-label={ui.hotspots.skills}
              style={{ position: 'relative', width: '45%', zIndex: 4 }}
            >
              {hasQuest('inspect_skills') && <span className="quest-beacon" style={{ top: '-8px', right: '-4px' }}>!</span>}
              <span className="hotspot-label below">{ui.hotspots.skills}</span>
              <svg viewBox="6 8 158 102" width="100%" style={{ display: 'block' }}>
                <rect x="10" y="18" width="28" height="90" rx="4" fill="#eab308" stroke="#241518" strokeWidth="3" />
                <rect x="14" y="28" width="20" height="6" fill="#fef08a" />
                <text x="24" y="72" textAnchor="middle" fill="#241518" fontSize="9" fontFamily="monospace" fontWeight="700" transform="rotate(-90 24 72)">
                  PYTHON
                </text>
                <rect x="41" y="12" width="30" height="96" rx="4" fill="#ea580c" stroke="#241518" strokeWidth="3" />
                <rect x="45" y="22" width="22" height="6" fill="#fed7aa" />
                <text x="56" y="70" textAnchor="middle" fill="#fff7ed" fontSize="9.5" fontFamily="monospace" fontWeight="700" transform="rotate(-90 56 70)">
                  JAVA
                </text>
                <rect x="74" y="20" width="32" height="88" rx="4" fill="#3b82f6" stroke="#241518" strokeWidth="3" />
                <rect x="78" y="30" width="24" height="6" fill="#bfdbfe" />
                <text x="90" y="72" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="700" transform="rotate(-90 90 72)">
                  GODOT
                </text>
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

            <button
              type="button"
              className="desk-hotspot"
              onClick={onToggleLofi}
              aria-label={lofiPlaying ? ui.hotspots.lofiOn : ui.hotspots.lofiOff}
              style={{ position: 'relative', width: '30%', zIndex: 4 }}
            >
              <span className="hotspot-label below">
                {lofiPlaying ? ui.hotspots.lofiOn : ui.hotspots.lofiOff}
              </span>
              {lofiPlaying && (
                <>
                  <span className="music-note" style={{ left: '15%', top: '-12px' }}>♪</span>
                  <span className="music-note" style={{ right: '14%', top: '-18px', animationDelay: '0.9s' }}>♫</span>
                </>
              )}
              <svg viewBox="4 0 108 82" width="100%" style={{ display: 'block' }}>
                <line x1="22" y1="22" x2="44" y2="4" stroke="#d8c3a5" strokeWidth="3" strokeLinecap="round" />
                <circle cx="44" cy="4" r="3.5" fill="#f5b95b" stroke="#241518" strokeWidth="1.5" />
                <rect x="6" y="20" width="104" height="60" rx="8" fill="#d97746" stroke="#241518" strokeWidth="3.5" />
                <rect x="13" y="27" width="90" height="46" rx="5" fill="#3a2838" />
                <circle cx="38" cy="50" r="16" fill="#241926" stroke="#e6b873" strokeWidth="2.5" />
                <circle cx="38" cy="50" r="8" fill={lofiPlaying ? '#f5b95b' : '#4f3a54'} />
                <rect x="62" y="34" width="34" height="16" rx="3" fill={lofiPlaying ? '#58d68d' : '#2a2233'} stroke="#1b131e" strokeWidth="2" />
                <text x="79" y="45" textAnchor="middle" fill={lofiPlaying ? '#16261d' : '#8b7999'} fontSize="8" fontFamily="monospace" fontWeight="700">
                  {lofiPlaying ? 'LO-FI' : 'OFF'}
                </text>
                <circle cx="70" cy="62" r="5" fill="#e6b873" stroke="#1b131e" strokeWidth="2" />
                <circle cx="88" cy="62" r="5" fill="#e6b873" stroke="#1b131e" strokeWidth="2" />
              </svg>
            </button>

            <div style={{ position: 'relative', width: '18%', pointerEvents: 'none', zIndex: 5 }}>
              <svg viewBox="10 4 56 64" width="100%" style={{ display: 'block', overflow: 'visible' }}>
                <polygon points="16,66 54,66 49,38 21,38" fill="#d97a54" stroke="#241518" strokeWidth="3" />
                <rect x="17" y="32" width="36" height="8" rx="3" fill="#eb916c" stroke="#241518" strokeWidth="2.5" />
                <circle cx="24" cy="26" r="10" fill="#4ade80" stroke="#241518" strokeWidth="2.5" />
                <circle cx="44" cy="24" r="11" fill="#22c55e" stroke="#241518" strokeWidth="2.5" />
                <circle cx="34" cy="17" r="10" fill="#86efac" stroke="#241518" strokeWidth="2.5" />
                <path d="M50 38 Q64 68 53 102" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
                <circle cx="57" cy="58" r="5.5" fill="#4ade80" stroke="#241518" strokeWidth="2" />
                <circle cx="54" cy="80" r="5" fill="#22c55e" stroke="#241518" strokeWidth="2" />
                <circle cx="55" cy="99" r="4.5" fill="#86efac" stroke="#241518" strokeWidth="2" />
              </svg>
            </div>
          </div>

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
            <div style={{ position: 'absolute', left: '14%', top: '12px', width: '12px', height: '22px', background: '#3d252b', border: '2.5px solid #1e1318', borderRadius: '0 0 4px 4px' }} />
            <div style={{ position: 'absolute', right: '14%', top: '12px', width: '12px', height: '22px', background: '#3d252b', border: '2.5px solid #1e1318', borderRadius: '0 0 4px 4px' }} />
          </div>
        </div>

        {/* 4. STEAMING COFFEE MUG */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onSipCoffee}
          aria-label={ui.hotspots.coffee}
          style={{
            left: '4.2%',
            bottom: isMobileMiniature ? '10%' : '18.5%',
            width: isMobileMiniature ? '74px' : 'clamp(62px, 6.8vw, 86px)',
            zIndex: 12,
          }}
        >
          <span className="hotspot-label">{ui.hotspots.coffee}</span>
          <svg viewBox="0 0 92 104" width="100%" style={{ display: 'block' }}>
            <path className="steam-puff" d="M32 34 Q27 24 34 14" fill="none" stroke="#fff4df" strokeWidth="3.5" strokeLinecap="round" />
            <path className="steam-puff delay-1" d="M46 32 Q52 20 45 10" fill="none" stroke="#fff4df" strokeWidth="3.5" strokeLinecap="round" />
            <path className="steam-puff delay-2" d="M58 35 Q62 25 56 16" fill="none" stroke="#fff4df" strokeWidth="3" strokeLinecap="round" />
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

        {/* 4B. LIVE REAL-TIME PIXEL DESK CLOCK */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onSyncClockWeather}
          aria-label={ui.hotspots.clock}
          style={{
            left: '12.5%',
            bottom: isMobileMiniature ? '21%' : '26.5%',
            width: isMobileMiniature ? '86px' : 'clamp(74px, 7.6vw, 98px)',
            zIndex: 11,
          }}
        >
          <span className="hotspot-label">{ui.hotspots.clock}</span>
          <div
            style={{
              background: '#2a1f36',
              border: '3px solid #1a1222',
              borderRadius: '9px',
              padding: '6px 7px',
              boxShadow: '0 6px 0 rgba(14,8,20,0.45)',
            }}
          >
            <div
              style={{
                background: '#131726',
                border: '2px solid #49385f',
                borderRadius: '5px',
                padding: '4px 5px',
                fontFamily: 'var(--font-pixel)',
                fontSize: '12px',
                color: '#58d68d',
                textShadow: '0 0 8px rgba(88, 214, 141, 0.55)',
                letterSpacing: '0.5px',
                textAlign: 'center',
              }}
            >
              {hh}
              <span style={{ opacity: colonVisible ? 1 : 0.2 }}>:</span>
              {mm}
            </div>
          </div>
        </button>

        {/* 5. INTERACTIVE DESK COMPANION MASCOT */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onSlimeClick}
          aria-label={ui.hotspots.mascot}
          style={{
            left: '16.5%',
            bottom: isMobileMiniature ? '8%' : '16.5%',
            width: isMobileMiniature ? '82px' : 'clamp(74px, 7.2vw, 92px)',
            zIndex: 13,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <span className="hotspot-label">{ui.hotspots.mascot}</span>
          <div className={slimeSquish ? 'slime-squish' : ''} style={{ position: 'relative', zIndex: 2 }}>
            {renderMascotGraphic(72)}
          </div>
          <div
            style={{
              width: '72px',
              height: '15px',
              marginTop: '-10px',
              borderRadius: '999px',
              background: '#3d6b47',
              border: '3px solid #22141c',
              boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
            }}
          />
        </button>

        {/* 5B. CV / RESUME CLIPBOARD */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('cv')}
          aria-label={ui.hotspots.clipboard}
          style={{
            left: '26%',
            bottom: isMobileMiniature ? '7%' : '16%',
            width: isMobileMiniature ? '72px' : 'clamp(64px, 6.4vw, 82px)',
            zIndex: 13,
          }}
        >
          <span className="hotspot-label">{ui.hotspots.clipboard}</span>
          <svg viewBox="0 0 82 98" width="100%" style={{ display: 'block' }}>
            <ellipse cx="41" cy="91" rx="33" ry="6" fill="rgba(12,6,18,0.42)" />
            <rect x="8" y="14" width="66" height="76" rx="7" fill="#9a603b" stroke="#1e131a" strokeWidth="3.2" />
            <rect x="27" y="7" width="28" height="12" rx="4" fill="#d4d8e2" stroke="#1e131a" strokeWidth="2.5" />
            <rect x="15" y="21" width="52" height="62" rx="3" fill="#fff7e8" stroke="#291b24" strokeWidth="2" />
            <text x="41" y="37" textAnchor="middle" fill="#1f1727" fontSize="11" fontFamily="monospace" fontWeight="800">
              CV
            </text>
            <line x1="22" y1="45" x2="60" y2="45" stroke="#c08457" strokeWidth="2.5" />
            <line x1="22" y1="53" x2="56" y2="53" stroke="#9ca3af" strokeWidth="2.5" />
            <line x1="22" y1="61" x2="58" y2="61" stroke="#9ca3af" strokeWidth="2.5" />
            <line x1="22" y1="69" x2="48" y2="69" stroke="#58d68d" strokeWidth="2.8" />
          </svg>
        </button>

        {/* 6. MAIN GAME DEV MONITOR + KEYBOARD */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('projects')}
          aria-label={ui.hotspots.monitor}
          style={{
            left: '50%',
            bottom: isMobileMiniature ? '6%' : '15.5%',
            transform: 'translateX(-50%)',
            width: isMobileMiniature ? '325px' : 'clamp(280px, 31vw, 405px)',
            zIndex: 14,
          }}
        >
          {hasQuest('inspect_projects') && <span className="quest-beacon" style={{ top: '-10px', right: '14px' }}>!</span>}
          <span className="hotspot-label">{ui.hotspots.monitor}</span>
          <svg viewBox="0 0 400 280" width="100%" style={{ display: 'block' }}>
            <defs>
              <clipPath id={`godotViewportClip-${isMobileMiniature ? 'm' : 'd'}`}>
                <rect x="123" y="51" width="152" height="94" rx="2" />
              </clipPath>
            </defs>

            <rect x="28" y="8" width="344" height="196" rx="18" fill="#58a6df" opacity={mood === 'sunset' ? '0.16' : '0.28'} />

            <ellipse cx="200" cy="226" rx="74" ry="12" fill="rgba(10,6,18,0.48)" />
            <rect x="174" y="196" width="52" height="28" fill="#3b304f" stroke="#1c1424" strokeWidth="3.5" />
            <rect x="142" y="218" width="116" height="13" rx="5" fill="#52436b" stroke="#1c1424" strokeWidth="3.5" />

            <rect x="34" y="14" width="332" height="188" rx="14" fill="#3a2f4d" stroke="#1a1222" strokeWidth="4.5" />
            <rect x="48" y="28" width="304" height="156" rx="6" fill="#181c2e" stroke="#251d33" strokeWidth="3" />

            <rect x="48" y="28" width="304" height="18" fill="#232942" />
            <circle cx="59" cy="37" r="3.5" fill="#f87171" />
            <circle cx="70" cy="37" r="3.5" fill="#fbbf24" />
            <circle cx="81" cy="37" r="3.5" fill="#4ade80" />
            <text x="198" y="40" textAnchor="middle" fill="#a8c5eb" fontSize="8.5" fontFamily="monospace" fontWeight="700">
              Godot 4 — WarisanRasa.tscn
            </text>
            <polygon points="334,33 343,37 334,41" fill="#58d68d" />

            <rect x="52" y="50" width="66" height="129" rx="3" fill="#1e2438" />
            <text x="58" y="63" fill="#7aa6d8" fontSize="7" fontFamily="monospace" fontWeight="700">Scene</text>
            <rect x="56" y="69" width="56" height="12" rx="2" fill="#2c3a5e" />
            <text x="60" y="78" fill="#e2eeff" fontSize="6.6" fontFamily="monospace">WarungMap</text>
            <text x="62" y="92" fill="#9cc6f0" fontSize="6.4" fontFamily="monospace">TileMap</text>
            <text x="62" y="105" fill="#86efac" fontSize="6.4" fontFamily="monospace">Raka</text>
            <text x="62" y="118" fill="#fde047" fontSize="6.4" fontFamily="monospace">CookingMgr</text>
            <text x="62" y="131" fill="#c4b5fd" fontSize="6.4" fontFamily="monospace">NPCVillage</text>
            <text x="58" y="168" fill="#64748b" fontSize="6.2" fontFamily="monospace">v1.1.0 OK</text>

            <rect x="122" y="50" width="154" height="96" rx="3" fill="#1b2638" stroke="#3b5a8a" strokeWidth="1.5" />
            <g clipPath={`url(#godotViewportClip-${isMobileMiniature ? 'm' : 'd'})`}>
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

            <rect x="122" y="150" width="154" height="29" rx="3" fill="#151929" />
            <text x="128" y="162" fill="#58d68d" fontSize="6.8" fontFamily="monospace">&gt; Click PC: 6 Projects</text>
            <text x="128" y="173" fill="#fbbf24" fontSize="6.8" fontFamily="monospace">&gt; + Playable Mini-Game!</text>

            <rect x="280" y="50" width="68" height="129" rx="3" fill="#1e2438" />
            <text x="286" y="63" fill="#f5b95b" fontSize="7" fontFamily="monospace" fontWeight="700">Inspector</text>
            <image href="assets/warisan-rasa/dish_rendang.png" x="296" y="69" width="36" height="36" style={{ imageRendering: 'pixelated' }} />
            <rect x="286" y="110" width="54" height="6" rx="2" fill="#334155" />
            <rect x="286" y="110" width="44" height="6" rx="2" fill="#58d68d" />
            <rect x="286" y="122" width="54" height="18" rx="3" fill="#2c3e5a" />
            <text x="313" y="134" textAnchor="middle" fill="#a5f3fc" fontSize="6.5" fontFamily="monospace" fontWeight="700">RUN ▶</text>

            <circle cx="342" cy="193" r="3" fill="#58d68d" className="led-blink" />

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

            <rect x="292" y="241" width="30" height="33" rx="13" fill="#efe3d1" stroke="#1a1222" strokeWidth="3" />
            <line x1="307" y1="242" x2="307" y2="256" stroke="#1a1222" strokeWidth="2" />
            <rect x="305" y="248" width="4" height="7" rx="2" fill="#f5b95b" />
          </svg>
        </button>

        {/* 7. ASEPRITE PEN TABLET */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('aseprite')}
          aria-label={ui.hotspots.tablet}
          style={{
            right: '17%',
            bottom: isMobileMiniature ? '8%' : '16.5%',
            width: isMobileMiniature ? '138px' : 'clamp(124px, 12.8vw, 166px)',
            zIndex: 13,
          }}
        >
          {hasQuest('try_aseprite') && <span className="quest-beacon">!</span>}
          <span className="hotspot-label">{ui.hotspots.tablet}</span>
          <svg viewBox="0 0 176 122" width="100%" style={{ display: 'block' }}>
            <ellipse cx="86" cy="108" rx="74" ry="10" fill="rgba(12,6,18,0.44)" />
            <rect x="10" y="18" width="146" height="88" rx="10" fill="#2c243b" stroke="#16101e" strokeWidth="3.5" />
            <rect x="18" y="32" width="8" height="12" rx="2" fill="#53446e" />
            <rect x="18" y="48" width="8" height="12" rx="2" fill="#53446e" />
            <rect x="18" y="64" width="8" height="12" rx="2" fill="#f5b95b" />
            <rect x="18" y="80" width="8" height="12" rx="2" fill="#53446e" />
            <rect x="32" y="26" width="114" height="72" rx="5" fill="#463b5c" stroke="#16101e" strokeWidth="2.5" />
            <rect x="52" y="34" width="56" height="56" fill="#d8d4e0" />
            <rect x="52" y="34" width="14" height="14" fill="#b7b1c4" />
            <rect x="80" y="34" width="14" height="14" fill="#b7b1c4" />
            <rect x="66" y="48" width="14" height="14" fill="#b7b1c4" />
            <rect x="94" y="48" width="14" height="14" fill="#b7b1c4" />
            <rect x="52" y="62" width="14" height="14" fill="#b7b1c4" />
            <rect x="80" y="62" width="14" height="14" fill="#b7b1c4" />
            <rect x="66" y="76" width="14" height="14" fill="#b7b1c4" />
            <rect x="94" y="76" width="14" height="14" fill="#b7b1c4" />
            <image href="assets/warisan-rasa/dish_rendang.png" x="54" y="36" width="52" height="52" style={{ imageRendering: 'pixelated' }} />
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

        {/* 8. RETRO COMMUNICATOR PHONE */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={() => onOpenApp('contact')}
          aria-label={ui.hotspots.phone}
          style={{
            right: '8.5%',
            bottom: isMobileMiniature ? '6%' : '15%',
            width: isMobileMiniature ? '70px' : 'clamp(62px, 6.4vw, 82px)',
            zIndex: 14,
          }}
        >
          {hasQuest('open_contact') && <span className="quest-beacon">!</span>}
          <span className="hotspot-label">{ui.hotspots.phone}</span>
          <svg viewBox="0 0 84 114" width="100%" style={{ display: 'block' }}>
            <ellipse cx="42" cy="105" rx="30" ry="7" fill="rgba(12,6,18,0.44)" />
            <rect x="16" y="88" width="52" height="16" rx="4" fill="#6d4128" stroke="#1a1222" strokeWidth="3" />
            <rect x="14" y="10" width="56" height="84" rx="10" fill="#e6b873" stroke="#1a1222" strokeWidth="3.5" />
            <rect x="21" y="20" width="42" height="50" rx="5" fill="#1e2742" stroke="#1a1222" strokeWidth="2.5" />
            <rect x="29" y="34" width="26" height="18" rx="2" fill="#fff5df" stroke="#1a1222" strokeWidth="1.8" />
            <polyline points="29,35 42,45 55,35" fill="none" stroke="#ea580c" strokeWidth="2.2" />
            <text x="42" y="64" textAnchor="middle" fill="#58d68d" fontSize="7" fontFamily="monospace" fontWeight="700">HI DEV!</text>
            <circle cx="57" cy="16" r="3" fill="#58d68d" className="led-blink" />
            <circle cx="42" cy="81" r="5" fill="#46334f" stroke="#1a1222" strokeWidth="2" />
          </svg>
        </button>

        {/* 9. COZY ARCHITECT DESK LAMP */}
        <button
          type="button"
          className="desk-hotspot"
          onClick={onToggleLamp}
          aria-label={lampOn ? ui.hotspots.lampOn : ui.hotspots.lampOff}
          style={{
            right: '1.8%',
            bottom: isMobileMiniature ? '19%' : '25.5%',
            width: isMobileMiniature ? '106px' : 'clamp(92px, 10.5vw, 134px)',
            zIndex: 11,
          }}
        >
          <span className="hotspot-label">{lampOn ? ui.hotspots.lampOn : ui.hotspots.lampOff}</span>
          <svg viewBox="0 0 140 190" width="100%" style={{ display: 'block' }}>
            {lampOn && <polygon points="32,72 82,84 106,184 0,184" fill="#ffcf75" opacity="0.22" />}
            <ellipse cx="98" cy="176" rx="32" ry="9" fill="rgba(12,6,18,0.45)" />
            <path d="M72 174 C72 158 124 158 124 174 Z" fill="#d97a4a" stroke="#1d131c" strokeWidth="3.5" />
            <line x1="98" y1="160" x2="114" y2="96" stroke="#d8c3a5" strokeWidth="7" strokeLinecap="round" />
            <line x1="98" y1="160" x2="114" y2="96" stroke="#1d131c" strokeWidth="2" />
            <line x1="114" y1="96" x2="64" y2="52" stroke="#d8c3a5" strokeWidth="7" strokeLinecap="round" />
            <circle cx="114" cy="96" r="7" fill="#e6b873" stroke="#1d131c" strokeWidth="3" />
            <path d="M72 44 L86 78 L26 70 L50 38 Z" fill="#e07a47" stroke="#1d131c" strokeWidth="3.5" strokeLinejoin="round" />
            <ellipse cx="55" cy="75" rx="14" ry="7" fill={lampOn ? '#fff2b2' : '#574659'} stroke="#1d131c" strokeWidth="2.5" />
          </svg>
        </button>
      </div>
    </>
  );
}

export default function CozyRoomScene({
  lang = 'id',
  mood,
  lampOn,
  lofiPlaying,
  deskTheme = 'violet',
  mascotType = 'slime',
  wallPoster = 'none',
  completedQuests,
  dialogue,
  onOpenApp,
  onCycleWeather,
  onSyncClockWeather,
  onToggleLamp,
  onToggleLofi,
  onSipCoffee,
  onPetSlime,
}) {
  const [slimeSquish, setSlimeSquish] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const mobileBoxRef = useRef(null);
  const [mobileScale, setMobileScale] = useState(0.36);

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const el = mobileBoxRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setMobileScale(w / 1060);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { hh, mm, colonVisible } = formatClockParts(now);
  const ui = UI_TEXT[lang] || UI_TEXT.id;

  const handleSlimeClick = (e) => {
    setSlimeSquish(false);
    window.requestAnimationFrame(() => setSlimeSquish(true));
    onPetSlime(e);
  };

  const mobileStations = [
    { id: 'profile', label: ui.hotbar.profile, questId: 'inspect_profile', icon: User, color: '#f5b95b' },
    { id: 'projects', label: ui.hotbar.projects, questId: 'inspect_projects', icon: FolderCode, color: '#58a6df' },
    { id: 'skills', label: ui.hotbar.skills, questId: 'inspect_skills', icon: BookOpen, color: '#58d68d' },
    { id: 'aseprite', label: ui.hotbar.aseprite, questId: 'try_aseprite', icon: Palette, color: '#a78bfa' },
    { id: 'contact', label: ui.hotbar.contact, questId: 'open_contact', icon: Mail, color: '#f472b6' },
    { id: 'cv', label: ui.hotbar.cv, questId: null, icon: FileText, color: '#fde047' },
  ];

  const sharedStageProps = {
    lang,
    mood,
    lampOn,
    lofiPlaying,
    deskTheme,
    mascotType,
    wallPoster,
    completedQuests,
    slimeSquish,
    hh,
    mm,
    colonVisible,
    onOpenApp,
    onCycleWeather,
    onSyncClockWeather,
    onToggleLamp,
    onToggleLofi,
    onSipCoffee,
    onSlimeClick: handleSlimeClick,
  };

  return (
    <>
      {/* ====================================================================
          DESKTOP FULL COZY ROOM DIORAMA (> 900px)
         ==================================================================== */}
      <div className="room-container desktop-room-wrapper">
        <RoomStageContent {...sharedStageProps} isMobileMiniature={false} />
      </div>

      {/* ====================================================================
          MOBILE VIEW (<= 900px): FULL SCALED COZY ROOM + QUICK TAP CONTROLS
         ==================================================================== */}
      <main className="mobile-room-view">
        {/* Full Cozy Room Mirroring PC Version */}
        <section
          ref={mobileBoxRef}
          style={{
            position: 'relative',
            width: '100%',
            height: `${Math.round(580 * mobileScale)}px`,
            borderRadius: '14px',
            overflow: 'hidden',
            border: '2.5px solid #e6b873',
            boxShadow: '0 10px 26px rgba(0,0,0,0.48)',
          }}
        >
          <div
            className="room-container"
            style={{
              width: '1060px',
              height: '580px',
              transform: `scale(${mobileScale})`,
              transformOrigin: 'top left',
            }}
          >
            <RoomStageContent {...sharedStageProps} isMobileMiniature />
          </div>
        </section>

        {/* Compact Dialogue Companion */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 12px',
            borderRadius: '12px',
            background: '#271d35',
            border: '2px solid #d7a663',
          }}
        >
          <PixelSpriteCanvas spriteKey={dialogue.speakerSprite || 'godotBot'} size={34} fps={2.5} />
          <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.45, color: '#f6ebd8' }}>{dialogue.text}</p>
        </div>

        {/* Thumb-Friendly 2-Column Interactive Station Grid */}
        <section>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#f5b95b', marginBottom: '8px' }}>
            {ui.mobile.quickExplore}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '9px' }}>
            {mobileStations.map((st) => {
              const Icon = st.icon;
              const done = st.questId && completedQuests.includes(st.questId);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onOpenApp(st.id)}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px',
                    borderRadius: '12px',
                    background: '#291f38',
                    border: `2px solid ${done ? '#58d68d' : '#4f3d68'}`,
                    color: '#fff5df',
                    textAlign: 'left',
                    fontWeight: 700,
                    fontSize: '13px',
                  }}
                >
                  <Icon size={18} color={st.color} />
                  <span>{st.label}</span>
                  {done && <span className="hotbar-done" style={{ top: '7px', right: '7px' }} />}
                </button>
              );
            })}
          </div>
        </section>

        {/* Cozy Actions Row */}
        <section>
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#58d68d', marginBottom: '8px' }}>
            {ui.mobile.cozyActions}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '7px' }}>
            <button type="button" className="pixel-btn secondary" style={{ flexDirection: 'column', padding: '9px 6px', fontSize: '11px' }} onClick={onSipCoffee}>
              <Coffee size={16} color="#fde047" />
              {ui.mobile.sipCoffee}
            </button>
            <button type="button" className="pixel-btn secondary" style={{ flexDirection: 'column', padding: '9px 6px', fontSize: '11px' }} onClick={handleSlimeClick}>
              <Heart size={16} color="#f472b6" />
              {ui.mobile.petMascot}
            </button>
            <button type="button" className={`pixel-btn ${lofiPlaying ? '' : 'secondary'}`} style={{ flexDirection: 'column', padding: '9px 6px', fontSize: '11px' }} onClick={onToggleLofi}>
              <Music size={16} />
              {ui.mobile.toggleLofi}
            </button>
            <button type="button" className="pixel-btn secondary" style={{ flexDirection: 'column', padding: '9px 6px', fontSize: '11px' }} onClick={() => onOpenApp('shop')}>
              <Sparkles size={16} color="#a78bfa" />
              {ui.decorBtn}
            </button>
          </div>
          <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
            <button type="button" className="pixel-btn secondary" style={{ flex: 1, fontSize: '11.5px' }} onClick={onToggleLamp}>
              <Lamp size={14} color="#f5b95b" /> {ui.mobile.toggleLamp}: {lampOn ? 'ON' : 'OFF'}
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
