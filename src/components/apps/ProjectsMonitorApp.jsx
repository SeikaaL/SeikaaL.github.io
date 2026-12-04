import { useEffect, useRef, useState } from 'react';
import { Code2, ExternalLink, Gamepad2, Layers, Play, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import PixelSpriteCanvas from '../PixelSpriteCanvas';
import { pickLang } from '../../data/i18n';
import { PROJECTS } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const CATEGORIES = ['All', 'Godot', 'Python', 'Java', 'Roblox / 3D', 'Web'];

// ============================================================================
// BUILT-IN PLAYABLE CANVAS MINI-GAME ("PIKO'S PIXEL DASH")
// ============================================================================
function PixelDashMiniGame({ lang = 'id', onRewardXp }) {
  const isId = lang === 'id';
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('idle');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(window.localStorage.getItem('cozy_desk_best_score') || 0);
    } catch {
      return 0;
    }
  });
  const rewardedRef = useRef(false);
  const keysRef = useRef({ up: false, down: false, left: false, right: false });

  useEffect(() => {
    const mapKey = (key, pressed) => {
      const k = key.toLowerCase();
      if (k === 'arrowup' || k === 'w') keysRef.current.up = pressed;
      if (k === 'arrowdown' || k === 's') keysRef.current.down = pressed;
      if (k === 'arrowleft' || k === 'a') keysRef.current.left = pressed;
      if (k === 'arrowright' || k === 'd') keysRef.current.right = pressed;
    };
    const handleDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      mapKey(e.key, true);
    };
    const handleUp = (e) => mapKey(e.key, false);

    window.addEventListener('keydown', handleDown);
    window.addEventListener('keyup', handleUp);
    return () => {
      window.removeEventListener('keydown', handleDown);
      window.removeEventListener('keyup', handleUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const W = 560;
    const H = 300;
    canvas.width = W;
    canvas.height = H;

    if (gameState !== 'playing') {
      ctx.fillStyle = '#1b2842';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#25395c';
      for (let gx = 0; gx < W; gx += 28) ctx.fillRect(gx, 0, 1, H);
      for (let gy = 0; gy < H; gy += 28) ctx.fillRect(0, gy, W, 1);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(W / 2 - 14, H / 2 - 12, 28, 22);
      ctx.fillStyle = '#1c1624';
      ctx.fillRect(W / 2 - 8, H / 2 - 5, 4, 5);
      ctx.fillRect(W / 2 + 4, H / 2 - 5, 4, 5);
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(W / 2 - 12, H / 2 + 1, 4, 3);
      ctx.fillRect(W / 2 + 8, H / 2 + 1, 4, 3);
      return undefined;
    }

    let rafId = 0;
    let currentScore = 0;
    let frame = 0;

    const player = { x: W / 2, y: H / 2, r: 12, speed: 3.3 };
    const coin = { x: 110, y: 90, r: 9, isStar: false };
    const bugs = [
      { x: 70, y: 60, vx: 2.1, vy: 1.7, r: 10 },
      { x: W - 70, y: H - 60, vx: -1.9, vy: -2.0, r: 10 },
    ];
    const particles = [];

    const respawnCoin = () => {
      coin.x = 34 + Math.random() * (W - 68);
      coin.y = 34 + Math.random() * (H - 68);
      coin.isStar = Math.random() < 0.28;
    };

    const spawnBurst = (x, y, color) => {
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI * 2 * i) / 8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * (1.8 + Math.random() * 1.6),
          vy: Math.sin(angle) * (1.8 + Math.random() * 1.6),
          life: 18,
          color,
        });
      }
    };

    const loop = () => {
      frame += 1;
      const k = keysRef.current;
      let dx = 0;
      let dy = 0;
      if (k.left) dx -= 1;
      if (k.right) dx += 1;
      if (k.up) dy -= 1;
      if (k.down) dy += 1;
      if (dx !== 0 && dy !== 0) {
        dx *= 0.707;
        dy *= 0.707;
      }

      player.x = Math.max(player.r + 6, Math.min(W - player.r - 6, player.x + dx * player.speed));
      player.y = Math.max(player.r + 6, Math.min(H - player.r - 6, player.y + dy * player.speed));

      const distCoin = Math.hypot(player.x - coin.x, player.y - coin.y);
      if (distCoin < player.r + coin.r + 2) {
        const pts = coin.isStar ? 30 : 10;
        currentScore += pts;
        setScore(currentScore);
        soundEngine.coin();
        spawnBurst(coin.x, coin.y, coin.isStar ? '#60a5fa' : '#fde047');
        respawnCoin();

        if (currentScore >= 40 && bugs.length < 3) {
          bugs.push({ x: 30, y: H - 30, vx: 2.3, vy: -1.8, r: 10 });
        }
        if (currentScore >= 100 && bugs.length < 4) {
          bugs.push({ x: W - 30, y: 30, vx: -2.4, vy: 2.1, r: 10 });
        }
        if (currentScore >= 50 && !rewardedRef.current) {
          rewardedRef.current = true;
          onRewardXp();
        }
      }

      for (let i = 0; i < bugs.length; i += 1) {
        const b = bugs[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < b.r + 4 || b.x > W - b.r - 4) b.vx *= -1;
        if (b.y < b.r + 4 || b.y > H - b.r - 4) b.vy *= -1;

        if (Math.hypot(player.x - b.x, player.y - b.y) < player.r + b.r - 3) {
          soundEngine.hit();
          setBestScore((prev) => {
            const next = Math.max(prev, currentScore);
            try {
              window.localStorage.setItem('cozy_desk_best_score', String(next));
            } catch {
              // ignore
            }
            return next;
          });
          setGameState('gameover');
          return;
        }
      }

      ctx.fillStyle = '#18243b';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#223354';
      for (let gx = 0; gx < W; gx += 28) ctx.fillRect(gx, 0, 1, H);
      for (let gy = 0; gy < H; gy += 28) ctx.fillRect(0, gy, W, 1);

      const bob = Math.sin(frame * 0.14) * 2.5;
      if (coin.isStar) {
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(coin.x - 8, coin.y - 8 + bob, 16, 16);
        ctx.fillStyle = '#e0f2fe';
        ctx.fillRect(coin.x - 4, coin.y - 4 + bob, 8, 8);
      } else {
        ctx.fillStyle = '#fde047';
        ctx.fillRect(coin.x - 7, coin.y - 7 + bob, 14, 14);
        ctx.fillStyle = '#ca8a04';
        ctx.fillRect(coin.x - 3, coin.y - 4 + bob, 6, 8);
      }

      bugs.forEach((b) => {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(b.x - 10, b.y - 8, 20, 16);
        ctx.fillStyle = '#7f1d1d';
        ctx.fillRect(b.x - 12, b.y - 4, 4, 4);
        ctx.fillRect(b.x + 8, b.y - 4, 4, 4);
        ctx.fillStyle = '#fff5df';
        ctx.fillRect(b.x - 5, b.y - 3, 3, 3);
        ctx.fillRect(b.x + 2, b.y - 3, 3, 3);
      });

      const squish = Math.sin(frame * 0.2) * 1.5;
      ctx.fillStyle = '#15803d';
      ctx.fillRect(player.x - 13, player.y + 4, 26, 7);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(player.x - 13 - squish, player.y - 10 + squish, 26 + squish * 2, 18 - squish);
      ctx.fillStyle = '#1c1624';
      ctx.fillRect(player.x - 6, player.y - 4, 3, 4);
      ctx.fillRect(player.x + 3, player.y - 4, 3, 4);
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(player.x - 10, player.y + 1, 3, 2);
      ctx.fillRect(player.x + 7, player.y + 1, 3, 2);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (p.life <= 0) particles.splice(i, 1);
        else {
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [gameState, onRewardXp]);

  const startGame = () => {
    soundEngine.openApp();
    setScore(0);
    setGameState('playing');
  };

  const setDir = (dir, active) => {
    keysRef.current[dir] = active;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          padding: '10px 14px',
          borderRadius: '10px',
          background: '#171122',
          border: '1.5px solid #45355c',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Gamepad2 size={16} color="#58d68d" />
          <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '11px', color: '#fff5df' }}>
            PIKO&apos;S PIXEL DASH (DEMO)
          </span>
        </div>
        <div style={{ display: 'flex', gap: '14px', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          <span style={{ color: '#fde047' }}>SCORE: {score}</span>
          <span style={{ color: '#9cd0ff', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Trophy size={13} /> BEST: {Math.max(bestScore, score)}
          </span>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '580px',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '3px solid #58a6df',
          boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
        }}
      >
        <canvas
          ref={canvasRef}
          className="pixel-canvas"
          style={{ width: '100%', height: 'auto', display: 'block', aspectRatio: '560 / 300' }}
        />

        {gameState !== 'playing' && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(17, 13, 28, 0.72)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '16px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '15px', color: '#fde047' }}>
              {gameState === 'gameover'
                ? isId
                  ? `GAME OVER! SKOR: ${score}`
                  : `GAME OVER! SCORE: ${score}`
                : isId
                ? 'MAIN DEMO MINI-GAME!'
                : 'PLAY MINI-GAME DEMO!'}
            </div>
            <p style={{ margin: 0, fontSize: '12.5px', color: '#e6dcf0', maxWidth: '390px' }}>
              {isId
                ? 'Gerakkan Piko pakai WASD / Panah (atau tombol arah di bawah). Kumpulkan Koin Emas (+10) & Bintang Godot (+30), hindari Bug Merah! Capai skor 50 untuk bonus XP & Badge!'
                : 'Move Piko using WASD / Arrow Keys (or touch buttons below). Collect Gold Coins (+10) & Godot Stars (+30), dodge Red Bugs! Score 50+ to unlock bonus XP & Arcade Badge!'}
            </p>
            <button type="button" className="pixel-btn" onClick={startGame}>
              {gameState === 'gameover' ? <RotateCcw size={15} /> : <Play size={15} />}
              {gameState === 'gameover' ? (isId ? 'Main Lagi' : 'Play Again') : isId ? 'Mulai Main' : 'Start Game'}
            </button>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <span style={{ fontSize: '11.5px', color: '#b4a2c7', marginRight: '6px' }}>
          {isId ? 'Kontrol Cepat:' : 'Touch Controls:'}
        </span>
        {[
          { dir: 'left', label: '◀ A' },
          { dir: 'up', label: '▲ W' },
          { dir: 'down', label: '▼ S' },
          { dir: 'right', label: '▶ D' },
        ].map((btn) => (
          <button
            key={btn.dir}
            type="button"
            className="pixel-btn secondary"
            style={{ padding: '6px 12px', fontSize: '11.5px' }}
            onMouseDown={() => setDir(btn.dir, true)}
            onMouseUp={() => setDir(btn.dir, false)}
            onMouseLeave={() => setDir(btn.dir, false)}
            onTouchStart={(e) => {
              e.preventDefault();
              setDir(btn.dir, true);
            }}
            onTouchEnd={() => setDir(btn.dir, false)}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN MONITOR APP: GODOT / PROJECT WORKSTATION
// ============================================================================
export default function ProjectsMonitorApp({ lang = 'id', onOpenApp, onRewardMiniGameXp }) {
  const isId = lang === 'id';
  const [activeTab, setActiveTab] = useState('projects');
  const [category, setCategory] = useState('All');
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [previewIdx, setPreviewIdx] = useState(0);

  const filtered =
    category === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === category);

  const selectedProject =
    filtered.find((p) => p.id === selectedId) || filtered[0] || PROJECTS[0];

  const activePreview =
    selectedProject.galleryPreviews &&
    selectedProject.galleryPreviews[previewIdx % selectedProject.galleryPreviews.length];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`pixel-btn ${activeTab === 'projects' ? '' : 'secondary'}`}
            onClick={() => {
              soundEngine.click();
              setActiveTab('projects');
            }}
          >
            <Layers size={15} /> {isId ? `Daftar Proyek (${PROJECTS.length})` : `Projects (${PROJECTS.length})`}
          </button>
          <button
            type="button"
            className={`pixel-btn ${activeTab === 'minigame' ? '' : 'secondary'}`}
            onClick={() => {
              soundEngine.click();
              setActiveTab('minigame');
            }}
          >
            <Gamepad2 size={15} /> {isId ? 'Playable Mini-Game ▶' : 'Playable Mini-Game ▶'}
          </button>
        </div>

        {activeTab === 'projects' && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.click();
                  setCategory(cat);
                  setPreviewIdx(0);
                }}
                style={{
                  padding: '5px 10px',
                  borderRadius: '7px',
                  fontSize: '12px',
                  fontWeight: 600,
                  border: `1.5px solid ${category === cat ? '#58a6df' : '#4d3b63'}`,
                  background: category === cat ? 'rgba(88, 166, 223, 0.24)' : '#281e36',
                  color: category === cat ? '#d8eeff' : '#c4b3d4',
                }}
              >
                {cat === 'All' ? (isId ? 'Semua' : 'All') : cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeTab === 'minigame' ? (
        <PixelDashMiniGame lang={lang} onRewardXp={onRewardMiniGameXp} />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '16px',
            alignItems: 'start',
          }}
        >
          {/* Left Project Launcher List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filtered.map((proj) => {
              const isSelected = selectedProject.id === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    setSelectedId(proj.id);
                    setPreviewIdx(0);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '12px',
                    textAlign: 'left',
                    background: isSelected ? 'rgba(88, 166, 223, 0.16)' : '#281e36',
                    border: `2px solid ${isSelected ? proj.accent : '#4a385e'}`,
                    color: 'inherit',
                  }}
                >
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '10px',
                      background: '#1a1324',
                      border: `2px solid ${proj.accent}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      overflow: 'hidden',
                    }}
                  >
                    {proj.iconImage ? (
                      <img
                        src={proj.iconImage}
                        alt={proj.title}
                        className={proj.category === 'Roblox / 3D' ? '' : 'pixel-canvas'}
                        style={{
                          width: proj.category === 'Roblox / 3D' ? '100%' : '44px',
                          height: proj.category === 'Roblox / 3D' ? '100%' : '44px',
                          objectFit: proj.category === 'Roblox / 3D' ? 'cover' : 'contain',
                        }}
                      />
                    ) : (
                      <PixelSpriteCanvas spriteKey={proj.spriteKey} size={42} fps={2.5} />
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
                      <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff5df' }}>{proj.title}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: proj.accent, fontWeight: 700 }}>
                        {proj.engine}
                      </span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#bfaecd', marginTop: '2px' }}>
                      {pickLang(proj.subtitle, lang)}
                    </div>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginTop: '7px' }}>
                      {proj.tags.map((t) => (
                        <span key={t} className="pixel-tag" style={{ fontSize: '10px', padding: '2px 6px' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Project Inspector */}
          {selectedProject && (
            <div
              style={{
                padding: '16px',
                borderRadius: '14px',
                background: '#191323',
                border: `2px solid ${selectedProject.accent}`,
                display: 'flex',
                flexDirection: 'column',
                gap: '13px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '13.5px', color: '#fff5df' }}>
                    {selectedProject.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#b9a8ca', marginTop: '2px' }}>
                    {selectedProject.year} • {selectedProject.status}
                  </div>
                </div>
                {selectedProject.iconImage ? (
                  <img
                    src={selectedProject.iconImage}
                    alt={selectedProject.title}
                    className={selectedProject.category === 'Roblox / 3D' ? '' : 'pixel-canvas'}
                    style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px' }}
                  />
                ) : (
                  <PixelSpriteCanvas spriteKey={selectedProject.spriteKey} size={48} fps={3} />
                )}
              </div>

              {/* Interactive Visual Gallery for Warisan Rasa, AETHERYA, and JULLCOM! */}
              {activePreview && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div
                    style={{
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '2px solid #493860',
                      background: '#120e1a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '172px',
                    }}
                  >
                    <img
                      src={activePreview.src}
                      alt={pickLang(activePreview.label, lang)}
                      className={activePreview.pixelated ? 'pixel-canvas' : ''}
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                    <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                      {selectedProject.galleryPreviews.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            soundEngine.click();
                            setPreviewIdx(idx);
                          }}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '6px',
                            fontSize: '11px',
                            fontWeight: 600,
                            background: previewIdx === idx ? selectedProject.accent : '#261d34',
                            color: previewIdx === idx ? '#16101f' : '#d2c2e0',
                            border: '1px solid #4f3c66',
                          }}
                        >
                          {pickLang(item.label, lang)}
                        </button>
                      ))}
                    </div>
                    {(selectedProject.id === 'warisan-rasa' || selectedProject.id === 'aetherya') && (
                      <button
                        type="button"
                        onClick={() => onOpenApp('aseprite')}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          color: '#f5b95b',
                          fontSize: '11.5px',
                          fontWeight: 700,
                          textDecoration: 'underline',
                        }}
                      >
                        {isId ? 'Galeri Aset →' : 'Asset Gallery →'}
                      </button>
                    )}
                  </div>

                  {selectedProject.miniIcons && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        flexWrap: 'wrap',
                        padding: '7px 9px',
                        borderRadius: '9px',
                        background: '#241b31',
                        border: '1px solid #443359',
                      }}
                    >
                      <span style={{ fontSize: '10.5px', color: '#bdaad0', marginRight: '2px' }}>
                        {pickLang(selectedProject.miniIconsLabel, lang)}
                      </span>
                      {selectedProject.miniIcons.map((ico) => (
                        <img
                          key={ico.name}
                          src={ico.src}
                          alt={ico.name}
                          title={ico.name}
                          className="pixel-canvas"
                          style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6, color: '#efe5d4' }}>
                {pickLang(selectedProject.summary, lang)}
              </p>

              <div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#f5b95b', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Sparkles size={12} /> {isId ? 'FITUR & IMPLEMENTASI' : 'KEY HIGHLIGHTS'}
                </div>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', lineHeight: 1.55, color: '#d5c6e3' }}>
                  {pickLang(selectedProject.highlights, lang).map((h, i) => (
                    <li key={i} style={{ marginBottom: '4px' }}>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10px', color: '#9cd0ff', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Code2 size={12} /> {isId ? 'CUPLIKAN KODE / WORKFLOW' : 'CODE / WORKFLOW SNIPPET'}
                </div>
                <pre
                  style={{
                    margin: 0,
                    padding: '11px 12px',
                    borderRadius: '9px',
                    background: '#110d18',
                    border: '1px solid #3c2f4f',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11.5px',
                    lineHeight: 1.5,
                    color: '#cce4ff',
                    overflowX: 'auto',
                  }}
                >
                  <code>{selectedProject.codeSnippet}</code>
                </pre>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '2px' }}>
                {selectedProject.demoUrl === '#play-demo' && (
                  <button
                    type="button"
                    className="pixel-btn"
                    onClick={() => {
                      soundEngine.click();
                      setActiveTab('minigame');
                    }}
                  >
                    <Play size={14} /> {isId ? 'Mainkan Mini-Game' : 'Play Mini-Game'}
                  </button>
                )}
                {selectedProject.demoUrl === '#open-aseprite' && (
                  <button type="button" className="pixel-btn" onClick={() => onOpenApp('aseprite')}>
                    {isId ? 'Buka di Aseprite Studio' : 'Open in Aseprite Studio'}
                  </button>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pixel-btn secondary"
                    style={{ borderColor: '#58d68d', color: '#a7f3d0' }}
                  >
                    <ExternalLink size={14} /> {isId ? 'Web Portal Game' : 'Game Web Portal'}
                  </a>
                )}
                <a href={selectedProject.repoUrl} target="_blank" rel="noreferrer" className="pixel-btn secondary">
                  <ExternalLink size={14} /> {isId ? 'Lihat di GitHub' : 'View on GitHub'}
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
