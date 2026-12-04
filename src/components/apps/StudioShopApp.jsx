import { Check, Lock, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { pickLang } from '../../data/i18n';
import {
  ACHIEVEMENT_BADGES,
  DESK_MAT_THEMES,
  MASCOT_OPTIONS,
  WALL_POSTER_OPTIONS,
} from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

export default function StudioShopApp({
  lang = 'id',
  xp,
  unlockedBadges,
  deskTheme,
  mascotType,
  wallPoster,
  onSelectDeskTheme,
  onSelectMascot,
  onSelectWallPoster,
  onResetProgress,
}) {
  const isId = lang === 'id';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Top EXP Summary Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          padding: '12px 15px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, rgba(245, 185, 91, 0.16), rgba(167, 139, 250, 0.16))',
          border: '1.5px solid #f5b95b',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sparkles size={18} color="#fde047" />
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#fde047' }}>
              {isId ? `TOTAL EXP KAMU: ${xp} XP` : `YOUR EXPLORATION EXP: ${xp} XP`}
            </div>
            <div style={{ fontSize: '12.5px', color: '#f4ead9', marginTop: '2px' }}>
              {isId
                ? 'Progres otomatis tersimpan di browser. Selesaikan misi & mainkan mini-game untuk membuka semua dekorasi meja!'
                : 'Progress auto-saves locally. Complete desk quests & play the mini-game to unlock every studio reward!'}
            </div>
          </div>
        </div>
        <button
          type="button"
          className="pixel-btn secondary"
          style={{ padding: '6px 10px', fontSize: '11.5px' }}
          onClick={onResetProgress}
        >
          <RotateCcw size={13} /> {isId ? 'Reset Progres' : 'Reset Save'}
        </button>
      </div>

      {/* Section 1: Desk Mat Theme */}
      <section>
        <h3 style={{ margin: '0 0 9px 0', fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#58d68d' }}>
          1. {isId ? 'TEMA DESK MAT MEJA' : 'DESK MAT THEME'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
          {DESK_MAT_THEMES.map((item) => {
            const unlocked = xp >= item.requiredXp;
            const equipped = deskTheme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  soundEngine.equipDecor();
                  onSelectDeskTheme(item.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '11px 12px',
                  borderRadius: '11px',
                  background: equipped ? 'rgba(88, 214, 141, 0.16)' : '#261d34',
                  border: `2px solid ${equipped ? '#58d68d' : unlocked ? '#524069' : '#352845'}`,
                  color: 'inherit',
                  opacity: unlocked ? 1 : 0.62,
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '7px',
                      background: item.swatch,
                      border: `2px solid ${item.accent}`,
                      display: 'block',
                      flexShrink: 0,
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '13px', color: '#fff5df' }}>
                      {pickLang(item.name, lang)}
                    </div>
                    <div style={{ fontSize: '11px', color: unlocked ? '#9fd9b8' : '#b49fc4' }}>
                      {unlocked ? (equipped ? (isId ? 'Dipakai' : 'Equipped') : (isId ? 'Terbuka' : 'Unlocked')) : `${item.requiredXp} XP`}
                    </div>
                  </div>
                </div>
                {equipped ? (
                  <Check size={16} color="#58d68d" />
                ) : !unlocked ? (
                  <Lock size={15} color="#8f7ba3" />
                ) : null}
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Desk Companion Mascot */}
      <section>
        <h3 style={{ margin: '0 0 9px 0', fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#f472b6' }}>
          2. {isId ? 'MASKOT PENDAMPING MEJA' : 'DESK COMPANION MASCOT'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '10px' }}>
          {MASCOT_OPTIONS.map((item) => {
            const unlocked = xp >= item.requiredXp;
            const equipped = mascotType === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  soundEngine.equipDecor();
                  onSelectMascot(item.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '11px 12px',
                  borderRadius: '11px',
                  background: equipped ? 'rgba(244, 114, 182, 0.16)' : '#261d34',
                  border: `2px solid ${equipped ? '#f472b6' : unlocked ? '#524069' : '#352845'}`,
                  color: 'inherit',
                  opacity: unlocked ? 1 : 0.62,
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  textAlign: 'left',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#fff5df' }}>
                    {pickLang(item.name, lang)}
                  </div>
                  <div style={{ fontSize: '11px', color: '#c4b3d4', marginTop: '2px' }}>
                    {pickLang(item.desc, lang)}
                  </div>
                  <div style={{ fontSize: '10.5px', color: unlocked ? '#f9a8d4' : '#9f8cb3', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    {unlocked ? (equipped ? (isId ? '✓ Aktif di Meja' : '✓ Active on Desk') : (isId ? 'Klik Pakai' : 'Click to Equip')) : `Unlock: ${item.requiredXp} XP`}
                  </div>
                </div>
                {equipped ? <Check size={16} color="#f472b6" /> : !unlocked ? <Lock size={15} color="#8f7ba3" /> : null}
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Wall Framed Game Poster */}
      <section>
        <h3 style={{ margin: '0 0 9px 0', fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#58a6df' }}>
          3. {isId ? 'POSTER DINDING MINI (GAME FARID)' : 'FRAMED WALL POSTER'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px' }}>
          {WALL_POSTER_OPTIONS.map((item) => {
            const unlocked = xp >= item.requiredXp;
            const equipped = wallPoster === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  soundEngine.equipDecor();
                  onSelectWallPoster(item.id);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '7px',
                  padding: '10px',
                  borderRadius: '11px',
                  background: equipped ? 'rgba(88, 166, 223, 0.18)' : '#261d34',
                  border: `2px solid ${equipped ? '#58a6df' : unlocked ? '#524069' : '#352845'}`,
                  color: 'inherit',
                  opacity: unlocked ? 1 : 0.62,
                  cursor: unlocked ? 'pointer' : 'not-allowed',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    height: '62px',
                    width: '100%',
                    borderRadius: '7px',
                    background: '#171122',
                    border: '1px solid #48375e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={pickLang(item.name, lang)}
                      className="pixel-canvas"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span style={{ fontSize: '11px', color: '#8f7ba3' }}>{isId ? 'Tanpa Poster' : 'No Poster'}</span>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '12px', color: '#fff5df' }}>
                      {pickLang(item.name, lang)}
                    </div>
                    <div style={{ fontSize: '10.5px', color: unlocked ? '#9cd0ff' : '#9f8cb3', fontFamily: 'var(--font-mono)' }}>
                      {unlocked ? (equipped ? (isId ? 'Terpasang' : 'Mounted') : (isId ? 'Terbuka' : 'Unlocked')) : `${item.requiredXp} XP`}
                    </div>
                  </div>
                  {equipped ? <Check size={15} color="#58a6df" /> : !unlocked ? <Lock size={14} color="#8f7ba3" /> : null}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 4: Achievement Badges Collection */}
      <section>
        <h3
          style={{
            margin: '0 0 9px 0',
            fontFamily: 'var(--font-pixel)',
            fontSize: '11px',
            color: '#f5b95b',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Trophy size={14} />{' '}
          {isId
            ? `KOLEKSI BADGE (${unlockedBadges.length}/${ACHIEVEMENT_BADGES.length})`
            : `ACHIEVEMENT BADGES (${unlockedBadges.length}/${ACHIEVEMENT_BADGES.length})`}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '9px' }}>
          {ACHIEVEMENT_BADGES.map((badge) => {
            const hasBadge = unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 11px',
                  borderRadius: '10px',
                  background: hasBadge ? 'rgba(245, 185, 91, 0.14)' : '#1c1528',
                  border: `1.5px solid ${hasBadge ? '#f5b95b' : '#3a2c4d'}`,
                  opacity: hasBadge ? 1 : 0.58,
                }}
              >
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '9px',
                    background: '#2a2038',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    filter: hasBadge ? 'none' : 'grayscale(1)',
                    flexShrink: 0,
                  }}
                >
                  {badge.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '12.5px', color: hasBadge ? '#ffe8b8' : '#b2a0c4' }}>
                    {pickLang(badge.title, lang)}
                  </div>
                  <div style={{ fontSize: '11px', color: '#bdaad1' }}>{pickLang(badge.desc, lang)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
