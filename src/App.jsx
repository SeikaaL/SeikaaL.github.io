import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, FileText, FolderCode, Mail, Palette, Sparkles, User } from 'lucide-react';
import CozyRoomScene from './components/CozyRoomScene';
import SimHud from './components/SimHud';
import WindowModal from './components/WindowModal';
import ProfilePinboardApp from './components/apps/ProfilePinboardApp';
import ProjectsMonitorApp from './components/apps/ProjectsMonitorApp';
import SkillsGrimoireApp from './components/apps/SkillsGrimoireApp';
import AsepriteStudioApp from './components/apps/AsepriteStudioApp';
import ContactPhoneApp from './components/apps/ContactPhoneApp';
import CvQuickViewApp from './components/apps/CvQuickViewApp';
import StudioShopApp from './components/apps/StudioShopApp';
import { pickLang, UI_TEXT } from './data/i18n';
import { DEV_QUOTES, INITIAL_QUESTS, PROFILE, SLIME_LINES } from './data/portfolioData';
import { clearSimState, getRealtimeDefaultMood, loadSimState, saveSimState } from './utils/simStorage';
import { soundEngine } from './utils/soundEngine';

const WEATHERS = ['sunset', 'night', 'rain'];

const APP_CONFIG = {
  profile: { accent: '#f5b95b', icon: User, questId: 'inspect_profile' },
  projects: { accent: '#58a6df', icon: FolderCode, questId: 'inspect_projects' },
  skills: { accent: '#58d68d', icon: BookOpen, questId: 'inspect_skills' },
  aseprite: { accent: '#a78bfa', icon: Palette, questId: 'try_aseprite' },
  contact: { accent: '#f472b6', icon: Mail, questId: 'open_contact' },
  cv: { accent: '#fde047', icon: FileText, questId: null },
  shop: { accent: '#a78bfa', icon: Sparkles, questId: null },
};

function getBootState() {
  const saved = loadSimState();
  const rt = getRealtimeDefaultMood();
  const lang = saved?.lang || 'id';
  return {
    lang,
    weather: saved?.weather || rt.weather,
    lampOn: saved?.lampOn ?? rt.lampOn,
    energy: saved?.energy ?? 84,
    moodStat: saved?.moodStat ?? 86,
    xp: saved?.xp ?? 0,
    completedQuests: saved?.completedQuests || [],
    unlockedBadges: saved?.unlockedBadges || [],
    deskTheme: saved?.deskTheme || 'violet',
    mascotType: saved?.mascotType === 'knight' ? 'knight' : 'slime',
    wallPoster: saved?.wallPoster || 'none',
  };
}

export default function App() {
  const [boot] = useState(getBootState);

  const [lang, setLang] = useState(boot.lang);
  const [weather, setWeather] = useState(boot.weather);
  const [lampOn, setLampOn] = useState(boot.lampOn);
  const [lofiPlaying, setLofiPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  // Simulation RPG Stats + Unlockable Desk Rewards (Auto-Saved!)
  const [energy, setEnergy] = useState(boot.energy);
  const [moodStat, setMoodStat] = useState(boot.moodStat);
  const [xp, setXp] = useState(boot.xp);
  const [completedQuests, setCompletedQuests] = useState(boot.completedQuests);
  const [unlockedBadges, setUnlockedBadges] = useState(boot.unlockedBadges);
  const [deskTheme, setDeskTheme] = useState(boot.deskTheme);
  const [mascotType, setMascotType] = useState(boot.mascotType);
  const [wallPoster, setWallPoster] = useState(boot.wallPoster);

  const [questOpen, setQuestOpen] = useState(false);
  const [activeApp, setActiveApp] = useState(null);

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [slimeIdx, setSlimeIdx] = useState(0);
  const [dialogue, setDialogue] = useState(() => ({
    speaker: `${PROFILE.name} (TI Sem 3)`,
    speakerSprite: 'godotBot',
    text: pickLang(DEV_QUOTES[0], boot.lang),
  }));
  const [toast, setToast] = useState(null);
  const [floatingFx, setFloatingFx] = useState([]);

  const toastTimerRef = useRef(null);
  const fxCounterRef = useRef(0);

  // Persist simulation state cleanly to localStorage
  useEffect(() => {
    saveSimState({
      lang,
      weather,
      lampOn,
      energy,
      moodStat,
      xp,
      completedQuests,
      unlockedBadges,
      deskTheme,
      mascotType,
      wallPoster,
    });
  }, [lang, weather, lampOn, energy, moodStat, xp, completedQuests, unlockedBadges, deskTheme, mascotType, wallPoster]);

  // Manage soft Web Audio rain ambience whenever weather is 'rain'
  useEffect(() => {
    if (weather === 'rain' && !muted) {
      soundEngine.startRain();
    } else {
      soundEngine.stopRain();
    }
    return () => {
      soundEngine.stopRain();
    };
  }, [weather, muted]);

  const showToast = useCallback((title, subtitle) => {
    setToast({ title, subtitle });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const spawnFloatingFx = useCallback((text, color, clientX, clientY) => {
    fxCounterRef.current += 1;
    const id = fxCounterRef.current;
    const x = clientX || window.innerWidth / 2;
    const y = clientY || window.innerHeight / 2;
    setFloatingFx((prev) => [...prev, { id, text, color, x, y }]);
    window.setTimeout(() => {
      setFloatingFx((prev) => prev.filter((item) => item.id !== id));
    }, 1250);
  }, []);

  const unlockBadge = useCallback((badgeId) => {
    setUnlockedBadges((prev) => (prev.includes(badgeId) ? prev : [...prev, badgeId]));
  }, []);

  const completeQuest = useCallback(
    (questId) => {
      const quest = INITIAL_QUESTS.find((q) => q.id === questId);
      if (!quest) return;
      setCompletedQuests((prev) => {
        if (prev.includes(questId)) return prev;
        const next = [...prev, questId];
        setXp((oldXp) => oldXp + quest.xp);
        soundEngine.questComplete();

        if (next.length >= 2) unlockBadge('explorer');
        if (questId === 'inspect_projects') unlockBadge('godot_fan');
        if (questId === 'cozy_vibe') unlockBadge('cozy_ritual');

        if (next.length === INITIAL_QUESTS.length) {
          unlockBadge('studio_master');
          showToast(
            '🏆 STUDIO MASTER — 100%!',
            lang === 'id'
              ? `Semua misi selesai! (+${quest.xp} EXP) — Cek Dekor Meja!`
              : `All quests complete! (+${quest.xp} EXP) — Check Desk Decor!`
          );
        } else {
          showToast(
            lang === 'id' ? `★ MISI SELESAI (+${quest.xp} EXP)` : `★ QUEST COMPLETE (+${quest.xp} EXP)`,
            pickLang(quest.title, lang)
          );
        }
        return next;
      });
    },
    [lang, showToast, unlockBadge]
  );

  // Subtle ambient energy drain every 28s
  useEffect(() => {
    const timer = window.setInterval(() => {
      setEnergy((e) => Math.max(25, e - 1));
    }, 28000);
    return () => window.clearInterval(timer);
  }, []);

  const handleOpenApp = useCallback(
    (appId) => {
      const cfg = APP_CONFIG[appId];
      if (!cfg) return;
      const meta = (UI_TEXT[lang] || UI_TEXT.id).modalMeta[appId];
      soundEngine.openApp();
      setQuestOpen(false);
      setActiveApp(appId);
      if (appId !== 'shop' && appId !== 'cv') {
        setEnergy((e) => Math.max(15, e - 3));
      }
      if (meta) {
        setDialogue({
          speaker: `${PROFILE.name} (TI Sem 3)`,
          speakerSprite: 'godotBot',
          text: meta.dialogue,
        });
      }
      if (cfg.questId) {
        completeQuest(cfg.questId);
      }
    },
    [completeQuest, lang]
  );

  const handleCloseApp = useCallback(() => {
    soundEngine.closeApp();
    setActiveApp(null);
  }, []);

  // Keyboard shortcuts 1-6 when no text input is focused
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === '1') handleOpenApp('profile');
      if (e.key === '2') handleOpenApp('projects');
      if (e.key === '3') handleOpenApp('skills');
      if (e.key === '4') handleOpenApp('aseprite');
      if (e.key === '5') handleOpenApp('contact');
      if (e.key === '6') handleOpenApp('cv');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleOpenApp]);

  const handleToggleLang = () => {
    soundEngine.click();
    setLang((prev) => {
      const next = prev === 'id' ? 'en' : 'id';
      setDialogue({
        speaker: `${PROFILE.name} (${next === 'id' ? 'TI Sem 3' : 'CS Sem 3'})`,
        speakerSprite: 'godotBot',
        text: pickLang(DEV_QUOTES[quoteIdx % DEV_QUOTES.length], next),
      });
      return next;
    });
  };

  const handleCycleWeather = (e) => {
    soundEngine.weatherCycle();
    const nextIdx = (WEATHERS.indexOf(weather) + 1) % WEATHERS.length;
    const nextWeather = WEATHERS[nextIdx];
    setWeather(nextWeather);
    if (nextWeather === 'night' || nextWeather === 'rain') {
      setLampOn(true);
    }
    const ui = UI_TEXT[lang] || UI_TEXT.id;
    setDialogue({
      speaker: `${PROFILE.name} (${lang === 'id' ? 'TI Sem 3' : 'CS Sem 3'})`,
      speakerSprite: 'godotBot',
      text: ui.weatherMessages[nextWeather],
    });
    spawnFloatingFx(
      nextWeather === 'sunset'
        ? `☀ ${ui.weatherLabels.sunset.toUpperCase()}`
        : nextWeather === 'night'
        ? `🌙 ${ui.weatherLabels.night.toUpperCase()}`
        : `🌧 ${ui.weatherLabels.rain.toUpperCase()} ♪`,
      '#fde047',
      e?.clientX,
      e?.clientY
    );
  };

  const handleSyncClockWeather = (e) => {
    soundEngine.weatherCycle();
    const rt = getRealtimeDefaultMood();
    setWeather(rt.weather);
    setLampOn(rt.lampOn);
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const ui = UI_TEXT[lang] || UI_TEXT.id;
    const moodName = ui.weatherLabels[rt.weather];
    setDialogue({
      speaker: lang === 'id' ? 'Jam Meja' : 'Desk Clock',
      speakerSprite: 'godotBot',
      text: ui.clockSynced(timeStr, moodName),
    });
    spawnFloatingFx(`🕒 ${timeStr} SYNC`, '#58d68d', e?.clientX, e?.clientY);
  };

  const handleToggleLamp = (e) => {
    soundEngine.lampSwitch();
    setLampOn((prev) => {
      const next = !prev;
      setDialogue({
        speaker: `${PROFILE.name} (${lang === 'id' ? 'TI Sem 3' : 'CS Sem 3'})`,
        speakerSprite: 'godotBot',
        text:
          lang === 'id'
            ? next
              ? 'Cklik! Lampu meja menyala — cahaya hangat bikin betah ngerjain proyek game.'
              : 'Lampu meja dimatikan — tinggal pendar layar monitor Godot yang menerangi ruangan.'
            : next
            ? 'Click! Warm desk lamp turned on — cozy vibes for game dev.'
            : 'Desk lamp off — just the soft Godot monitor glow across the desk.',
      });
      spawnFloatingFx(next ? '💡 LAMP ON' : '🌑 LAMP OFF', '#f5b95b', e?.clientX, e?.clientY);
      return next;
    });
  };

  const handleToggleLofi = (e) => {
    const playingNow = soundEngine.toggleLofi();
    setLofiPlaying(playingNow);
    if (playingNow) {
      setMuted(false);
      setMoodStat((m) => Math.min(100, m + 12));
      completeQuest('cozy_vibe');
      spawnFloatingFx('♪ LO-FI CHILL ON!', '#58d68d', e?.clientX, e?.clientY);
      setDialogue({
        speaker: 'Retro Radio',
        speakerSprite: 'godotBot',
        text:
          lang === 'id'
            ? '♪ Memutar alunan chord Lo-Fi lembut... Suasana fokus ngoding meningkat! (+12 Mood)'
            : '♪ Playing warm procedural Lo-Fi chords... Cozy coding focus boosted! (+12 Mood)',
      });
    } else {
      spawnFloatingFx('🔇 LO-FI OFF', '#c8b8d6', e?.clientX, e?.clientY);
    }
  };

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (next) setLofiPlaying(false);
      else soundEngine.click();
      return next;
    });
  };

  const handleSipCoffee = (e) => {
    soundEngine.coffeeSip();
    setEnergy((en) => Math.min(100, en + 25));
    setMoodStat((m) => Math.min(100, m + 5));
    completeQuest('cozy_vibe');
    spawnFloatingFx(lang === 'id' ? '☕ +25 ENERGI!' : '☕ +25 ENERGY!', '#fde047', e?.clientX, e?.clientY);
    setDialogue({
      speaker: `${PROFILE.name} (${lang === 'id' ? 'TI Sem 3' : 'CS Sem 3'})`,
      speakerSprite: 'godotBot',
      text:
        lang === 'id'
          ? 'Slurp~ Kopi hangat terasa nikmat! Energi kembali terisi (+25), siap lanjut eksplorasi Godot & Python!'
          : 'Slurp~ Warm coffee hits the spot! Energy restored (+25), ready for more Godot & Python!',
    });
  };

  const handlePetSlime = (e) => {
    soundEngine.slimeBoop();
    setMoodStat((m) => Math.min(100, m + 15));
    completeQuest('cozy_vibe');
    const line = pickLang(SLIME_LINES[slimeIdx % SLIME_LINES.length], lang);
    setSlimeIdx((i) => i + 1);
    spawnFloatingFx('♥ +15 MOOD!', '#f472b6', e?.clientX, e?.clientY);
    setDialogue({
      speaker: mascotType === 'knight' ? 'Aetherya Knight' : 'Piko the Slime',
      speakerSprite: mascotType === 'knight' ? 'knight' : 'slime',
      text: line,
    });
  };

  const handleCycleQuote = () => {
    soundEngine.click();
    const next = (quoteIdx + 1) % DEV_QUOTES.length;
    setQuoteIdx(next);
    setDialogue({
      speaker: `${PROFILE.name} (${lang === 'id' ? 'TI Sem 3' : 'CS Sem 3'})`,
      speakerSprite: 'godotBot',
      text: pickLang(DEV_QUOTES[next], lang),
    });
  };

  const handleResetProgress = () => {
    soundEngine.click();
    clearSimState();
    const rt = getRealtimeDefaultMood();
    setXp(0);
    setEnergy(84);
    setMoodStat(86);
    setCompletedQuests([]);
    setUnlockedBadges([]);
    setDeskTheme('violet');
    setMascotType('slime');
    setWallPoster('none');
    setWeather(rt.weather);
    setLampOn(rt.lampOn);
    showToast(
      lang === 'id' ? 'PROGRES DI-RESET' : 'PROGRESS RESET',
      lang === 'id' ? 'Semua misi & dekorasi kembali ke awal.' : 'All quests & desk decor restored to default.'
    );
  };

  const ui = UI_TEXT[lang] || UI_TEXT.id;
  const activeModalCfg = activeApp ? APP_CONFIG[activeApp] : null;
  const activeModalMeta = activeApp ? ui.modalMeta[activeApp] : null;
  const computedLevel = PROFILE.level + Math.floor(xp / 60);

  return (
    <div className={`sim-viewport mood-${weather} ${lampOn ? 'lamp-on' : ''}`}>
      <CozyRoomScene
        lang={lang}
        mood={weather}
        lampOn={lampOn}
        lofiPlaying={lofiPlaying}
        deskTheme={deskTheme}
        mascotType={mascotType}
        wallPoster={wallPoster}
        completedQuests={completedQuests}
        dialogue={dialogue}
        onOpenApp={handleOpenApp}
        onCycleWeather={handleCycleWeather}
        onSyncClockWeather={handleSyncClockWeather}
        onToggleLamp={handleToggleLamp}
        onToggleLofi={handleToggleLofi}
        onSipCoffee={handleSipCoffee}
        onPetSlime={handlePetSlime}
      />

      <SimHud
        lang={lang}
        energy={energy}
        moodStat={moodStat}
        xp={xp}
        level={computedLevel}
        weather={weather}
        muted={muted}
        lofiPlaying={lofiPlaying}
        completedQuests={completedQuests}
        questOpen={questOpen}
        activeApp={activeApp}
        dialogue={dialogue}
        toast={toast}
        onToggleLang={handleToggleLang}
        onToggleQuestLog={() => {
          soundEngine.click();
          setQuestOpen((o) => !o);
        }}
        onCycleWeather={handleCycleWeather}
        onToggleMute={handleToggleMute}
        onOpenApp={handleOpenApp}
        onCycleQuote={handleCycleQuote}
      />

      {floatingFx.map((fx) => (
        <div key={fx.id} className="floating-feedback" style={{ left: fx.x, top: fx.y, color: fx.color }}>
          {fx.text}
        </div>
      ))}

      {activeModalCfg && activeModalMeta && (
        <WindowModal
          title={activeModalMeta.title}
          subtitle={activeModalMeta.subtitle}
          accent={activeModalCfg.accent}
          icon={activeModalCfg.icon}
          onClose={handleCloseApp}
        >
          {activeApp === 'profile' && <ProfilePinboardApp lang={lang} onOpenApp={handleOpenApp} />}
          {activeApp === 'projects' && (
            <ProjectsMonitorApp
              lang={lang}
              onOpenApp={handleOpenApp}
              onRewardMiniGameXp={() => {
                setXp((old) => old + 20);
                setMoodStat((m) => Math.min(100, m + 10));
                unlockBadge('arcade_hero');
                showToast(
                  '🎮 HIGH SCORE BONUS (+20 EXP)',
                  lang === 'id'
                    ? 'Keren! Badge Arcade Champion terbuka!'
                    : 'Awesome! Arcade Champion badge unlocked!'
                );
              }}
            />
          )}
          {activeApp === 'skills' && <SkillsGrimoireApp lang={lang} />}
          {activeApp === 'aseprite' && (
            <AsepriteStudioApp
              lang={lang}
              onFirstPixelDrawn={() => {
                setMoodStat((m) => Math.min(100, m + 10));
                unlockBadge('pixel_artist');
                showToast(
                  '🎨 PIXEL ARTIST BADGE!',
                  lang === 'id' ? 'Kreativitas meningkat (+10 Mood)' : 'Creativity boosted (+10 Mood)'
                );
              }}
            />
          )}
          {activeApp === 'contact' && (
            <ContactPhoneApp
              lang={lang}
              onMessageSent={(name, topic) => {
                showToast(
                  lang === 'id' ? '✉ SINYAL TERKIRIM!' : '✉ SIGNAL TRANSMITTED!',
                  lang === 'id'
                    ? `Pesan "${topic}" dari ${name} siap dikirim.`
                    : `"${topic}" from ${name} is ready to send.`
                );
              }}
            />
          )}
          {activeApp === 'cv' && <CvQuickViewApp lang={lang} onOpenApp={handleOpenApp} />}
          {activeApp === 'shop' && (
            <StudioShopApp
              lang={lang}
              xp={xp}
              unlockedBadges={unlockedBadges}
              deskTheme={deskTheme}
              mascotType={mascotType}
              wallPoster={wallPoster}
              onSelectDeskTheme={setDeskTheme}
              onSelectMascot={setMascotType}
              onSelectWallPoster={setWallPoster}
              onResetProgress={handleResetProgress}
            />
          )}
        </WindowModal>
      )}
    </div>
  );
}
