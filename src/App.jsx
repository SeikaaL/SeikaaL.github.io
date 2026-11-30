import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, FolderCode, Mail, Palette, User } from 'lucide-react';
import CozyRoomScene from './components/CozyRoomScene';
import SimHud from './components/SimHud';
import WindowModal from './components/WindowModal';
import ProfilePinboardApp from './components/apps/ProfilePinboardApp';
import ProjectsMonitorApp from './components/apps/ProjectsMonitorApp';
import SkillsGrimoireApp from './components/apps/SkillsGrimoireApp';
import AsepriteStudioApp from './components/apps/AsepriteStudioApp';
import ContactPhoneApp from './components/apps/ContactPhoneApp';
import { DEV_QUOTES, INITIAL_QUESTS, PROFILE, SLIME_LINES } from './data/portfolioData';
import { soundEngine } from './utils/soundEngine';

const WEATHERS = ['sunset', 'night', 'rain'];

const APP_META = {
  profile: {
    title: 'PINBOARD • PROFIL & DEV JOURNEY',
    subtitle: 'Character Sheet — Mahasiswa Teknik Informatika Semester 3',
    accent: '#f5b95b',
    icon: User,
    questId: 'inspect_profile',
    dialogue: 'Ini papan pinboard profilku! Kamu bisa cek perjalanan belajarku dari Semester 1 sampai Semester 3 TI.',
  },
  projects: {
    title: 'GODOT WORKSTATION • PROYEK & MINI-GAME',
    subtitle: 'Showcase Godot Engine, Python, Java, Aseprite + Demo Game 2D Playable',
    accent: '#58a6df',
    icon: FolderCode,
    questId: 'inspect_projects',
    dialogue: 'Monitor dev aktif! Selain daftar proyek Godot/Python/Java, coba juga tab Playable Mini-Game di dalamnya ya!',
  },
  skills: {
    title: 'SKILL GRIMOIRE • TECH STACK & TREE',
    subtitle: 'Godot Engine • Python • Java • Aseprite • Teknik Informatika Sem 3',
    accent: '#58d68d',
    icon: BookOpen,
    questId: 'inspect_skills',
    dialogue: 'Ini koleksi skill tree-ku — mulai dari GDScript & Aseprite sampai OOP Java dan algoritma Python!',
  },
  aseprite: {
    title: 'ASEPRITE STUDIO • ASET WARISAN RASA & KANVAS 16×16',
    subtitle: '24 Aset Asli Warisan Rasa, Sprite 16×16 & Kanvas Pixel Art Interaktif',
    accent: '#a78bfa',
    icon: Palette,
    questId: 'try_aseprite',
    dialogue: 'Tablet Aseprite siap! Kamu bisa jelajahi 24 aset pixel art asli Warisan Rasa (termasuk ekspresi Raka & 12 kuliner Nusantara) atau gambar pixel sendiri!',
  },
  contact: {
    title: 'RETRO COMMUNICATOR • KONTAK & COLLAB',
    subtitle: 'Terbuka untuk Game Jam, proyek indie, diskusi Godot/Aseprite & peluang seru',
    accent: '#f472b6',
    icon: Mail,
    questId: 'open_contact',
    dialogue: 'Sinyal aktif! Mau ajak kolaborasi Game Jam atau ngobrol soal game dev? Langsung hubungi lewat sini ya!',
  },
};

export default function App() {
  const [weather, setWeather] = useState('sunset'); // sunset | night | rain
  const [lampOn, setLampOn] = useState(true);
  const [lofiPlaying, setLofiPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  // Simulation RPG Stats
  const [energy, setEnergy] = useState(82);
  const [moodStat, setMoodStat] = useState(85);
  const [xp, setXp] = useState(0);
  const [completedQuests, setCompletedQuests] = useState([]);
  const [questOpen, setQuestOpen] = useState(false);
  const [activeApp, setActiveApp] = useState(null);

  // Cozy Narrative & Floating Popups
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [slimeIdx, setSlimeIdx] = useState(0);
  const [dialogue, setDialogue] = useState({
    speaker: `${PROFILE.name} (TI Sem 3)`,
    speakerSprite: 'godotBot',
    text: DEV_QUOTES[0],
  });
  const [toast, setToast] = useState(null);
  const [floatingFx, setFloatingFx] = useState([]);

  const toastTimerRef = useRef(null);
  const fxCounterRef = useRef(0);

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

  const completeQuest = useCallback(
    (questId) => {
      const quest = INITIAL_QUESTS.find((q) => q.id === questId);
      if (!quest) return;
      setCompletedQuests((prev) => {
        if (prev.includes(questId)) return prev;
        const next = [...prev, questId];
        setXp((oldXp) => oldXp + quest.xp);
        soundEngine.questComplete();
        if (next.length === INITIAL_QUESTS.length) {
          showToast('🏆 STUDIO MASTER — 100%!', `Semua misi selesai! (+${quest.xp} EXP)`);
        } else {
          showToast(`★ MISI SELESAI (+${quest.xp} EXP)`, quest.title);
        }
        return next;
      });
    },
    [showToast]
  );

  // Subtle ambient energy drain every 28s like a gentle life/desk sim
  useEffect(() => {
    const timer = window.setInterval(() => {
      setEnergy((e) => Math.max(25, e - 1));
    }, 28000);
    return () => window.clearInterval(timer);
  }, []);

  const handleOpenApp = useCallback(
    (appId) => {
      const meta = APP_META[appId];
      if (!meta) return;
      soundEngine.openApp();
      setQuestOpen(false);
      setActiveApp(appId);
      setEnergy((e) => Math.max(15, e - 3));
      setDialogue({
        speaker: `${PROFILE.name} (TI Sem 3)`,
        speakerSprite: 'godotBot',
        text: meta.dialogue,
      });
      if (meta.questId) {
        completeQuest(meta.questId);
      }
    },
    [completeQuest]
  );

  const handleCloseApp = useCallback(() => {
    soundEngine.closeApp();
    setActiveApp(null);
  }, []);

  // Keyboard shortcuts 1-5 for fast hotbar navigation when no input is focused
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;
      if (e.key === '1') handleOpenApp('profile');
      if (e.key === '2') handleOpenApp('projects');
      if (e.key === '3') handleOpenApp('skills');
      if (e.key === '4') handleOpenApp('aseprite');
      if (e.key === '5') handleOpenApp('contact');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleOpenApp]);

  const handleCycleWeather = (e) => {
    soundEngine.weatherCycle();
    const nextIdx = (WEATHERS.indexOf(weather) + 1) % WEATHERS.length;
    const nextWeather = WEATHERS[nextIdx];
    setWeather(nextWeather);
    if (nextWeather === 'night' || nextWeather === 'rain') {
      setLampOn(true);
    }
    const messages = {
      sunset: 'Suasana Sore Hangat! Sinar matahari masuk ke meja — pas buat menggambar pixel art di Aseprite.',
      night: 'Mode Malam Lo-Fi aktif! Bintang bermunculan dan lampu meja menyala untuk sesi ngoding Godot.',
      rain: 'Hujan rintik turun di luar jendela... Suasana paling cozy buat debug Java & seruput kopi hangat!',
    };
    setDialogue({
      speaker: `${PROFILE.name} (TI Sem 3)`,
      speakerSprite: 'godotBot',
      text: messages[nextWeather],
    });
    spawnFloatingFx(
      nextWeather === 'sunset' ? '☀ SORE HANGAT' : nextWeather === 'night' ? '🌙 MALAM LO-FI' : '🌧 HUJAN RINTIK',
      '#fde047',
      e?.clientX,
      e?.clientY
    );
  };

  const handleToggleLamp = (e) => {
    soundEngine.lampSwitch();
    setLampOn((prev) => {
      const next = !prev;
      setDialogue({
        speaker: `${PROFILE.name} (TI Sem 3)`,
        speakerSprite: 'godotBot',
        text: next
          ? 'Cklik! Lampu meja menyala — cahaya hangat bikin betah ngerjain proyek game.'
          : 'Lampu meja dimatikan — tinggal pendar layar monitor Godot yang menerangi ruangan.',
      });
      spawnFloatingFx(next ? '💡 LAMPU ON' : '🌑 LAMPU OFF', '#f5b95b', e?.clientX, e?.clientY);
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
        text: '♪ Memutar alunan chord Lo-Fi lembut... Suasana fokus ngoding meningkat! (+12 Mood)',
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
    spawnFloatingFx('☕ +25 ENERGI!', '#fde047', e?.clientX, e?.clientY);
    setDialogue({
      speaker: `${PROFILE.name} (TI Sem 3)`,
      speakerSprite: 'godotBot',
      text: 'Slurp~ Kopi hangat terasa nikmat! Energi kembali terisi (+25), siap lanjut eksplorasi Godot & Python!',
    });
  };

  const handlePetSlime = (e) => {
    soundEngine.slimeBoop();
    setMoodStat((m) => Math.min(100, m + 15));
    completeQuest('cozy_vibe');
    const line = SLIME_LINES[slimeIdx % SLIME_LINES.length];
    setSlimeIdx((i) => i + 1);
    spawnFloatingFx('♥ +15 MOOD!', '#f472b6', e?.clientX, e?.clientY);
    setDialogue({
      speaker: 'Piko the Slime',
      speakerSprite: 'slime',
      text: line,
    });
  };

  const handleCycleQuote = () => {
    soundEngine.click();
    const next = (quoteIdx + 1) % DEV_QUOTES.length;
    setQuoteIdx(next);
    setDialogue({
      speaker: `${PROFILE.name} (TI Sem 3)`,
      speakerSprite: 'godotBot',
      text: DEV_QUOTES[next],
    });
  };

  const currentModalMeta = activeApp ? APP_META[activeApp] : null;
  const computedLevel = PROFILE.level + Math.floor(xp / 60);

  return (
    <div className={`sim-viewport mood-${weather} ${lampOn ? 'lamp-on' : ''}`}>
      {/* Interactive Cozy Game Dev Room Diorama */}
      <CozyRoomScene
        mood={weather}
        lampOn={lampOn}
        lofiPlaying={lofiPlaying}
        completedQuests={completedQuests}
        onOpenApp={handleOpenApp}
        onCycleWeather={handleCycleWeather}
        onToggleLamp={handleToggleLamp}
        onToggleLofi={handleToggleLofi}
        onSipCoffee={handleSipCoffee}
        onPetSlime={handlePetSlime}
      />

      {/* RPG Simulation HUD Overlay */}
      <SimHud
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
        onToggleQuestLog={() => {
          soundEngine.click();
          setQuestOpen((o) => !o);
        }}
        onCycleWeather={handleCycleWeather}
        onToggleMute={handleToggleMute}
        onOpenApp={handleOpenApp}
        onCycleQuote={handleCycleQuote}
      />

      {/* Floating RPG Feedback Popups (+25 Energi, +15 Mood, etc.) */}
      {floatingFx.map((fx) => (
        <div
          key={fx.id}
          className="floating-feedback"
          style={{ left: fx.x, top: fx.y, color: fx.color }}
        >
          {fx.text}
        </div>
      ))}

      {/* Active Interactive Desk Station Window Modal */}
      {currentModalMeta && (
        <WindowModal
          title={currentModalMeta.title}
          subtitle={currentModalMeta.subtitle}
          accent={currentModalMeta.accent}
          icon={currentModalMeta.icon}
          onClose={handleCloseApp}
        >
          {activeApp === 'profile' && <ProfilePinboardApp onOpenApp={handleOpenApp} />}
          {activeApp === 'projects' && (
            <ProjectsMonitorApp
              onOpenApp={handleOpenApp}
              onRewardMiniGameXp={() => {
                setXp((old) => old + 20);
                setMoodStat((m) => Math.min(100, m + 10));
                showToast('🎮 HIGH SCORE BONUS (+20 EXP)', 'Keren! Kamu jago main Piko Pixel Dash!');
              }}
            />
          )}
          {activeApp === 'skills' && <SkillsGrimoireApp />}
          {activeApp === 'aseprite' && (
            <AsepriteStudioApp
              onFirstPixelDrawn={() => {
                setMoodStat((m) => Math.min(100, m + 10));
                showToast('🎨 PIXEL ARTIST MOMENT!', 'Kreativitas meningkat (+10 Mood)');
              }}
            />
          )}
          {activeApp === 'contact' && (
            <ContactPhoneApp
              onMessageSent={(name, topic) => {
                showToast('✉ SINYAL TERKIRIM!', `Pesan "${topic}" dari ${name} siap dikirim.`);
              }}
            />
          )}
        </WindowModal>
      )}
    </div>
  );
}
