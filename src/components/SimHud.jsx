import {
  BookOpen,
  CheckCircle2,
  CloudRain,
  Compass,
  FolderCode,
  Heart,
  Mail,
  Moon,
  Palette,
  Sun,
  Trophy,
  User,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import PixelSpriteCanvas from './PixelSpriteCanvas';
import { INITIAL_QUESTS, PROFILE } from '../data/portfolioData';

const HOTBAR_ITEMS = [
  { id: 'profile', keyNum: '1', label: 'Profil', questId: 'inspect_profile', icon: User, color: '#f5b95b' },
  { id: 'projects', keyNum: '2', label: 'Proyek', questId: 'inspect_projects', icon: FolderCode, color: '#58a6df' },
  { id: 'skills', keyNum: '3', label: 'Skills', questId: 'inspect_skills', icon: BookOpen, color: '#58d68d' },
  { id: 'aseprite', keyNum: '4', label: 'Aseprite', questId: 'try_aseprite', icon: Palette, color: '#a78bfa' },
  { id: 'contact', keyNum: '5', label: 'Kontak', questId: 'open_contact', icon: Mail, color: '#f472b6' },
];

export default function SimHud({
  energy,
  moodStat,
  xp,
  level,
  weather,
  muted,
  lofiPlaying,
  completedQuests,
  questOpen,
  activeApp,
  dialogue,
  toast,
  onToggleQuestLog,
  onCycleWeather,
  onToggleMute,
  onOpenApp,
  onCycleQuote,
}) {
  const maxXp = 125;
  const xpPercent = Math.min(100, Math.round((xp / maxXp) * 100));
  const questsDoneCount = completedQuests.length;
  const totalQuests = INITIAL_QUESTS.length;

  const WeatherIcon = weather === 'sunset' ? Sun : weather === 'night' ? Moon : CloudRain;
  const weatherLabel = weather === 'sunset' ? 'Sore' : weather === 'night' ? 'Malam' : 'Hujan';

  return (
    <>
      {/* TOP RPG SIMULATION HUD BAR */}
      <header className="hud-top">
        {/* Player Badge + XP + Live Sim Bars */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => onOpenApp('profile')}
            className="hud-card"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '6px 12px 6px 8px',
              color: 'inherit',
              textAlign: 'left',
            }}
            title="Klik untuk membuka Profil & Character Sheet"
          >
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '9px',
                background: '#382a4c',
                border: '2px solid #e6b873',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <PixelSpriteCanvas spriteKey="godotBot" size={32} fps={2} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#fff5df' }}>
                  {PROFILE.name}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-pixel)',
                    fontSize: '9px',
                    padding: '2px 6px',
                    borderRadius: '5px',
                    background: '#f5b95b',
                    color: '#1e1424',
                    fontWeight: 700,
                  }}
                >
                  LV.{level}
                </span>
              </div>
              <div style={{ fontSize: '11px', color: '#cbb9dc', marginTop: '1px' }}>
                TI Sem 3 • Indie Game Dev
              </div>
              {/* Compact XP Progress */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                <div
                  style={{
                    width: '92px',
                    height: '6px',
                    borderRadius: '99px',
                    background: '#171020',
                    overflow: 'hidden',
                    border: '1px solid #4c3b61',
                  }}
                >
                  <div
                    style={{
                      width: `${xpPercent}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, #58a6df, #a78bfa)',
                      transition: 'width 0.35s ease',
                    }}
                  />
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', color: '#a8c6ed' }}>
                  {xp}/{maxXp} XP
                </span>
              </div>
            </div>
          </button>

          {/* Energy & Mood Sim Stats */}
          <div
            className="hud-card hud-stats-group"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '8px 13px',
            }}
          >
            <div style={{ minWidth: '102px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  marginBottom: '4px',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#fde047' }}>
                  <Zap size={12} /> Energi
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#e9dff2' }}>
                  {energy}%
                </span>
              </div>
              <div style={{ height: '7px', borderRadius: '99px', background: '#171020', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${energy}%`,
                    height: '100%',
                    background: energy > 35 ? 'linear-gradient(90deg, #f59e0b, #fde047)' : '#f87171',
                    transition: 'width 0.35s ease',
                  }}
                />
              </div>
            </div>

            <div style={{ minWidth: '102px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  marginBottom: '4px',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#f472b6' }}>
                  <Heart size={12} /> Mood
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#e9dff2' }}>
                  {moodStat}%
                </span>
              </div>
              <div style={{ height: '7px', borderRadius: '99px', background: '#171020', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${moodStat}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #ec4899, #f472b6)',
                    transition: 'width 0.35s ease',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Controls: Weather, Audio, Quests */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button type="button" className="hud-pill-btn" onClick={onCycleWeather} title="Ganti cuaca & waktu">
            <WeatherIcon size={14} color="#f5b95b" />
            <span>{weatherLabel}</span>
          </button>

          <button
            type="button"
            className={`hud-pill-btn ${!muted && lofiPlaying ? 'active' : ''}`}
            onClick={onToggleMute}
            title={muted ? 'Aktifkan suara' : 'Bisukan suara'}
          >
            {muted ? <VolumeX size={14} color="#f87171" /> : <Volume2 size={14} color="#58d68d" />}
            <span>{muted ? 'Mute' : lofiPlaying ? 'Lo-Fi ♪' : 'SFX On'}</span>
          </button>

          <button
            type="button"
            className={`hud-pill-btn ${questOpen ? 'active' : ''}`}
            onClick={onToggleQuestLog}
            title="Lihat daftar Misi Eksplorasi Portofolio"
          >
            <Compass size={14} color="#f5b95b" />
            <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px' }}>
              MISI {questsDoneCount}/{totalQuests}
            </span>
          </button>
        </div>
      </header>

      {/* ACHIEVEMENT / QUEST UNLOCKED TOAST */}
      {toast && (
        <div className="achievement-toast" role="status">
          <Trophy size={18} color="#fde047" />
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#fde047' }}>
              {toast.title}
            </div>
            <div style={{ fontSize: '12px', color: '#fff5df' }}>{toast.subtitle}</div>
          </div>
        </div>
      )}

      {/* COLLAPSIBLE QUEST LOG POPOVER */}
      {questOpen && (
        <aside className="quest-popover">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px',
              paddingBottom: '8px',
              borderBottom: '1px solid #4a375e',
            }}
          >
            <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#f5b95b' }}>
              ★ MISI EKSPLORASI MEJA
            </span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#58d68d' }}>
              {Math.round((questsDoneCount / totalQuests) * 100)}%
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {INITIAL_QUESTS.map((quest) => {
              const done = completedQuests.includes(quest.id);
              return (
                <button
                  key={quest.id}
                  type="button"
                  onClick={() => {
                    if (quest.targetApp) {
                      onOpenApp(quest.targetApp);
                    }
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '9px',
                    padding: '8px 9px',
                    borderRadius: '9px',
                    textAlign: 'left',
                    background: done ? 'rgba(88, 214, 141, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                    border: `1px solid ${done ? 'rgba(88, 214, 141, 0.45)' : 'rgba(255, 255, 255, 0.1)'}`,
                    color: 'inherit',
                  }}
                >
                  <CheckCircle2
                    size={16}
                    color={done ? '#58d68d' : '#6f5c82'}
                    style={{ marginTop: '2px', flexShrink: 0 }}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 600,
                        textDecoration: done ? 'line-through' : 'none',
                        color: done ? '#a5dfb8' : '#fff5df',
                      }}
                    >
                      {quest.title}
                    </div>
                    <div style={{ fontSize: '11px', color: '#bba8cc' }}>{quest.desc}</div>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: done ? '#58d68d' : '#f5b95b',
                      fontWeight: 700,
                    }}
                  >
                    +{quest.xp}XP
                  </span>
                </button>
              );
            })}
          </div>

          {questsDoneCount === totalQuests && (
            <div
              style={{
                marginTop: '10px',
                padding: '9px 10px',
                borderRadius: '9px',
                background: 'linear-gradient(135deg, rgba(245,185,91,0.22), rgba(167,139,250,0.22))',
                border: '1px solid #f5b95b',
                fontSize: '12px',
                color: '#fff4d6',
                textAlign: 'center',
              }}
            >
              🎉 <strong>STUDIO MASTER!</strong> Kamu sudah menjelajahi seluruh meja dev!
            </div>
          )}
        </aside>
      )}

      {/* BOTTOM DIALOGUE COMPANION + QUICK-NAV INVENTORY HOTBAR */}
      <footer className="hud-bottom">
        {/* Stardew / Coffee Talk Style Dialogue Box */}
        <button
          type="button"
          className="dialogue-box"
          onClick={onCycleQuote}
          title="Klik untuk tips & dialog lainnya"
          style={{ textAlign: 'left', color: 'inherit' }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              background: '#38294a',
              border: '2px solid #e6b873',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <PixelSpriteCanvas spriteKey={dialogue.speakerSprite || 'godotBot'} size={36} fps={2.5} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                marginBottom: '2px',
              }}
            >
              <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#f5b95b' }}>
                {dialogue.speaker}
              </span>
              <span style={{ fontSize: '10px', color: '#9c89b0' }}>Klik untuk tips ▸</span>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '12.5px',
                lineHeight: 1.4,
                color: '#f8eedc',
              }}
            >
              {dialogue.text}
            </p>
          </div>
        </button>

        {/* Inventory Hotbar Dock (1-5 Quick Access) */}
        <nav className="hotbar-dock" aria-label="Navigasi cepat portofolio">
          {HOTBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isDone = completedQuests.includes(item.questId);
            const isActive = activeApp === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`hotbar-slot ${isActive ? 'active' : ''}`}
                onClick={() => onOpenApp(item.id)}
              >
                <span className="hotbar-key">{item.keyNum}</span>
                {isDone && <span className="hotbar-done" title="Sudah dijelajahi" />}
                <Icon size={17} color={item.color} />
                <span style={{ fontSize: '10.5px', fontWeight: 600 }}>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </footer>
    </>
  );
}
