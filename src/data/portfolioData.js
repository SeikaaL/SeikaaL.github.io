// ============================================================================
// KONFIGURASI UTAMA PORTOFOLIO — FARID ARRASYID
// ============================================================================

export const PROFILE = {
  name: 'Farid Arrasyid',
  handle: '@SeikaaL',
  role: 'Game Developer & Pixel Artist',
  status: 'Mahasiswa Teknik Informatika — Semester 3',
  university: 'Teknik Informatika (S1) • Semester 3',
  location: 'Indonesia',
  availability: 'Terbuka untuk Game Jam, Kolaborasi Indie & Proyek Game Dev',
  level: 3, // Merepresentasikan Semester 3!
  classTitle: 'Indie Game Developer',
  bio: 'Halo! Saya Farid Arrasyid, mahasiswa Teknik Informatika semester 3 yang antusias membangun dunia interaktif lewat kode dan pixel art. Saya aktif mengembangkan game di Godot Engine (seperti Warisan Rasa & AETHERYA), membangun sistem & tool dengan Python dan Java, serta membuat aset pixel art menggunakan Aseprite.',
  motto: '“Belajar struktur data di pagi hari, bikin game Nusantara & gambar pixel di malam hari.”',
  stats: [
    { label: 'Godot Engine & GDScript', value: 88, color: '#63b3ed' },
    { label: 'Python & Tooling', value: 85, color: '#f6d55c' },
    { label: 'Java & OOP', value: 78, color: '#f68b5c' },
    { label: 'Aseprite Pixel Art', value: 86, color: '#a78bfa' },
    { label: 'Game System Design', value: 84, color: '#68d391' },
  ],
  highlights: [
    { label: 'Semester', value: '3 (TI)' },
    { label: 'Engine Utama', value: 'Godot 4' },
    { label: 'Bahasa', value: 'Python & Java' },
    { label: 'Art Tool', value: 'Aseprite' },
  ],
  journey: [
    {
      period: 'Semester 1',
      title: 'Fondasi Algoritma & Python',
      tag: 'Foundation Quest',
      desc: 'Mempelajari dasar pemrograman, logika algoritma, dan struktur data menggunakan Python hingga membangun visualisasi graf rute peta Indonesia.',
      tools: ['Python', 'Algoritma', 'Graph BFS'],
    },
    {
      period: 'Semester 2',
      title: 'OOP Java & Eksplorasi Sistem Game',
      tag: 'OOP & Architecture',
      desc: 'Mendalami Pemrograman Berorientasi Objek (Java), pengembangan web interaktif (Coding Camp), serta mulai merancang sistem AI & arsitektur entitas game.',
      tools: ['Java', 'OOP', 'JavaScript', 'Roblox Luau'],
    },
    {
      period: 'Semester 3 (Sekarang)',
      title: 'Godot Engine, Aseprite & Rilis Game Indie',
      tag: 'Active Main Quest',
      desc: 'Merilis game 2D Pixel Art RPG Nusantara "Warisan Rasa" (Android, PC & Web) serta mengembangkan prototipe 2.5D MMORPG "AETHERYA" di Godot Engine dengan aset pixel art.',
      tools: ['Godot 4', 'GDScript', 'Aseprite', 'Game Design'],
    },
  ],
  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'faridarrasyd20@gmail.com',
      href: 'mailto:faridarrasyd20@gmail.com',
      badge: 'Direct Contact',
      color: '#f59e0b',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/SeikaaL',
      href: 'https://github.com/SeikaaL',
      badge: 'Profil & Repo',
      color: '#e2e8f0',
    },
    {
      id: 'warisan-rasa-repo',
      label: 'GitHub — Warisan Rasa',
      value: 'github.com/SeikaaL/WarisanRasa',
      href: 'https://github.com/SeikaaL/WarisanRasa',
      badge: 'Rilis Game v1.1.0',
      color: '#58d68d',
    },
  ],
};

// ============================================================================
// PROYEK ASLI FARID ARRASYID
// ============================================================================
export const PROJECTS = [
  {
    id: 'warisan-rasa',
    title: 'Warisan Rasa (v1.1.0)',
    subtitle: 'Game 2D Top-Down Pixel Art RPG Kuliner Nusantara',
    category: 'Godot',
    year: '2026 • Rilis Multi-Platform',
    status: 'Released v1.1.0',
    engine: 'Godot 4 + Aseprite',
    tags: ['Godot 4', 'GDScript', 'Pixel Art', 'Android/PC/Web'],
    accent: '#58d68d',
    spriteKey: 'potion',
    iconImage: 'assets/warisan-rasa/app_icon.png',
    galleryPreviews: [
      { label: 'Boot Splash', src: 'assets/warisan-rasa/boot_splash.png' },
      { label: 'Peta Dunia Pixel Art', src: 'assets/warisan-rasa/world_map_art.png' },
      { label: 'Arsitektur Desa', src: 'assets/warisan-rasa/village_architecture.png' },
    ],
    dishShowcase: [
      { name: 'Rendang', src: 'assets/warisan-rasa/dish_rendang.png' },
      { name: 'Nasi Goreng', src: 'assets/warisan-rasa/dish_nasi_goreng.png' },
      { name: 'Soto', src: 'assets/warisan-rasa/dish_soto.png' },
      { name: 'Pempek', src: 'assets/warisan-rasa/dish_pempek.png' },
      { name: 'Gudeg', src: 'assets/warisan-rasa/dish_gudeg.png' },
      { name: 'Seblak', src: 'assets/warisan-rasa/dish_seblak.png' },
      { name: 'Sate Ayam', src: 'assets/warisan-rasa/dish_sate_ayam.png' },
      { name: 'Wedang Jahe', src: 'assets/warisan-rasa/dish_wedang_jahe.png' },
    ],
    summary:
      'Game 2D Top-Down Pixel Art RPG bertema kuliner dan kehidupan desa Nusantara. Bantu Raka menghidupkan kembali warung Mbah Wati, menjelajahi 4 wilayah desa rimbun, memancing ikan hingga 2 kg+ Jumbo, mengulek bumbu di Cobek QTE, memasak 21 resep autentik Indonesia, hingga meramaikan Pasar Malam.',
    highlights: [
      '21 resep autentik Nusantara (Pempek, Gudeg, Coto Makassar, Seblak, Wedang Jahe Susu) + mini-game Ulek Cobek Bintang Emas (+30% harga jual).',
      'Sistem memancing berbasis berat + Buku Rekor Pancing, 4 peta desa dengan peta dunia True Pixel Art, event Pasar Malam & tamu VIP.',
      'Rilis lintas platform (Android .APK, PC Windows .ZIP, & Web Port) lengkap dengan Auto-Updater in-game & verifikasi SHA-256.',
    ],
    codeSnippet: `# cooking_manager.gd (Warisan Rasa)
extends Node

signal dish_cooked(recipe_id: String, dish_item_id: String, quality: String, sell_value: int)
signal reputation_changed(star_rating: float)

const RAINY_SURGE_RECIPES := [
    "soto_ayam", "rawon_daging", "coto_makassar",
    "seblak_pedas", "wedang_jahe_susu"
]
var warung_reputation: float = 10.0  # 1.0★ .. 5.0★`,
    repoUrl: 'https://github.com/SeikaaL/WarisanRasa',
    liveUrl: 'https://seikaal.github.io/WarisanRasa/',
    demoUrl: '#play-demo',
  },
  {
    id: 'aetherya',
    title: 'AETHERYA (v0.7.0)',
    subtitle: 'Prototipe Top-Down 2.5D Pixel Art Fantasy MMORPG',
    category: 'Godot',
    year: '2026 • Active Dev',
    status: 'Prototype v0.7.0',
    engine: 'Godot 4 + Pixel Art',
    tags: ['Godot 4', 'GDScript', '8-Dir Modular Rig', 'MMORPG'],
    accent: '#58a6df',
    spriteKey: 'knight',
    summary:
      'Prototipe Fantasy MMORPG 2.5D pixel art detail (sel 128×128 px) dengan Character Creator bergaya PC MMORPG, 4 kelas playable (Archer, Knight, Mage, Assassin), serta sistem modular equipment 8-arah dengan 27 channel rendering.',
    highlights: [
      'Arsitektur Direction-Aware Layer Sorting (27 render channels & tabel urutan 8 arah otomatis dengan swap L/R).',
      '4 kelas karakter lengkap (Archer, Knight, Mage, Assassin) dengan aturan konflik slot senjata (1H/2H, Quiver, Dual Daggers).',
      'Sinkronisasi tampilan karakter hemat bandwidth (delta-update ~6 byte per slot) & penyimpanan profil JSON terstruktur.',
    ],
    codeSnippet: `# layer_order.gd (AETHERYA)
class_name LayerOrder
extends RefCounted
## Direction-aware 27-channel draw order tables.

const C := CharacterConfig.Channel
const L_STACK := [C.ARM_L, C.SLEEVE_L, C.GLOVE_L, C.ITEM_L]
const R_STACK := [C.ARM_R, C.SLEEVE_R, C.GLOVE_R, C.ITEM_R]`,
    repoUrl: 'https://github.com/SeikaaL',
    demoUrl: '#open-aseprite',
  },
  {
    id: 'jullcom-blind-warden',
    title: 'JULLCOM: The Blind Warden',
    subtitle: '3D Horror NPC AI, Rig R15 & Python Pipeline (Pak Suroso)',
    category: 'Roblox / 3D',
    year: '2026 • Completed',
    status: 'Validated 26/26',
    engine: 'Roblox Luau + Python + Blender',
    tags: ['Python Tooling', 'Luau AI', 'Roblox R15', '3D Blender'],
    accent: '#a78bfa',
    spriteKey: 'sword',
    summary:
      'Produksi karakter NPC 3D horor "Pak Suroso" untuk proyek JULLCOM: Midnight Courier — menggabungkan rig R15 (36 Motor6D), 9 animasi KeyframeSequence, AI pendeteksi suara server-side, dan pipeline generator & validator otomatis berbasis Python.',
    highlights: [
      '9 state animasi & perilaku AI lengkap: Idle, Listening, HeadTilting, PatrolWalk, Investigation, Alert, Chasing, Searching, ReturnToPatrol.',
      'Sistem AI akustik server-side (BlindWardenController.server.lua) + efek senter berkedip dinamis (FlashlightFlicker).',
      'Pipeline Python untuk procedural rig builder, ekspor model .rbxmx & referensi Blender .obj, hingga validasi otomatis 26/26 checks passed.',
    ],
    codeSnippet: `# JULLCOM Asset Pipeline (Python CLI)
python tools/export_assets.py     # Build R15 rig + 9 animations (.rbxmx)
python tools/validate.py          # Automated check: 26/26 PASSED
python tools/render_showcase.py   # Turnaround & 9-pose render sheet`,
    repoUrl: 'https://github.com/SeikaaL',
    demoUrl: null,
  },
  {
    id: 'maps-graph-python',
    title: 'Maps Graph Pathfinder',
    subtitle: 'Aplikasi Pencarian Rute Kota Indonesia dengan Graph BFS',
    category: 'Python',
    year: '2025–2026 • Kuliah TI',
    status: 'Completed',
    engine: 'Python + PyQt6',
    tags: ['Python', 'PyQt6', 'Graph BFS', 'Struktur Data'],
    accent: '#f5c542',
    spriteKey: 'slime',
    summary:
      'Aplikasi desktop berbasis Python dan PyQt6 untuk mencari serta memvisualisasikan jalur perjalanan antar-kota di Indonesia (Banda Aceh hingga Surabaya) menggunakan struktur data Graph dan algoritma Breadth-First Search (BFS).',
    highlights: [
      'Representasi graf berbobot jarak antar-kota utama di Sumatra & Jawa lengkap dengan koordinat lintang/bujur nyata.',
      'Implementasi algoritma BFS berbasis queue untuk menemukan jalur kota beserta kalkulasi jarak total dan pilihan kendaraan.',
      'Integrasi antarmuka PyQt6 dengan QWebEngineView untuk menampilkan visualisasi peta interaktif.',
    ],
    codeSnippet: `# maps_graph.py
def bfs(graph, start, end):
    queue = deque([(start, [start], 0)])
    visited = {start}
    while queue:
        node, path, distance = queue.popleft()
        if node == end:
            return distance, path
        for neighbor, weight in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor], distance + weight))`,
    repoUrl: 'https://github.com/SeikaaL',
    demoUrl: null,
  },
  {
    id: 'codingcamp-web',
    title: 'Coding Camp Web Project',
    subtitle: 'Proyek Aplikasi Web Interaktif (HTML, CSS & JavaScript)',
    category: 'Web',
    year: '2026 • Coding Camp',
    status: 'Published on GitHub',
    engine: 'HTML / CSS / JS',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Web Dev'],
    accent: '#f472b6',
    spriteKey: 'godotBot',
    summary:
      'Proyek web interaktif yang dikembangkan dalam program Coding Camp 2026 dan dipublikasikan di GitHub untuk melatih struktur halaman web modern, styling responsif, serta interaksi DOM menggunakan JavaScript murni.',
    highlights: [
      'Struktur proyek bersih terpisah antara markup HTML, stylesheet CSS, dan logika JavaScript.',
      'Melatih praktik pengelolaan kode dengan Git & publikasi repositori terbuka di GitHub.',
      'Fondasi penting untuk mendukung Web Port & portal web game seperti halaman rilis Warisan Rasa.',
    ],
    codeSnippet: `// GitHub Repository
// https://github.com/SeikaaL/CodingCamp-04-26-2026-Farid-Arrasyid
// Stack: HTML5 + CSS3 + Vanilla JavaScript`,
    repoUrl: 'https://github.com/SeikaaL/CodingCamp-04-26-2026-Farid-Arrasyid',
    demoUrl: null,
  },
];

// ============================================================================
// SKILL TREE / TECH GRIMOIRE
// ============================================================================
export const SKILL_BRANCHES = [
  {
    id: 'godot',
    title: 'Godot Engine',
    subtitle: 'Core Game Engine',
    color: '#478cbf',
    level: 'Lv. 4 • Active Focus',
    description:
      'Engine utama untuk membangun game 2D & 2.5D seperti Warisan Rasa (Android/PC/Web) dan prototipe MMORPG AETHERYA dengan arsitektur autoload & scene modular.',
    nodes: [
      {
        name: 'GDScript, Signals & Autoloads',
        level: 88,
        summary: 'Membangun sistem cooking, economy, quest, weather, hingga save/load & auto-updater in-game.',
      },
      {
        name: 'Scene Tree, 2D & 2.5D Systems',
        level: 85,
        summary: 'CharacterBody2D, TileMap, 8-direction modular character layer sorting, dan UI Control responsif.',
      },
      {
        name: 'Multi-Platform Export',
        level: 82,
        summary: 'Export & distribusi build Android (.APK), PC Windows (.ZIP), hingga Web Port dari Godot.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Python & Java',
    subtitle: 'Programming Languages',
    color: '#f5c542',
    level: 'Lv. 4 • Strong Core',
    description:
      'Dua bahasa utama dari kuliah Teknik Informatika dan eksplorasi proyek untuk struktur data, GUI desktop, otomasi pipeline aset 3D, dan arsitektur OOP.',
    nodes: [
      {
        name: 'Python (Algorithms, GUI & Tooling)',
        level: 86,
        summary: 'Implementasi Graph BFS + PyQt6 di Maps Graph Pathfinder serta otomasi export/validasi aset di JULLCOM.',
      },
      {
        name: 'Java (OOP & Architecture)',
        level: 80,
        summary: 'Class design, Inheritance, Polymorphism, Interface, dan struktur koleksi untuk logika sistem terstruktur.',
      },
      {
        name: 'Scripting Lintas Engine (GDScript & Luau)',
        level: 82,
        summary: 'Mudah beradaptasi lintas bahasa pemrograman game termasuk GDScript (Godot) dan Luau (Roblox Studio).',
      },
    ],
  },
  {
    id: 'aseprite',
    title: 'Aseprite & Game Art',
    subtitle: 'Visual Asset Pipeline',
    color: '#a78bfa',
    level: 'Lv. 4 • Creative Craft',
    description:
      'Membuat aset pixel art sendiri — mulai dari karakter, ikon item, makanan Nusantara, hingga tileset — sehingga siap produksi untuk game indie.',
    nodes: [
      {
        name: 'Character & Props Sprite',
        level: 88,
        summary: 'Menggambar karakter, ikon inventori, senjata, ramuan, serta elemen lingkungan pixel art.',
      },
      {
        name: 'Frame-by-Frame Animation',
        level: 84,
        summary: 'Animasi idle, walk cycle, squash & stretch, hingga sprite sheet siap pakai di Godot Engine.',
      },
      {
        name: 'Tileset & Cozy Color Palette',
        level: 82,
        summary: 'Pemilihan palet warna hangat dan rapi untuk atmosfer game RPG yang nyaman dimainkan.',
      },
    ],
  },
  {
    id: 'informatics',
    title: 'Teknik Informatika (Sem 3)',
    subtitle: 'CS Fundamentals',
    color: '#52c48c',
    level: 'Lv. 3 • On Progress',
    description:
      'Bekal ilmu komputer dari perkuliahan yang langsung diaplikasikan ke proyek nyata: struktur data graf, AI state machine, manajemen data JSON, dan Git.',
    nodes: [
      {
        name: 'Algoritma & Struktur Data',
        level: 84,
        summary: 'Graph, BFS, Queue, Array/Dictionary, hingga optimasi penyimpanan state game & profil pemain.',
      },
      {
        name: 'Matematika & Fisika Game Dasar',
        level: 78,
        summary: 'Vektor 2D, koordinat peta, deteksi tumbukan (AABB/Hitbox), dan simulasi gerak karakter.',
      },
      {
        name: 'Git, GitHub & Release Workflow',
        level: 82,
        summary: 'Mengelola repositori proyek, dokumentasi desain game, dan rilis versi build di GitHub Releases.',
      },
    ],
  },
];

// ============================================================================
// PIXEL ART MATRICES (16x16) — DIRENDER TAJAM VIA CANVAS UNTUK ASEPRITE STUDIO
// ============================================================================
export const PIXEL_PALETTE = {
  '.': null,
  k: '#1c1624',
  w: '#fff9eb',
  g: '#4ade80',
  G: '#22c55e',
  d: '#15803d',
  p: '#f472b6',
  P: '#db2777',
  r: '#ef4444',
  R: '#991b1b',
  b: '#60a5fa',
  B: '#2563eb',
  c: '#a5f3fc',
  y: '#fde047',
  Y: '#ca8a04',
  o: '#fb923c',
  s: '#cbd5e1',
  S: '#64748b',
  m: '#92400e',
  M: '#5c2808',
  f: '#fed7aa',
  v: '#a78bfa',
  V: '#6d28d9',
};

export const PIXEL_SPRITES = {
  slime: {
    id: 'slime',
    name: 'Piko the Cozy Slime',
    size: '16×16 px',
    tool: 'Aseprite • 2 Frames',
    category: 'Character / Mascot',
    description:
      'Maskot slime hijau dengan animasi squash-and-stretch lembut — teman setia di meja dev saat ngoding Godot & Python!',
    frames: [
      [
        '................',
        '................',
        '................',
        '.....kkkkkk.....',
        '...kkggggggkk...',
        '..kggwwggggGGk..',
        '.kggwgggggggGGk.',
        '.kggggggggggGGk.',
        'kgggkggggkgggGGk',
        'kgggkggggkgggGGk',
        'kggpggggggpggGGk',
        'kGGGGGGGGGGGGddk',
        '.kGGddddddddddk.',
        '..kkkkkkkkkkkk..',
        '................',
        '................',
      ],
      [
        '................',
        '................',
        '................',
        '................',
        '....kkkkkkkk....',
        '..kkggggggggkk..',
        '.kggwwggggggGGk.',
        'kggwgggggggggGGk',
        'kgggkggggkggggGk',
        'kgggkggggkggggGk',
        'kggpggggggpgggGk',
        'kGGGGGGGGGGGGddk',
        'kGGdddddddddddk.',
        '.kkkkkkkkkkkkk..',
        '................',
        '................',
      ],
    ],
  },
  knight: {
    id: 'knight',
    name: 'Aetherya Knight Sprite',
    size: '16×16 px',
    tool: 'Aseprite • 2 Frames',
    category: 'Hero Sprite',
    description:
      'Miniatur sprite kelas Knight dengan helm baja dan jubah biru yang terinspirasi dari proyek MMORPG AETHERYA.',
    frames: [
      [
        '......kkkk......',
        '.....kBBBBk.....',
        '....kssssssk....',
        '...ksswwssssk...',
        '...ksskkkkssk...',
        '...kfkfkkfkfk...',
        '....kffffffk....',
        '...kkbbbbbbkk...',
        '..kBBbBBBBbBBk..',
        '..kBbkBBBBkbBk..',
        '..kfkkyyyykfk...',
        '...kkBBBBBBkk...',
        '....kSSkkSSk....',
        '....kmmkkmmk....',
        '....kkk..kkk....',
        '................',
      ],
      [
        '................',
        '......kkkk......',
        '.....kBBBBk.....',
        '....kssssssk....',
        '...ksswwssssk...',
        '...ksskkkkssk...',
        '...kfkfkkfkfk...',
        '....kffffffk....',
        '...kkbbbbbbkk...',
        '..kBBbBBBBbBBk..',
        '..kfkkBBBBkkfk..',
        '...kkyyyyyykk...',
        '...kSSk..kSSk...',
        '...kmmk..kmmk...',
        '...kkk....kkk...',
        '................',
      ],
    ],
  },
  potion: {
    id: 'potion',
    name: 'Elixir & Jamu Warung',
    size: '16×16 px',
    tool: 'Aseprite • 2 Frames',
    category: 'RPG Item Icon',
    description:
      'Ikon item minuman/ramuan bergaya RPG dengan animasi kilau 2-frame untuk inventori game cozy.',
    frames: [
      [
        '......kkkk......',
        '.....kmmmmk.....',
        '.....kMmmmM.....',
        '......kssk......',
        '.....ksswsk.....',
        '....kscwwcsk....',
        '...kskppppksk...',
        '..kskppwwppksk..',
        '..kskpPpppPksk..',
        '..kskPPPPPPksk..',
        '..kskPPPPPPksk..',
        '...kskPPPPksk...',
        '....kskkkksk....',
        '.....kkkkkk.....',
        '................',
        '................',
      ],
      [
        '......kkkk..c...',
        '.....kmmmmk.....',
        '.....kMmmmM.....',
        '......kssk......',
        '.....ksswsk.....',
        '....kscwwcsk....',
        '...kskppppksk...',
        '..kskpwwpppksk..',
        '..kskpppPppksk..',
        '..kskPPPPPPksk..',
        '..kskPPPPPPksk..',
        '...kskPPPPksk...',
        '....kskkkksk....',
        '.....kkkkkk.....',
        '................',
        '................',
      ],
    ],
  },
  sword: {
    id: 'sword',
    name: 'Starlight Blade',
    size: '16×16 px',
    tool: 'Aseprite • 2 Frames',
    category: 'Weapon Asset',
    description:
      'Pedang pixel dengan hue-shifting baja biru dan gagang emas — cocok untuk aset senjata RPG di Godot.',
    frames: [
      [
        '............kkk.',
        '...........kwwsk',
        '..........kwwssk',
        '.........kwwssSk',
        '........kwwssSk.',
        '.......kwwssSk..',
        '......kwwssSk...',
        '...kk.kwssSk....',
        '..kyyk.ksSk.....',
        '...kyykkSk......',
        '....kYyyk.......',
        '...kmmkYyk......',
        '..kmMmk.kyk.....',
        '..kyyk...kk.....',
        '..kkk...........',
        '................',
      ],
      [
        '............kkk.',
        '...........kccsk',
        '..........kwwssk',
        '.........kwwssSk',
        '........kccssSk.',
        '.......kwwssSk..',
        '......kwwssSk...',
        '...kk.kwssSk....',
        '..kyyk.ksSk.....',
        '...kyykkSk......',
        '....kYyyk.......',
        '...kmmkYyk......',
        '..kmMmk.kyk.....',
        '..kyyk...kk.....',
        '..kkk...........',
        '................',
      ],
    ],
  },
  godotBot: {
    id: 'godotBot',
    name: 'Cozy Dev Bot',
    size: '16×16 px',
    tool: 'Aseprite • 2 Frames',
    category: 'Engine Mascot',
    description:
      'Ikon robot kecil yang mewakili semangat ngoding open-source dengan Godot Engine.',
    frames: [
      [
        '................',
        '...kk..kk..kk...',
        '..kbbkkbbkkbbk..',
        '..kbbbbbbbbbbk..',
        '.kbbwbbbbbbbbbk.',
        '.kbbbbbbbbbbbbk.',
        '.kbbkwwkkwwkbbk.',
        '.kbbkwBkkwBkbbk.',
        '.kbbbbbbbbbbbbk.',
        '.kbbkwwwwwwkbbk.',
        '..kbbkBBBBkbbk..',
        '..kbbbbbbbbbbk..',
        '...kBBBBBBBBk...',
        '....kkkkkkkk....',
        '................',
        '................',
      ],
      [
        '................',
        '................',
        '...kk..kk..kk...',
        '..kbbkkbbkkbbk..',
        '..kbbbbbbbbbbk..',
        '.kbbwbbbbbbbbbk.',
        '.kbbbbbbbbbbbbk.',
        '.kbbkwwkkwwkbbk.',
        '.kbbkwBkkwBkbbk.',
        '.kbbbbbbbbbbbbk.',
        '.kbbkwwwwwwkbbk.',
        '..kbbkkBBBBkkbbk',
        '..kbbbbbbbbbbk..',
        '...kBBBBBBBBk...',
        '....kkkkkkkk....',
        '................',
      ],
    ],
  },
};

// ============================================================================
// SISTEM QUEST SIMULASI
// ============================================================================
export const INITIAL_QUESTS = [
  {
    id: 'inspect_profile',
    title: 'Baca Papan Pinboard',
    desc: 'Kenalan dengan profil Farid Arrasyid (TI Sem 3)',
    xp: 20,
    targetApp: 'profile',
  },
  {
    id: 'inspect_projects',
    title: 'Nyalakan Monitor PC',
    desc: 'Lihat Warisan Rasa, AETHERYA, JULLCOM & proyek lainnya',
    xp: 25,
    targetApp: 'projects',
  },
  {
    id: 'inspect_skills',
    title: 'Buka Grimoire Skill',
    desc: 'Cek Skill Tree Godot, Python, Java & Aseprite',
    xp: 20,
    targetApp: 'skills',
  },
  {
    id: 'try_aseprite',
    title: 'Eksplorasi Aseprite Tablet',
    desc: 'Lihat galeri sprite atau gambar pixel art 16×16',
    xp: 25,
    targetApp: 'aseprite',
  },
  {
    id: 'open_contact',
    title: 'Cek Retro Communicator',
    desc: 'Lihat GitHub SeikaaL & Email Farid',
    xp: 20,
    targetApp: 'contact',
  },
  {
    id: 'cozy_vibe',
    title: 'Cozy Ritual!',
    desc: 'Seruput kopi, elus Piko, atau putar Lo-Fi',
    xp: 15,
    targetApp: null,
  },
];

// ============================================================================
// DIALOG KARAKTER & STICKY QUOTES
// ============================================================================
export const DEV_QUOTES = [
  'Halo! Selamat datang di meja dev Farid Arrasyid. Klik monitor PC untuk lihat Warisan Rasa, AETHERYA, JULLCOM, dan proyek lainnya!',
  'Lagi seru-serunya semester 3 Teknik Informatika — kuliah Struktur Data & OOP sambil ngembangin game di Godot Engine!',
  'Cek Monitor PC ya: di sana ada cuplikan kode asli proyekku plus Playable Mini-Game 2D yang bisa langsung kamu mainkan!',
  'Tips simulasi: Kalau Energi mulai turun, klik cangkir kopi hangat di meja ya. Jangan lupa elus Piko si Slime!',
  'Coba klik jendela di kiri atas untuk ganti suasana dari Sore Hangat → Malam Lo-Fi → Hujan Rintik!',
];

export const SLIME_LINES = [
  'Bloop! Piko senang dielus! (+15 Mood)',
  'Squish~ Sudah cobain game Warisan Rasa v1.1.0 buatan Farid di GitHub SeikaaL belum?',
  'Bloop bloop! Piko dibuat bergaya Aseprite 16×16 px lho!',
  'Piko menyemangatimu! Semangat terus ngoding Godot, Python, dan Java!',
];

// ============================================================================
// KOLEKSI ASET ASLI GAME WARISAN RASA (24 FILE PIXEL ART)
// ============================================================================
export const WARISAN_RASA_ASSETS = [
  // UI & Branding
  {
    id: 'wr-boot-splash',
    name: 'Warisan Rasa — Boot Splash',
    category: 'UI & Branding',
    src: 'assets/warisan-rasa/boot_splash.png',
    dimensions: '960×540 px',
    description: 'Layar pembuka resmi game Warisan Rasa dengan tipografi pixel emas hangat dan ikon mangkuk Nusantara.',
  },
  {
    id: 'wr-title-logo',
    name: 'Title Logo Pixel Art',
    category: 'UI & Branding',
    src: 'assets/warisan-rasa/title_logo.png',
    dimensions: '320×80 px',
    description: 'Logo utama bergaya pixel art untuk menu awal dan portal web Warisan Rasa.',
  },
  {
    id: 'wr-app-icon',
    name: 'App Icon Warisan Rasa',
    category: 'UI & Branding',
    src: 'assets/warisan-rasa/app_icon.png',
    dimensions: '256×256 px',
    description: 'Ikon aplikasi resmi untuk build Android (.APK) dan Windows (.ZIP) Warisan Rasa.',
  },

  // Dunia & Bangunan
  {
    id: 'wr-world-map',
    name: 'Peta Dunia True Pixel Art',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/world_map_art.png',
    dimensions: '320×200 px',
    description: 'Peta keseluruhan 4 wilayah Warisan Rasa: hutan, desa & warung, sawah & dermaga pancing, hingga air terjun dataran tinggi.',
  },
  {
    id: 'wr-village-arch',
    name: 'Arsitektur Desa & Warung',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/village_architecture.png',
    dimensions: '320×160 px',
    description: 'Sprite sheet bangunan kampung Nusantara, warung Mbah Wati, atap genteng, dan elemen lingkungan desa.',
  },
  {
    id: 'wr-extra-buildings',
    name: 'Pos Ronda & Lumbung Padi (v1.1.0)',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/extra_buildings_v110.png',
    dimensions: '192×80 px',
    description: 'Tambahan bangunan desa Nusantara pada update v1.1.0 seperti Pos Ronda, Lumbung Padi, dan saung.',
  },
  {
    id: 'wr-trees',
    name: '5 Variasi Pohon Pixel (v1.1.0)',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/trees_v110.png',
    dimensions: '256×80 px',
    description: 'Koleksi 5 variasi pohon pixel art (besar, sedang, kecil, tumbang, tunggul) agar 4 map desa terasa lebih rimbun.',
  },

  // Karakter & Hewan
  {
    id: 'wr-raka-portraits',
    name: 'Potret Ekspresi Raka (Protagonis)',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/protagonist_portraits.png',
    dimensions: '896×128 px (7 Frame)',
    frameCount: 7,
    frameWidth: 128,
    frameHeight: 128,
    frameLabels: ['Netral', 'Senang', 'Sedih', 'Marah', 'Kaget', 'Malu', 'Berpikir'],
    description: 'Sprite sheet 7 ekspresi dialog tokoh utama Raka (128×128 px per frame) untuk sistem cerita & percakapan NPC.',
  },
  {
    id: 'wr-mbah-portraits',
    name: 'Potret Ekspresi Mbah Wati',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/grandmother_portraits.png',
    dimensions: '896×128 px (7 Frame)',
    frameCount: 7,
    frameWidth: 128,
    frameHeight: 128,
    frameLabels: ['Netral', 'Senang', 'Sedih', 'Marah', 'Kaget', 'Malu', 'Berpikir'],
    description: 'Sprite sheet 7 ekspresi nenek Mbah Wati (128×128 px per frame) pemilik warisan resep Nusantara.',
  },
  {
    id: 'wr-pets',
    name: 'Hewan Peliharaan Desa',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/village_pets.png',
    dimensions: '128×64 px',
    description: 'Sprite sheet hewan peliharaan desa yang menghidupkan suasana sekitar warung.',
  },
  {
    id: 'wr-deer',
    name: 'Rusa Hutan (Sprite Sheet)',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/animal_deer.png',
    dimensions: '288×192 px',
    description: 'Sprite sheet animasi satwa rusa untuk area hutan Warisan Rasa.',
  },
  {
    id: 'wr-rabbit',
    name: 'Kelinci Desa (Sprite Sheet)',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/animal_rabbit.png',
    dimensions: '192×128 px',
    description: 'Sprite sheet animasi kelinci liar yang berkeliaran di pinggiran desa dan kebun.',
  },

  // Kuliner Nusantara (12 Hidangan Asli!)
  {
    id: 'wr-dish-rendang',
    name: 'Rendang Daging',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_rendang.png',
    dimensions: '64×64 px',
    description: 'Ikon hidangan Rendang khas Minang beralas daun pisang dengan animasi uap hangat.',
  },
  {
    id: 'wr-dish-nasgor',
    name: 'Nasi Goreng Kampung',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_nasi_goreng.png',
    dimensions: '64×64 px',
    description: 'Menu pembuka andalan Warung Mbah Wati — Nasi Goreng Kampung lengkap dengan telur & acar.',
  },
  {
    id: 'wr-dish-soto',
    name: 'Soto Ayam Hangat',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_soto.png',
    dimensions: '64×64 px',
    description: 'Hidangan berkuah kuning favorit pelanggan saat cuaca hujan di desa.',
  },
  {
    id: 'wr-dish-sate',
    name: 'Sate Ayam Madura',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_sate_ayam.png',
    dimensions: '48×48 px',
    description: 'Tusukan sate ayam dengan bumbu kacang untuk menu favorit cuaca cerah & Pasar Malam.',
  },
  {
    id: 'wr-dish-bakso',
    name: 'Bakso Kampung',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_bakso.png',
    dimensions: '48×48 px',
    description: 'Semangkuk bakso hangat berkuah gurih, salah satu resep favorit pelanggan saat hari hujan.',
  },
  {
    id: 'wr-dish-rawon',
    name: 'Rawon Daging',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_rawon.png',
    dimensions: '64×64 px',
    description: 'Sup daging berkuah kluwek khas Jawa Timur dengan detail pixel kuah pekat dan tauge.',
  },
  {
    id: 'wr-dish-pempek',
    name: 'Pempek Palembang',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_pempek.png',
    dimensions: '64×64 px',
    description: 'Resep Nusantara v1.1.0 — Pempek Palembang disajikan bersama kuah cuko dan potongan timun.',
  },
  {
    id: 'wr-dish-gudeg',
    name: 'Gudeg Jogja',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_gudeg.png',
    dimensions: '64×64 px',
    description: 'Resep Nusantara v1.1.0 — Gudeg manis khas Yogyakarta lengkap dengan krecek dan telur.',
  },
  {
    id: 'wr-dish-coto',
    name: 'Coto Makassar',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_coto.png',
    dimensions: '64×64 px',
    description: 'Resep Nusantara v1.1.0 — Coto Makassar berkuah rempah kaya rasa dari Sulawesi Selatan.',
  },
  {
    id: 'wr-dish-seblak',
    name: 'Seblak Pedas',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_seblak.png',
    dimensions: '64×64 px',
    description: 'Resep Nusantara v1.1.0 — Seblak pedas khas Sunda yang laris manis saat malam & hujan.',
  },
  {
    id: 'wr-dish-wedang',
    name: 'Wedang Jahe Susu',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_wedang_jahe.png',
    dimensions: '64×64 px',
    description: 'Minuman tradisional penghangat tubuh yang memberi combo tip saat dipasangkan dengan makanan utama.',
  },
  {
    id: 'wr-dish-cendol',
    name: 'Es Cendol Segar',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_cendol.png',
    dimensions: '48×48 px',
    description: 'Minuman dingin favorit pelanggan saat siang terik dengan warna hijau pandan dan gula aren.',
  },
];
