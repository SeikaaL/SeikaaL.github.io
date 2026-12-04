// Centralized Indonesian (id) & English (en) UI translations

export function pickLang(value, lang = 'id') {
  if (value && typeof value === 'object' && ('id' in value || 'en' in value)) {
    return value[lang] ?? value.id ?? value.en ?? '';
  }
  return value;
}

export const UI_TEXT = {
  id: {
    subtitleBadge: 'TI Sem 3 • Indie Game Dev',
    energy: 'Energi',
    mood: 'Mood',
    weatherLabels: { sunset: 'Sore', night: 'Malam', rain: 'Hujan' },
    weatherHotspot: {
      sunset: 'JENDELA • Sore Hangat (Klik Ganti)',
      night: 'JENDELA • Malam Lo-Fi (Klik Ganti)',
      rain: 'JENDELA • Hujan Rintik + Suara Hujan (Klik Ganti)',
    },
    questsBtn: 'MISI',
    questHeader: '★ MISI EKSPLORASI MEJA',
    studioMasterBanner: 'STUDIO MASTER! Kamu sudah menjelajahi seluruh meja dev!',
    cvBtn: 'CV',
    decorBtn: 'Dekor',
    clickForTips: 'Klik untuk tips ▸',
    hotbar: {
      profile: 'Profil',
      projects: 'Proyek',
      skills: 'Skills',
      aseprite: 'Aseprite',
      contact: 'Kontak',
      cv: 'CV Ringkas',
    },
    hotspots: {
      pinboard: '[1] PINBOARD • Profil & TI Sem 3',
      skills: '[3] SKILL GRIMOIRE • Python, Java, Godot',
      lofiOn: 'RADIO LO-FI • Aktif ♪ (Klik Matikan)',
      lofiOff: 'RADIO LO-FI • Putar Musik Chill ♪',
      coffee: 'KOPI HANGAT • +25 Energi ⚡',
      mascot: 'MASKOT MEJA • Elus (+15 Mood ♥)',
      monitor: '[2] MONITOR GODOT • Proyek & Playable Mini-Game!',
      tablet: '[4] PEN TABLET • Aset Warisan Rasa & Aseprite',
      phone: '[5] KONTAK • GitHub & Email',
      clipboard: '[6] MAP CV • Ringkasan & Unduh PDF',
      clock: 'JAM MEJA • Sinkron Waktu Lokal (Klik)',
      lampOn: 'LAMPU MEJA • Menyala (Klik Matikan)',
      lampOff: 'LAMPU MEJA • Mati (Klik Nyalakan)',
      poster: 'DEKORASI POSTER • Klik Buka Studio Shop',
    },
    modalMeta: {
      profile: {
        title: 'PINBOARD • PROFIL & DEV JOURNEY',
        subtitle: 'Character Sheet — Mahasiswa Teknik Informatika Semester 3',
        dialogue:
          'Ini papan pinboard profilku! Kamu bisa cek perjalanan belajarku dari Semester 1 sampai Semester 3 TI.',
      },
      projects: {
        title: 'GODOT WORKSTATION • PROYEK & MINI-GAME',
        subtitle: 'Warisan Rasa, AETHERYA, JULLCOM, Python, Java OOP + Demo Game 2D Playable',
        dialogue:
          'Monitor dev aktif! Selain proyek Godot, Python, Java & 3D, coba juga tab Playable Mini-Game di dalamnya ya!',
      },
      skills: {
        title: 'SKILL GRIMOIRE • TECH STACK & TREE',
        subtitle: 'Godot Engine • Python • Java • Aseprite • Teknik Informatika Sem 3',
        dialogue:
          'Ini koleksi skill tree-ku — mulai dari GDScript & Aseprite sampai OOP Java dan algoritma Python!',
      },
      aseprite: {
        title: 'ASEPRITE STUDIO • ASET GAME & KANVAS 16×16',
        subtitle: 'Aset Asli Warisan Rasa & AETHERYA, Sprite 16×16 & Kanvas Pixel Interaktif',
        dialogue:
          'Tablet Aseprite siap! Kamu bisa jelajahi aset asli Warisan Rasa & AETHERYA atau gambar pixel art-mu sendiri!',
      },
      contact: {
        title: 'RETRO COMMUNICATOR • KONTAK & COLLAB',
        subtitle: 'Terbuka untuk Game Jam, proyek indie, diskusi Godot/Aseprite & peluang seru',
        dialogue:
          'Sinyal aktif! Mau ajak kolaborasi Game Jam atau ngobrol soal game dev? Langsung hubungi lewat sini ya!',
      },
      cv: {
        title: 'CV / QUICK VIEW • FARID ARRASYID',
        subtitle: 'Ringkasan 1 Halaman Ramah Rekruter & Dosen — Siap Cetak / Simpan PDF',
        dialogue:
          'Ini tampilan ringkas CV-ku! Cocok buat rekruter atau dosen yang ingin membaca profil cepat atau menyimpan versi PDF.',
      },
      shop: {
        title: 'STUDIO SHOP • DEKORASI MEJA & BADGE',
        subtitle: 'Gunakan EXP dari eksplorasi untuk membuka dekorasi meja & lihat koleksi badge',
        dialogue:
          'Selamat datang di Studio Shop! Kumpulkan EXP dari misi untuk membuka tema desk mat, maskot baru, dan poster dinding!',
      },
    },
    mobile: {
      quickExplore: 'Eksplorasi Meja Interaktif',
      cozyActions: 'Aksi Cozy Simulasi',
      sipCoffee: 'Minum Kopi',
      petMascot: 'Elus Maskot',
      toggleLamp: 'Lampu',
      toggleLofi: 'Lo-Fi',
    },
    weatherMessages: {
      sunset:
        'Suasana Sore Hangat! Sinar matahari masuk ke meja — pas buat menggambar pixel art di Aseprite.',
      night:
        'Mode Malam Lo-Fi aktif! Bintang bermunculan dan lampu meja menyala untuk sesi ngoding Godot.',
      rain:
        'Hujan rintik turun di luar jendela ditemani suara hujan lembut... Paling cozy buat ngoding & seruput kopi!',
    },
    clockSynced: (timeStr, moodName) =>
      `Jam meja disinkronkan ke waktu lokalmu (${timeStr}) → suasana ${moodName}!`,
  },

  en: {
    subtitleBadge: 'CS Sem 3 • Indie Game Dev',
    energy: 'Energy',
    mood: 'Mood',
    weatherLabels: { sunset: 'Sunset', night: 'Night', rain: 'Rain' },
    weatherHotspot: {
      sunset: 'WINDOW • Warm Sunset (Click to Cycle)',
      night: 'WINDOW • Lo-Fi Night (Click to Cycle)',
      rain: 'WINDOW • Cozy Rain + Rain SFX (Click to Cycle)',
    },
    questsBtn: 'QUESTS',
    questHeader: '★ DESK EXPLORATION QUESTS',
    studioMasterBanner: 'STUDIO MASTER! You explored the entire dev desk!',
    cvBtn: 'CV',
    decorBtn: 'Decor',
    clickForTips: 'Click for tips ▸',
    hotbar: {
      profile: 'Profile',
      projects: 'Projects',
      skills: 'Skills',
      aseprite: 'Aseprite',
      contact: 'Contact',
      cv: 'Quick CV',
    },
    hotspots: {
      pinboard: '[1] PINBOARD • Profile & CS Journey',
      skills: '[3] SKILL GRIMOIRE • Python, Java, Godot',
      lofiOn: 'LO-FI RADIO • Playing ♪ (Click to Stop)',
      lofiOff: 'LO-FI RADIO • Play Chill Chords ♪',
      coffee: 'WARM COFFEE • +25 Energy ⚡',
      mascot: 'DESK COMPANION • Pet (+15 Mood ♥)',
      monitor: '[2] GODOT MONITOR • Projects & Playable Mini-Game!',
      tablet: '[4] PEN TABLET • Warisan Rasa Assets & Aseprite',
      phone: '[5] CONTACT • GitHub & Email',
      clipboard: '[6] CV CLIPBOARD • Quick Summary & Print PDF',
      clock: 'DESK CLOCK • Sync Local Time (Click)',
      lampOn: 'DESK LAMP • On (Click to Turn Off)',
      lampOff: 'DESK LAMP • Off (Click to Turn On)',
      poster: 'WALL POSTER • Click to Open Studio Shop',
    },
    modalMeta: {
      profile: {
        title: 'PINBOARD • PROFILE & DEV JOURNEY',
        subtitle: 'Character Sheet — 3rd Semester Informatics Engineering Student',
        dialogue:
          'Here is my profile pinboard! Check out my developer stats and learning journey from Semester 1 to Semester 3.',
      },
      projects: {
        title: 'GODOT WORKSTATION • PROJECTS & MINI-GAME',
        subtitle: 'Warisan Rasa, AETHERYA, JULLCOM, Python, Java OOP + Playable 2D Mini-Game',
        dialogue:
          'Dev monitor online! Browse my Godot, Python, Java & 3D projects — and try the built-in Playable Mini-Game tab!',
      },
      skills: {
        title: 'SKILL GRIMOIRE • TECH STACK & TREE',
        subtitle: 'Godot Engine • Python • Java • Aseprite • Computer Science Fundamentals',
        dialogue:
          'Here is my skill tree — spanning Godot GDScript, Aseprite pixel art, Java OOP, and Python algorithms!',
      },
      aseprite: {
        title: 'ASEPRITE STUDIO • GAME ASSETS & 16×16 CANVAS',
        subtitle: 'Real Warisan Rasa & AETHERYA Pixel Art Assets + Interactive Pixel Editor',
        dialogue:
          'Drawing tablet ready! Inspect real pixel art from Warisan Rasa & AETHERYA, or paint your own 16×16 sprite!',
      },
      contact: {
        title: 'RETRO COMMUNICATOR • CONTACT & COLLAB',
        subtitle: 'Open for Game Jams, indie collabs, Godot/Aseprite chats & opportunities',
        dialogue:
          'Signal online! Want to team up for a Game Jam or discuss a project? Reach out directly here!',
      },
      cv: {
        title: 'CV / QUICK VIEW • FARID ARRASYID',
        subtitle: 'Recruiter & Lecturer Friendly 1-Page Summary — Print / Save as PDF',
        dialogue:
          'Here is my concise 1-page CV view — ideal for quick scanning or saving a clean PDF copy!',
      },
      shop: {
        title: 'STUDIO SHOP • DESK DECOR & BADGES',
        subtitle: 'Unlock desk themes, companions & wall posters as you earn Exploration EXP',
        dialogue:
          'Welcome to Studio Shop! Earn EXP by completing quests to unlock new desk mats, mascots, and wall posters!',
      },
    },
    mobile: {
      quickExplore: 'Interactive Desk Stations',
      cozyActions: 'Cozy Simulation Actions',
      sipCoffee: 'Sip Coffee',
      petMascot: 'Pet Mascot',
      toggleLamp: 'Lamp',
      toggleLofi: 'Lo-Fi',
    },
    weatherMessages: {
      sunset: 'Warm Sunset mood! Golden afternoon light across the desk — ideal for pixel art in Aseprite.',
      night: 'Lo-Fi Midnight mode! Stars outside and desk lamp on for late-night Godot dev sessions.',
      rain: 'Gentle rain outside with soft rain audio... The coziest weather for coding & sipping warm coffee!',
    },
    clockSynced: (timeStr, moodName) =>
      `Desk clock synced to your local time (${timeStr}) → ${moodName} atmosphere!`,
  },
};
