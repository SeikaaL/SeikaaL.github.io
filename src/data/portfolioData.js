// ============================================================================
// KONFIGURASI UTAMA PORTOFOLIO DWIBAHASA (ID / EN) — FARID ARRASYID
// ============================================================================

export const PROFILE = {
  name: 'Farid Arrasyid',
  handle: '@SeikaaL',
  role: {
    id: 'Game Developer & Pixel Artist',
    en: 'Game Developer & Pixel Artist',
  },
  status: {
    id: 'Mahasiswa Teknik Informatika — Semester 3',
    en: 'Informatics Engineering Student — 3rd Semester',
  },
  university: {
    id: 'Teknik Informatika (S1) • Semester 3',
    en: 'B.Sc. Informatics Engineering • Semester 3',
  },
  location: 'Indonesia',
  availability: {
    id: 'Terbuka untuk Game Jam, Kolaborasi Indie & Proyek Game Dev',
    en: 'Open for Game Jams, Indie Collaborations & Game Dev Projects',
  },
  level: 3,
  classTitle: 'Indie Game Developer',
  bio: {
    id: 'Halo! Saya Farid Arrasyid, mahasiswa Teknik Informatika semester 3 yang antusias membangun dunia interaktif lewat kode dan pixel art. Saya aktif mengembangkan game di Godot Engine (seperti Warisan Rasa & AETHERYA), membangun sistem & tool dengan Python dan Java, serta membuat aset pixel art menggunakan Aseprite.',
    en: 'Hi! I am Farid Arrasyid, a 3rd-semester Informatics Engineering student passionate about crafting interactive worlds through code and pixel art. I actively develop games in Godot Engine (including Warisan Rasa & AETHERYA), build tools and OOP architectures with Python and Java, and illustrate pixel art assets in Aseprite.',
  },
  motto: {
    id: '“Belajar struktur data di pagi hari, bikin game Nusantara & gambar pixel di malam hari.”',
    en: '“Studying data structures by day, building Nusantara games & pixel art by night.”',
  },
  stats: [
    { label: { id: 'Godot Engine & GDScript', en: 'Godot Engine & GDScript' }, value: 88, color: '#63b3ed' },
    { label: { id: 'Python & Tooling', en: 'Python & Tooling' }, value: 85, color: '#f6d55c' },
    { label: { id: 'Java & OOP', en: 'Java & OOP' }, value: 78, color: '#f68b5c' },
    { label: { id: 'Aseprite Pixel Art', en: 'Aseprite Pixel Art' }, value: 86, color: '#a78bfa' },
    { label: { id: 'Game System Design', en: 'Game System Design' }, value: 84, color: '#68d391' },
  ],
  highlights: [
    { label: { id: 'Semester', en: 'Semester' }, value: { id: '3 (TI)', en: '3rd (CS)' } },
    { label: { id: 'Engine Utama', en: 'Main Engine' }, value: 'Godot 4' },
    { label: { id: 'Bahasa', en: 'Languages' }, value: 'Python & Java' },
    { label: { id: 'Art Tool', en: 'Art Tool' }, value: 'Aseprite' },
  ],
  journey: [
    {
      period: { id: 'Semester 1', en: 'Semester 1' },
      title: { id: 'Fondasi Algoritma & Python', en: 'Algorithms & Python Foundations' },
      tag: 'Foundation Quest',
      desc: {
        id: 'Mempelajari dasar pemrograman, logika algoritma, dan struktur data menggunakan Python hingga membangun visualisasi graf rute peta Indonesia.',
        en: 'Mastered programming fundamentals, algorithmic logic, and data structures in Python — including an interactive Indonesian city route graph visualizer.',
      },
      tools: ['Python', 'Algorithms', 'Graph BFS'],
    },
    {
      period: { id: 'Semester 2', en: 'Semester 2' },
      title: { id: 'OOP Java & Eksplorasi Sistem Game', en: 'Java OOP & Game Systems Exploration' },
      tag: 'OOP & Architecture',
      desc: {
        id: 'Mendalami Pemrograman Berorientasi Objek (Java), pengembangan web interaktif (Coding Camp), serta merancang sistem AI & arsitektur entitas game.',
        en: 'Deepened Object-Oriented Programming in Java, interactive web development (Coding Camp), and modular entity & AI state-machine design.',
      },
      tools: ['Java', 'OOP', 'JavaScript', 'Roblox Luau'],
    },
    {
      period: { id: 'Semester 3 (Sekarang)', en: 'Semester 3 (Current)' },
      title: { id: 'Godot Engine, Aseprite & Rilis Game Indie', en: 'Godot Engine, Aseprite & Indie Game Release' },
      tag: 'Active Main Quest',
      desc: {
        id: 'Merilis game 2D Pixel Art RPG Nusantara "Warisan Rasa" (Android, PC & Web) serta mengembangkan prototipe 2.5D MMORPG "AETHERYA" di Godot Engine.',
        en: 'Shipped the 2D Pixel Art Indonesian culinary RPG "Warisan Rasa" (Android, PC & Web) and architected the 2.5D MMORPG prototype "AETHERYA" in Godot 4.',
      },
      tools: ['Godot 4', 'GDScript', 'Aseprite', 'Game Design'],
    },
  ],
  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'faridarrasyd20@gmail.com',
      href: 'mailto:faridarrasyd20@gmail.com',
      badge: { id: 'Kontak Langsung', en: 'Direct Contact' },
      color: '#f59e0b',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/SeikaaL',
      href: 'https://github.com/SeikaaL',
      badge: { id: 'Profil & Repo', en: 'Profile & Repos' },
      color: '#e2e8f0',
    },
    {
      id: 'warisan-rasa-repo',
      label: 'GitHub — Warisan Rasa',
      value: 'github.com/SeikaaL/WarisanRasa',
      href: 'https://github.com/SeikaaL/WarisanRasa',
      badge: { id: 'Rilis Game v1.1.0', en: 'Game Release v1.1.0' },
      color: '#58d68d',
    },
  ],
};

// ============================================================================
// PROYEK ASLI FARID ARRASYID (DENGAN PREVIEW VISUAL LENGKAP + BUKTI JAVA OOP)
// ============================================================================
export const PROJECTS = [
  {
    id: 'warisan-rasa',
    title: 'Warisan Rasa (v1.1.0)',
    subtitle: {
      id: 'Game 2D Top-Down Pixel Art RPG Kuliner Nusantara',
      en: '2D Top-Down Pixel Art Indonesian Culinary & Village Life RPG',
    },
    category: 'Godot',
    year: '2026 • Multi-Platform Release',
    status: 'Released v1.1.0',
    engine: 'Godot 4 + Aseprite',
    tags: ['Godot 4', 'GDScript', 'Pixel Art', 'Android/PC/Web'],
    accent: '#58d68d',
    spriteKey: 'potion',
    iconImage: 'assets/warisan-rasa/app_icon.png',
    galleryPreviews: [
      { label: { id: 'Boot Splash', en: 'Boot Splash' }, src: 'assets/warisan-rasa/boot_splash.png', pixelated: true },
      { label: { id: 'Peta Dunia', en: 'World Map' }, src: 'assets/warisan-rasa/world_map_art.png', pixelated: true },
      { label: { id: 'Arsitektur Desa', en: 'Village Art' }, src: 'assets/warisan-rasa/village_architecture.png', pixelated: true },
    ],
    miniIconsLabel: { id: 'Aset Kuliner:', en: 'Dish Sprites:' },
    miniIcons: [
      { name: 'Rendang', src: 'assets/warisan-rasa/dish_rendang.png' },
      { name: 'Nasi Goreng', src: 'assets/warisan-rasa/dish_nasi_goreng.png' },
      { name: 'Soto', src: 'assets/warisan-rasa/dish_soto.png' },
      { name: 'Pempek', src: 'assets/warisan-rasa/dish_pempek.png' },
      { name: 'Gudeg', src: 'assets/warisan-rasa/dish_gudeg.png' },
      { name: 'Seblak', src: 'assets/warisan-rasa/dish_seblak.png' },
      { name: 'Sate Ayam', src: 'assets/warisan-rasa/dish_sate_ayam.png' },
      { name: 'Wedang Jahe', src: 'assets/warisan-rasa/dish_wedang_jahe.png' },
    ],
    summary: {
      id: 'Game 2D Top-Down Pixel Art RPG bertema kuliner dan kehidupan desa Nusantara. Bantu Raka menghidupkan kembali warung Mbah Wati, menjelajahi 4 wilayah desa rimbun, memancing ikan hingga 2 kg+ Jumbo, mengulek bumbu di Cobek QTE, memasak 21 resep autentik Indonesia, hingga meramaikan Pasar Malam.',
      en: 'A cozy 2D Top-Down Pixel Art RPG celebrating Indonesian culinary heritage and village life. Restore Grandmother Mbah Wati’s warung across 4 lively biomes, reel in weight-scaled fish up to 2kg+ Jumbo, grind spices in a Cobek QTE mini-game, cook 21 authentic Nusantara recipes, and host Weekend Night Markets.',
    },
    highlights: {
      id: [
        '21 resep autentik Nusantara (Pempek, Gudeg, Coto Makassar, Seblak, Wedang Jahe Susu) + mini-game Ulek Cobek Bintang Emas (+30% harga jual).',
        'Sistem memancing berbasis berat + Buku Rekor Pancing, 4 peta desa dengan peta dunia True Pixel Art, event Pasar Malam & tamu VIP.',
        'Rilis lintas platform (Android .APK, PC Windows .ZIP, & Web Port) lengkap dengan Auto-Updater in-game & verifikasi SHA-256.',
      ],
      en: [
        '21 authentic Indonesian recipes (Pempek, Gudeg, Coto Makassar, Seblak, Red Ginger Milk) + Cobek spice-grinding QTE (+30% Gold Star value).',
        'Weight-scaled fishing with Fish Records Encyclopedia, 4 biomes with True Pixel-Art World Map, Night Market events & VIP guests.',
        'Multi-platform shipping (Android .APK, Windows .ZIP & Web Port) featuring an in-game Auto-Updater with SHA-256 verification.',
      ],
    },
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
    subtitle: {
      id: 'Prototipe Top-Down 2.5D Pixel Art Fantasy MMORPG',
      en: 'Top-Down 2.5D Detailed Pixel Art Fantasy MMORPG Prototype',
    },
    category: 'Godot',
    year: '2026 • Active Dev',
    status: 'Prototype v0.7.0',
    engine: 'Godot 4 + Pixel Art',
    tags: ['Godot 4', 'GDScript', '8-Dir Modular Rig', 'MMORPG'],
    accent: '#58a6df',
    spriteKey: 'knight',
    iconImage: 'assets/aetherya/head.helm.iron.t1.png',
    galleryPreviews: [
      { label: { id: 'Knight 4-Arah', en: '4-Dir Knight' }, src: 'assets/aetherya/m4_equipped_preview_x3.png', pixelated: true },
      { label: { id: 'Animasi Jalan', en: 'Walk Sheet' }, src: 'assets/aetherya/m2_walk_preview_x3.png', pixelated: true },
      { label: { id: 'Base Wayfarer', en: 'Wayfarer Base' }, src: 'assets/aetherya/preview_4dir_x4.png', pixelated: true },
    ],
    miniIconsLabel: { id: 'Aset Gear & Monster:', en: 'Gear & Monster Icons:' },
    miniIcons: [
      { name: 'Iron Helm', src: 'assets/aetherya/head.helm.iron.t1.png' },
      { name: 'Wizard Hat', src: 'assets/aetherya/head.hat.wizard.t1.png' },
      { name: 'Iron Sword', src: 'assets/aetherya/main.sword_1h.iron.t1.png' },
      { name: 'Hunting Bow', src: 'assets/aetherya/main.bow.hunting.t1.png' },
      { name: 'Arcane Staff', src: 'assets/aetherya/main.staff.arcane.t1.png' },
      { name: 'Dual Daggers', src: 'assets/aetherya/main.daggers.dual.t1.png' },
      { name: 'Kite Shield', src: 'assets/aetherya/off.shield.iron.t1.png' },
      { name: 'Crypt Skeleton', src: 'assets/aetherya/crypt_skeleton.png' },
    ],
    summary: {
      id: 'Prototipe Fantasy MMORPG 2.5D pixel art detail (sel 128×128 px) dengan Character Creator bergaya PC MMORPG, 4 kelas playable (Archer, Knight, Mage, Assassin), serta sistem modular equipment 8-arah dengan 27 channel rendering.',
      en: 'A 2.5D detailed pixel art Fantasy MMORPG prototype (128×128 px cell) featuring a PC-style Character Creator, 4 playable classes (Archer, Knight, Mage, Assassin), and an 8-direction modular equipment renderer across 27 draw channels.',
    },
    highlights: {
      id: [
        'Arsitektur Direction-Aware Layer Sorting (27 render channels & tabel urutan 8 arah otomatis dengan swap L/R).',
        '4 kelas karakter lengkap (Archer, Knight, Mage, Assassin) dengan aturan konflik slot senjata (1H/2H, Quiver, Dual Daggers).',
        'Sinkronisasi tampilan karakter hemat bandwidth (delta-update ~6 byte per slot) & penyimpanan profil JSON terstruktur.',
      ],
      en: [
        'Direction-aware 27-channel Layer Sorting engine with automatic L/R mirroring across all 8 movement directions.',
        '4 distinct classes (Archer, Knight, Mage, Assassin) with strict equipment slot & conflict rules (1H/2H, Quiver, Dual Daggers).',
        'Bandwidth-efficient multiplayer appearance sync (~6 bytes per changed slot) and JSON character profile persistence.',
      ],
    },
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
    subtitle: {
      id: '3D Horror NPC AI, Rig R15 & Python Pipeline (Pak Suroso)',
      en: '3D Horror NPC Acoustic AI, R15 Rig & Python Asset Pipeline',
    },
    category: 'Roblox / 3D',
    year: '2026 • Completed',
    status: 'Validated 26/26',
    engine: 'Roblox Luau + Python + Blender',
    tags: ['Python Tooling', 'Luau AI', 'Roblox R15', '3D Blender'],
    accent: '#a78bfa',
    spriteKey: 'sword',
    iconImage: 'assets/jullcom/warden_midnight_scene.png',
    galleryPreviews: [
      { label: { id: 'Midnight Render', en: 'Midnight Scene' }, src: 'assets/jullcom/warden_midnight_scene.png', pixelated: false },
      { label: { id: '3D Turnaround', en: '3D Turnaround' }, src: 'assets/jullcom/semirealistic_warden_turnaround.png', pixelated: false },
      { label: { id: 'Playtest Roblox', en: 'Roblox Playtest' }, src: 'assets/jullcom/playtest_1_player_flashlight.jpg', pixelated: false },
      { label: { id: 'Peta Desa', en: 'Map Overview' }, src: 'assets/jullcom/map_1_overview.jpg', pixelated: false },
    ],
    summary: {
      id: 'Produksi karakter NPC 3D horor "Pak Suroso" untuk proyek JULLCOM: Midnight Courier — menggabungkan rig R15 (36 Motor6D), 9 animasi KeyframeSequence, AI pendeteksi suara server-side, dan pipeline generator & validator otomatis berbasis Python.',
      en: 'Production-ready 3D horror NPC ("Pak Suroso") built for JULLCOM: Midnight Courier — featuring a 36-Motor6D R15 rig, 9 KeyframeSequence animation states, server-side acoustic AI in Luau, and a reproducible Python asset build & validation pipeline.',
    },
    highlights: {
      id: [
        '9 state animasi & perilaku AI lengkap: Idle, Listening, HeadTilting, PatrolWalk, Investigation, Alert, Chasing, Searching, ReturnToPatrol.',
        'Sistem AI akustik server-side (BlindWardenController.server.lua) + efek senter berkedip dinamis (FlashlightFlicker).',
        'Pipeline Python untuk procedural rig builder, ekspor model .rbxmx & referensi Blender .obj, hingga validasi otomatis 26/26 checks passed.',
      ],
      en: [
        '9 complete AI & KeyframeSequence states: Idle, Listening, HeadTilting, PatrolWalk, Investigation, Alert, Chasing, Searching, ReturnToPatrol.',
        'Server-side acoustic detection controller (Luau) paired with dynamic unstable flashlight flicker effects.',
        'Python procedural rig builder, .rbxmx & Blender .obj exporter, and automated validation suite passing 26/26 checks.',
      ],
    },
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
    subtitle: {
      id: 'Aplikasi Pencarian Rute Kota Indonesia dengan Graph BFS',
      en: 'Indonesian Inter-City Route Pathfinder using Graph BFS & PyQt6',
    },
    category: 'Python',
    year: '2025–2026 • CS Coursework',
    status: 'Completed',
    engine: 'Python + PyQt6',
    tags: ['Python', 'PyQt6', 'Graph BFS', 'Data Structures'],
    accent: '#f5c542',
    spriteKey: 'slime',
    summary: {
      id: 'Aplikasi desktop berbasis Python dan PyQt6 untuk mencari serta memvisualisasikan jalur perjalanan antar-kota di Indonesia (Banda Aceh hingga Surabaya) menggunakan struktur data Graph dan algoritma Breadth-First Search (BFS).',
      en: 'A Python + PyQt6 desktop application that computes and visualizes travel routes across major Indonesian cities (Banda Aceh to Surabaya) using weighted Graph data structures and Breadth-First Search (BFS).',
    },
    highlights: {
      id: [
        'Representasi graf berbobot jarak antar-kota utama di Sumatra & Jawa lengkap dengan koordinat lintang/bujur nyata.',
        'Implementasi algoritma BFS berbasis queue untuk menemukan jalur kota beserta kalkulasi jarak total dan pilihan kendaraan.',
        'Integrasi antarmuka PyQt6 dengan QWebEngineView untuk menampilkan visualisasi peta interaktif.',
      ],
      en: [
        'Weighted adjacency-list graph of major Sumatra & Java cities mapped to real-world latitude/longitude coordinates.',
        'Queue-based BFS route solver calculating shortest-hop city paths, total distance, and transport mode comparison.',
        'Desktop GUI combining PyQt6 controls with live interactive map rendering via QWebEngineView.',
      ],
    },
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
    id: 'java-oop-rpg-core',
    title: 'Java OOP — Battle & Inventory Core',
    subtitle: {
      id: 'Implementasi Arsitektur OOP Java untuk Sistem Karakter & Item Game',
      en: 'Object-Oriented Java Architecture for RPG Entities & Inventory',
    },
    category: 'Java',
    year: '2025 • Kuliah PBO (Java)',
    status: 'OOP Showcase',
    engine: 'Java OOP',
    tags: ['Java', 'OOP', 'Polymorphism', 'Collections'],
    accent: '#f07c4f',
    spriteKey: 'sword',
    summary: {
      id: 'Studi implementasi konsep Pemrograman Berorientasi Objek (PBO) menggunakan Java untuk memodelkan entitas game (Hero, Monster, Skill, dan Inventory) dengan Encapsulation, Inheritance, Abstract Class, Interface, dan ArrayList/HashMap.',
      en: 'Object-Oriented Programming (OOP) showcase in Java modeling modular game systems (Heroes, Enemies, Skills, and Inventory) applying Encapsulation, Inheritance, Abstract Classes, Interfaces, and Java Collections.',
    },
    highlights: {
      id: [
        'Hierarki kelas bersih: Abstract Class GameEntity diturunkan ke Player & Enemy dengan perilaku serang polimorfik.',
        'Interface CombatAction & UsableItem untuk memisahkan mekanik skill, senjata, dan ramuan secara modular.',
        'Manajemen inventori item memakai Java Collections (ArrayList & HashMap) — siap diperluas ke proyek game desktop.',
      ],
      en: [
        'Clean class hierarchy: Abstract GameEntity extended by Player & Enemy with polymorphic attack resolution.',
        'Modular CombatAction & UsableItem interfaces decoupling weapons, skills, and consumable potions.',
        'Inventory & stat management powered by Java Collections (ArrayList & HashMap) for clean maintainability.',
      ],
    },
    codeSnippet: `// GameEntity.java — Polymorphic Combat Core (Java OOP)
public abstract class GameEntity {
    protected String name;
    protected int hp, attackPower;

    public abstract int performAction(GameEntity target);

    public void takeDamage(int dmg) {
        this.hp = Math.max(0, this.hp - Math.max(1, dmg));
    }
}`,
    repoUrl: 'https://github.com/SeikaaL',
    demoUrl: null,
  },
  {
    id: 'codingcamp-web',
    title: 'Coding Camp Web Project',
    subtitle: {
      id: 'Proyek Aplikasi Web Interaktif (HTML, CSS & JavaScript)',
      en: 'Interactive Front-End Web Project (HTML5, CSS3 & Vanilla JS)',
    },
    category: 'Web',
    year: '2026 • Coding Camp',
    status: 'Published on GitHub',
    engine: 'HTML / CSS / JS',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Web Dev'],
    accent: '#f472b6',
    spriteKey: 'godotBot',
    summary: {
      id: 'Proyek web interaktif yang dikembangkan dalam program Coding Camp 2026 dan dipublikasikan di GitHub untuk melatih struktur halaman web modern, styling responsif, serta interaksi DOM menggunakan JavaScript murni.',
      en: 'An interactive web project built during Coding Camp 2026 and published on GitHub, practicing semantic HTML5 layout, responsive CSS styling, and clean DOM interaction with vanilla JavaScript.',
    },
    highlights: {
      id: [
        'Struktur proyek bersih terpisah antara markup HTML, stylesheet CSS, dan logika JavaScript.',
        'Melatih praktik pengelolaan kode dengan Git & publikasi repositori terbuka di GitHub.',
        'Fondasi penting untuk mendukung Web Port & portal web game seperti halaman rilis Warisan Rasa.',
      ],
      en: [
        'Clean separation of concerns across semantic HTML5, modular CSS3, and vanilla JavaScript.',
        'Applied Git version control and open-source publishing workflows on GitHub.',
        'Directly supports building live web portals and HTML5 game ports like Warisan Rasa.',
      ],
    },
    codeSnippet: `// GitHub Repository
// https://github.com/SeikaaL/CodingCamp-04-26-2026-Farid-Arrasyid
// Stack: HTML5 + CSS3 + Vanilla JavaScript`,
    repoUrl: 'https://github.com/SeikaaL/CodingCamp-04-26-2026-Farid-Arrasyid',
    demoUrl: null,
  },
];

// ============================================================================
// SKILL TREE / TECH GRIMOIRE (BILINGUAL ID / EN)
// ============================================================================
export const SKILL_BRANCHES = [
  {
    id: 'godot',
    title: 'Godot Engine',
    subtitle: { id: 'Game Engine Utama', en: 'Core Game Engine' },
    color: '#478cbf',
    level: 'Lv. 4 • Active Focus',
    description: {
      id: 'Engine utama untuk membangun game 2D & 2.5D seperti Warisan Rasa (Android/PC/Web) dan prototipe MMORPG AETHERYA dengan arsitektur autoload & scene modular.',
      en: 'Primary engine for crafting 2D & 2.5D games like Warisan Rasa (Android/PC/Web) and the AETHERYA MMORPG prototype with modular scenes and autoload systems.',
    },
    nodes: [
      {
        name: { id: 'GDScript, Signals & Autoloads', en: 'GDScript, Signals & Autoloads' },
        level: 88,
        summary: {
          id: 'Membangun sistem cooking, economy, quest, weather, hingga save/load & auto-updater in-game.',
          en: 'Building decoupled cooking, economy, quest, weather, save/load, and in-game auto-updater managers.',
        },
      },
      {
        name: { id: 'Scene Tree, 2D & 2.5D Systems', en: 'Scene Tree, 2D & 2.5D Systems' },
        level: 85,
        summary: {
          id: 'CharacterBody2D, TileMap, 8-direction modular character layer sorting, dan UI Control responsif.',
          en: 'CharacterBody2D, TileMap, 8-direction modular layer sorting, and responsive Control UI layouts.',
        },
      },
      {
        name: { id: 'Export Multi-Platform', en: 'Multi-Platform Exporting' },
        level: 82,
        summary: {
          id: 'Export & distribusi build Android (.APK), PC Windows (.ZIP), hingga Web Port dari Godot.',
          en: 'Shipping production builds for Android (.APK), Windows PC (.ZIP), and HTML5 Web directly from Godot.',
        },
      },
    ],
  },
  {
    id: 'programming',
    title: 'Python & Java',
    subtitle: { id: 'Bahasa Pemrograman', en: 'Programming Languages' },
    color: '#f5c542',
    level: 'Lv. 4 • Strong Core',
    description: {
      id: 'Dua bahasa utama dari kuliah Teknik Informatika dan eksplorasi proyek untuk struktur data, GUI desktop, otomasi pipeline aset 3D, dan arsitektur OOP.',
      en: 'Core languages from Informatics coursework and real tooling projects — covering data structures, desktop GUIs, 3D asset pipelines, and clean OOP architecture.',
    },
    nodes: [
      {
        name: { id: 'Python (Algoritma, GUI & Tooling)', en: 'Python (Algorithms, GUI & Tooling)' },
        level: 86,
        summary: {
          id: 'Implementasi Graph BFS + PyQt6 di Maps Graph Pathfinder serta otomasi export/validasi aset di JULLCOM.',
          en: 'Implemented Graph BFS + PyQt6 in Maps Graph Pathfinder and automated 3D rig/asset pipelines in JULLCOM.',
        },
      },
      {
        name: { id: 'Java (OOP & Arsitektur)', en: 'Java (OOP & Architecture)' },
        level: 80,
        summary: {
          id: 'Class design, Inheritance, Polymorphism, Interface, dan struktur koleksi untuk logika sistem terstruktur.',
          en: 'Class hierarchy design, Inheritance, Polymorphism, Interfaces, and Java Collections for structured game logic.',
        },
      },
      {
        name: { id: 'Scripting Lintas Engine (GDScript & Luau)', en: 'Cross-Engine Scripting (GDScript & Luau)' },
        level: 82,
        summary: {
          id: 'Mudah beradaptasi lintas bahasa pemrograman game termasuk GDScript (Godot) dan Luau (Roblox Studio).',
          en: 'Adaptable across gameplay scripting languages including GDScript (Godot) and Luau (Roblox Studio).',
        },
      },
    ],
  },
  {
    id: 'aseprite',
    title: 'Aseprite & Game Art',
    subtitle: { id: 'Pipeline Aset Visual', en: 'Visual Asset Pipeline' },
    color: '#a78bfa',
    level: 'Lv. 4 • Creative Craft',
    description: {
      id: 'Membuat aset pixel art sendiri — mulai dari karakter, ikon item, makanan Nusantara, hingga tileset — sehingga siap produksi untuk game indie.',
      en: 'Self-sufficient pixel art pipeline — illustrating characters, RPG icons, Nusantara dishes, and tilesets ready to drop straight into Godot.',
    },
    nodes: [
      {
        name: { id: 'Sprite Karakter & Props', en: 'Character & Prop Sprites' },
        level: 88,
        summary: {
          id: 'Menggambar karakter, potret ekspresi, ikon inventori, kuliner Nusantara, serta elemen desa.',
          en: 'Drawing playable characters, dialogue portrait expressions, RPG items, Nusantara dishes, and village props.',
        },
      },
      {
        name: { id: 'Animasi Frame-by-Frame', en: 'Frame-by-Frame Animation' },
        level: 84,
        summary: {
          id: 'Animasi idle, walk cycle, squash & stretch, hingga sprite sheet siap pakai di Godot Engine.',
          en: 'Idle loops, walk cycles, squash-and-stretch animations, and clean sprite sheets ready for Godot.',
        },
      },
      {
        name: { id: 'Tileset & Palet Warna Cozy', en: 'Tilesets & Cozy Color Palettes' },
        level: 82,
        summary: {
          id: 'Pemilihan palet warna hangat dan rapi untuk atmosfer game RPG yang nyaman dimainkan.',
          en: 'Cohesive warm color ramps and readable silhouettes designed for inviting cozy RPG worlds.',
        },
      },
    ],
  },
  {
    id: 'informatics',
    title: 'Teknik Informatika (Sem 3)',
    subtitle: { id: 'Fondasi Ilmu Komputer', en: 'CS Fundamentals' },
    color: '#52c48c',
    level: 'Lv. 3 • On Progress',
    description: {
      id: 'Bekal ilmu komputer dari perkuliahan yang langsung diaplikasikan ke proyek nyata: struktur data graf, AI state machine, manajemen data JSON, dan Git.',
      en: 'Computer science fundamentals applied directly to real games: graph traversal, AI state machines, JSON serialization, and Git release management.',
    },
    nodes: [
      {
        name: { id: 'Algoritma & Struktur Data', en: 'Algorithms & Data Structures' },
        level: 84,
        summary: {
          id: 'Graph, BFS, Queue, Array/Dictionary, hingga optimasi penyimpanan state game & profil pemain.',
          en: 'Graphs, BFS, Queues, Hash Maps, and compact delta-state encoding for game saves and networking.',
        },
      },
      {
        name: { id: 'Matematika & Fisika Game Dasar', en: 'Game Math & 2D Physics Basics' },
        level: 78,
        summary: {
          id: 'Vektor 2D, koordinat peta, deteksi tumbukan (AABB/Hitbox), dan simulasi gerak karakter.',
          en: '2D vectors, coordinate mapping, AABB/hitbox collision checks, and smooth character movement.',
        },
      },
      {
        name: { id: 'Git, GitHub & Rilis Build', en: 'Git, GitHub & Release Workflows' },
        level: 82,
        summary: {
          id: 'Mengelola repositori proyek, dokumentasi desain game, dan rilis versi build di GitHub Releases.',
          en: 'Managing repositories, structured game design docs, GitHub Pages portals, and versioned GitHub Releases.',
        },
      },
    ],
  },
];

// ============================================================================
// PIXEL ART MATRICES (16x16) — UNTUK ASEPRITE STUDIO & DESK SPRITES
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
    description: {
      id: 'Maskot slime hijau dengan animasi squash-and-stretch lembut — teman setia di meja dev saat ngoding Godot & Python!',
      en: 'Friendly green slime mascot with soft squash-and-stretch bounce — keeping company on the dev desk during late-night Godot sessions!',
    },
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
    description: {
      id: 'Miniatur sprite kelas Knight dengan helm baja dan jubah biru yang terinspirasi dari proyek MMORPG AETHERYA.',
      en: 'Miniature Knight class sprite with steel helm and blue cloak inspired by the AETHERYA MMORPG prototype.',
    },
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
    description: {
      id: 'Ikon item minuman/ramuan bergaya RPG dengan animasi kilau 2-frame untuk inventori game cozy.',
      en: 'Cozy RPG potion/tonic inventory icon with a crisp 2-frame sparkle animation.',
    },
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
    description: {
      id: 'Pedang pixel dengan hue-shifting baja biru dan gagang emas — cocok untuk aset senjata RPG di Godot.',
      en: 'Pixel blade with cool blue steel hue-shifting and golden hilt — crafted for 2D RPG combat.',
    },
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
    description: {
      id: 'Ikon robot kecil yang mewakili semangat ngoding open-source dengan Godot Engine.',
      en: 'Tiny pixel robot inspired by open-source indie game development with Godot Engine.',
    },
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
// SISTEM QUEST SIMULASI (BILINGUAL ID / EN)
// ============================================================================
export const INITIAL_QUESTS = [
  {
    id: 'inspect_profile',
    title: { id: 'Baca Papan Pinboard', en: 'Inspect Profile Pinboard' },
    desc: { id: 'Kenalan dengan profil Farid Arrasyid (TI Sem 3)', en: 'Meet Farid Arrasyid (3rd-Sem CS Student)' },
    xp: 20,
    targetApp: 'profile',
  },
  {
    id: 'inspect_projects',
    title: { id: 'Nyalakan Monitor PC', en: 'Boot Up Godot Monitor' },
    desc: { id: 'Lihat Warisan Rasa, AETHERYA, JULLCOM & proyek lain', en: 'Explore Warisan Rasa, AETHERYA, JULLCOM & more' },
    xp: 25,
    targetApp: 'projects',
  },
  {
    id: 'inspect_skills',
    title: { id: 'Buka Grimoire Skill', en: 'Open Skill Grimoire' },
    desc: { id: 'Cek Skill Tree Godot, Python, Java & Aseprite', en: 'Check Godot, Python, Java & Aseprite skill tree' },
    xp: 20,
    targetApp: 'skills',
  },
  {
    id: 'try_aseprite',
    title: { id: 'Eksplorasi Aseprite Tablet', en: 'Explore Aseprite Tablet' },
    desc: { id: 'Lihat aset Warisan Rasa / AETHERYA atau gambar pixel', en: 'Browse real pixel art assets or paint 16×16 sprites' },
    xp: 25,
    targetApp: 'aseprite',
  },
  {
    id: 'open_contact',
    title: { id: 'Cek Retro Communicator', en: 'Open Retro Communicator' },
    desc: { id: 'Lihat GitHub SeikaaL & Email Farid', en: 'Find GitHub SeikaaL & Farid’s email' },
    xp: 20,
    targetApp: 'contact',
  },
  {
    id: 'cozy_vibe',
    title: { id: 'Cozy Ritual!', en: 'Cozy Ritual!' },
    desc: { id: 'Seruput kopi, elus maskot, atau putar Lo-Fi', en: 'Sip coffee, pet the mascot, or play Lo-Fi radio' },
    xp: 15,
    targetApp: null,
  },
];

// ============================================================================
// DIALOG KARAKTER & MASKOT (BILINGUAL ID / EN)
// ============================================================================
export const DEV_QUOTES = [
  {
    id: 'Halo! Selamat datang di meja dev Farid Arrasyid. Klik monitor PC untuk lihat Warisan Rasa, AETHERYA, JULLCOM, dan proyek lainnya!',
    en: 'Hi! Welcome to Farid Arrasyid’s dev desk. Click the PC monitor to inspect Warisan Rasa, AETHERYA, JULLCOM & more!',
  },
  {
    id: 'Cek tombol "Dekor" di kanan atas! EXP dari misi bisa membuka tema desk mat, maskot meja baru, dan poster dinding!',
    en: 'Check the "Decor" button up top! EXP earned from quests unlocks desk mat themes, desk companions, and wall posters!',
  },
  {
    id: 'Butuh ringkasan cepat atau PDF? Klik Map CV di meja (atau tombol "CV" di HUD atas) untuk tampilan 1 halaman siap cetak!',
    en: 'Need a quick summary or PDF? Click the CV Clipboard on the desk (or the top "CV" button) for a printable 1-page resume!',
  },
  {
    id: 'Coba klik jendela untuk mode Hujan Rintik — sekarang lengkap dengan suara hujan ambient lembut via Web Audio!',
    en: 'Click the window to switch to Cozy Rain — now complete with soft procedural Web Audio rain ambience!',
  },
];

export const SLIME_LINES = [
  { id: 'Bloop! Maskot senang dielus! (+15 Mood)', en: 'Bloop! Companion loved the pets! (+15 Mood)' },
  {
    id: 'Squish~ Sudah cobain game Warisan Rasa v1.1.0 buatan Farid di seikaal.github.io/WarisanRasa belum?',
    en: 'Squish~ Have you checked out Farid’s Warisan Rasa v1.1.0 at seikaal.github.io/WarisanRasa?',
  },
  {
    id: 'Bloop bloop! Kamu bisa ganti maskot meja di menu Studio Shop (Dekor) setelah mengumpulkan EXP lho!',
    en: 'Bloop bloop! You can swap desk companions inside Studio Shop (Decor) as you earn EXP!',
  },
  {
    id: 'Semangat terus ngoding Godot, Python, Java, dan menggambar di Aseprite!',
    en: 'Keep building awesome worlds with Godot, Python, Java, and Aseprite!',
  },
];

// ============================================================================
// KOLEKSI ASET ASLI GAME WARISAN RASA & AETHERYA (28 FILE PIXEL ART)
// ============================================================================
export const WARISAN_RASA_ASSETS = [
  // UI & Branding
  {
    id: 'wr-boot-splash',
    name: 'Warisan Rasa — Boot Splash',
    category: 'UI & Branding',
    src: 'assets/warisan-rasa/boot_splash.png',
    dimensions: '960×540 px',
    description: {
      id: 'Layar pembuka resmi game Warisan Rasa dengan tipografi pixel emas hangat dan ikon mangkuk Nusantara.',
      en: 'Official Warisan Rasa boot splash screen featuring warm golden pixel typography and a Nusantara bowl emblem.',
    },
  },
  {
    id: 'wr-title-logo',
    name: 'Title Logo Pixel Art',
    category: 'UI & Branding',
    src: 'assets/warisan-rasa/title_logo.png',
    dimensions: '320×80 px',
    description: {
      id: 'Logo utama bergaya pixel art untuk menu awal dan portal web Warisan Rasa.',
      en: 'Primary pixel art title logo used on the Warisan Rasa title screen and web portal.',
    },
  },
  {
    id: 'wr-app-icon',
    name: 'App Icon Warisan Rasa',
    category: 'UI & Branding',
    src: 'assets/warisan-rasa/app_icon.png',
    dimensions: '256×256 px',
    description: {
      id: 'Ikon aplikasi resmi untuk build Android (.APK) dan Windows (.ZIP) Warisan Rasa.',
      en: 'Official launcher icon shipped with the Android (.APK) and Windows (.ZIP) builds.',
    },
  },

  // Dunia & Bangunan
  {
    id: 'wr-world-map',
    name: 'Peta Dunia True Pixel Art',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/world_map_art.png',
    dimensions: '320×200 px',
    description: {
      id: 'Peta keseluruhan 4 wilayah Warisan Rasa: hutan, desa & warung, sawah & dermaga pancing, hingga air terjun dataran tinggi.',
      en: 'Full 4-biome pixel art world map covering forest, village warung, rice fields & fishing pier, and highland waterfall.',
    },
  },
  {
    id: 'wr-village-arch',
    name: 'Arsitektur Desa & Warung',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/village_architecture.png',
    dimensions: '320×160 px',
    description: {
      id: 'Sprite sheet bangunan kampung Nusantara, warung Mbah Wati, atap genteng, dan elemen lingkungan desa.',
      en: 'Indonesian village architecture sprite sheet including Mbah Wati’s warung, clay-tile roofs, and neighborhood details.',
    },
  },
  {
    id: 'wr-extra-buildings',
    name: 'Pos Ronda & Lumbung Padi (v1.1.0)',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/extra_buildings_v110.png',
    dimensions: '192×80 px',
    description: {
      id: 'Tambahan bangunan desa Nusantara pada update v1.1.0 seperti Pos Ronda, Lumbung Padi, dan saung.',
      en: 'New v1.1.0 Nusantara village landmarks: Pos Ronda guardhouse, rice granary (Lumbung Padi), and huts.',
    },
  },
  {
    id: 'wr-trees',
    name: '5 Variasi Pohon Pixel (v1.1.0)',
    category: 'Dunia & Bangunan',
    src: 'assets/warisan-rasa/trees_v110.png',
    dimensions: '256×80 px',
    description: {
      id: 'Koleksi 5 variasi pohon pixel art (besar, sedang, kecil, tumbang, tunggul) agar 4 map desa terasa lebih rimbun.',
      en: '5 pixel art tree variations (large, medium, small, fallen log, stump) enriching all 4 village maps.',
    },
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
    description: {
      id: 'Sprite sheet 7 ekspresi dialog tokoh utama Raka (128×128 px per frame) untuk sistem cerita & percakapan NPC.',
      en: '7-expression dialogue portrait sprite sheet for protagonist Raka (128×128 px per frame).',
    },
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
    description: {
      id: 'Sprite sheet 7 ekspresi nenek Mbah Wati (128×128 px per frame) pemilik warisan resep Nusantara.',
      en: '7-expression dialogue portrait sprite sheet for Grandmother Mbah Wati, keeper of the family recipes.',
    },
  },
  {
    id: 'wr-pets',
    name: 'Hewan Peliharaan Desa',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/village_pets.png',
    dimensions: '128×64 px',
    description: {
      id: 'Sprite sheet hewan peliharaan desa yang menghidupkan suasana sekitar warung.',
      en: 'Village companion pets sprite sheet bringing cozy life around the warung.',
    },
  },
  {
    id: 'wr-deer',
    name: 'Rusa Hutan (Sprite Sheet)',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/animal_deer.png',
    dimensions: '288×192 px',
    description: {
      id: 'Sprite sheet animasi satwa rusa untuk area hutan Warisan Rasa.',
      en: 'Animated forest deer wildlife sprite sheet from the woodland biome.',
    },
  },
  {
    id: 'wr-rabbit',
    name: 'Kelinci Desa (Sprite Sheet)',
    category: 'Karakter & Hewan',
    src: 'assets/warisan-rasa/animal_rabbit.png',
    dimensions: '192×128 px',
    description: {
      id: 'Sprite sheet animasi kelinci liar yang berkeliaran di pinggiran desa dan kebun.',
      en: 'Animated rabbit sprite sheet roaming the village outskirts and gardens.',
    },
  },

  // AETHERYA Pixel Art Showcase
  {
    id: 'aet-knight-4dir',
    name: 'AETHERYA — Knight 4-Dir Modular',
    category: 'AETHERYA RPG',
    src: 'assets/aetherya/m4_equipped_preview_x3.png',
    dimensions: '27-Channel Rig',
    description: {
      id: 'Komposit sprite Knight 4 arah (S, E, N, W mirror+swap) dengan helm baja, perisai, pedang, dan jubah merah modular.',
      en: '4-direction modular Knight composite (S, E, N, W with automatic L/R swap) featuring iron plate, shield, sword & cloak.',
    },
  },
  {
    id: 'aet-walk-cycle',
    name: 'AETHERYA — Wayfarer Walk Cycle',
    category: 'AETHERYA RPG',
    src: 'assets/aetherya/m2_walk_preview_x3.png',
    dimensions: 'Walk Sheet x3',
    description: {
      id: 'Lembar preview animasi berjalan karakter dasar Wayfarer untuk prototipe MMORPG 2.5D AETHERYA.',
      en: 'Walk-cycle animation preview sheet for the base Wayfarer character in AETHERYA.',
    },
  },
  {
    id: 'aet-skeleton',
    name: 'AETHERYA — Crypt Skeleton Monster',
    category: 'AETHERYA RPG',
    src: 'assets/aetherya/crypt_skeleton.png',
    dimensions: 'Monster Sprite',
    description: {
      id: 'Aset musuh Crypt Skeleton untuk area dungeon dalam prototipe fantasy RPG AETHERYA.',
      en: 'Crypt Skeleton enemy pixel art sprite crafted for dungeon encounters in AETHERYA.',
    },
  },

  // Kuliner Nusantara (12 Hidangan Asli)
  {
    id: 'wr-dish-rendang',
    name: 'Rendang Daging',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_rendang.png',
    dimensions: '64×64 px',
    description: {
      id: 'Ikon hidangan Rendang khas Minang beralas daun pisang dengan animasi uap hangat.',
      en: 'Minangkabau beef Rendang served on a banana-leaf plate with warm steam.',
    },
  },
  {
    id: 'wr-dish-nasgor',
    name: 'Nasi Goreng Kampung',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_nasi_goreng.png',
    dimensions: '64×64 px',
    description: {
      id: 'Menu pembuka andalan Warung Mbah Wati — Nasi Goreng Kampung lengkap dengan telur & acar.',
      en: 'Signature starter dish of Mbah Wati’s warung — traditional village fried rice.',
    },
  },
  {
    id: 'wr-dish-soto',
    name: 'Soto Ayam Hangat',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_soto.png',
    dimensions: '64×64 px',
    description: {
      id: 'Hidangan berkuah kuning favorit pelanggan saat cuaca hujan di desa.',
      en: 'Comforting turmeric chicken soup popular with villagers on rainy days.',
    },
  },
  {
    id: 'wr-dish-sate',
    name: 'Sate Ayam Madura',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_sate_ayam.png',
    dimensions: '48×48 px',
    description: {
      id: 'Tusukan sate ayam dengan bumbu kacang untuk menu favorit cuaca cerah & Pasar Malam.',
      en: 'Grilled chicken satay skewers with peanut sauce — a Night Market favorite.',
    },
  },
  {
    id: 'wr-dish-bakso',
    name: 'Bakso Kampung',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_bakso.png',
    dimensions: '48×48 px',
    description: {
      id: 'Semangkuk bakso hangat berkuah gurih, salah satu resep favorit pelanggan saat hari hujan.',
      en: 'Steaming Indonesian meatball soup beloved during cozy rainy evenings.',
    },
  },
  {
    id: 'wr-dish-rawon',
    name: 'Rawon Daging',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_rawon.png',
    dimensions: '64×64 px',
    description: {
      id: 'Sup daging berkuah kluwek khas Jawa Timur dengan detail pixel kuah pekat dan tauge.',
      en: 'East Javanese dark kluwek beef soup with crisp pixel shading and sprouts.',
    },
  },
  {
    id: 'wr-dish-pempek',
    name: 'Pempek Palembang',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_pempek.png',
    dimensions: '64×64 px',
    description: {
      id: 'Resep Nusantara v1.1.0 — Pempek Palembang disajikan bersama kuah cuko dan potongan timun.',
      en: 'v1.1.0 recipe — Palembang savory fishcake served with tangy cuko sauce and cucumber.',
    },
  },
  {
    id: 'wr-dish-gudeg',
    name: 'Gudeg Jogja',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_gudeg.png',
    dimensions: '64×64 px',
    description: {
      id: 'Resep Nusantara v1.1.0 — Gudeg manis khas Yogyakarta lengkap dengan krecek dan telur.',
      en: 'v1.1.0 recipe — sweet braised young jackfruit from Yogyakarta with krecek & egg.',
    },
  },
  {
    id: 'wr-dish-coto',
    name: 'Coto Makassar',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_coto.png',
    dimensions: '64×64 px',
    description: {
      id: 'Resep Nusantara v1.1.0 — Coto Makassar berkuah rempah kaya rasa dari Sulawesi Selatan.',
      en: 'v1.1.0 recipe — rich spiced beef soup hailing from South Sulawesi.',
    },
  },
  {
    id: 'wr-dish-seblak',
    name: 'Seblak Pedas',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_seblak.png',
    dimensions: '64×64 px',
    description: {
      id: 'Resep Nusantara v1.1.0 — Seblak pedas khas Sunda yang laris manis saat malam & hujan.',
      en: 'v1.1.0 recipe — fiery Sundanese spicy cracker stew prized on chilly nights.',
    },
  },
  {
    id: 'wr-dish-wedang',
    name: 'Wedang Jahe Susu',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_wedang_jahe.png',
    dimensions: '64×64 px',
    description: {
      id: 'Minuman tradisional penghangat tubuh yang memberi combo tip saat dipasangkan dengan makanan utama.',
      en: 'Warm spiced ginger milk drink granting bonus combo tips alongside main courses.',
    },
  },
  {
    id: 'wr-dish-cendol',
    name: 'Es Cendol Segar',
    category: 'Kuliner Nusantara',
    src: 'assets/warisan-rasa/dish_cendol.png',
    dimensions: '48×48 px',
    description: {
      id: 'Minuman dingin favorit pelanggan saat siang terik dengan warna hijau pandan dan gula aren.',
      en: 'Refreshing iced pandan jelly & palm sugar dessert drink for sunny afternoons.',
    },
  },
];

// ============================================================================
// UNLOCKABLE DESK DECORATIONS & ACHIEVEMENT BADGES (STUDIO SHOP REWARDS)
// ============================================================================
export const DESK_MAT_THEMES = [
  {
    id: 'violet',
    name: { id: 'Midnight Violet', en: 'Midnight Violet' },
    requiredXp: 0,
    swatch: '#3a2d54',
    accent: '#a78bfa',
  },
  {
    id: 'matcha',
    name: { id: 'Cozy Forest Matcha', en: 'Cozy Forest Matcha' },
    requiredXp: 20,
    swatch: '#274435',
    accent: '#58d68d',
  },
  {
    id: 'nusantara',
    name: { id: 'Warisan Batik Gold', en: 'Warisan Batik Gold' },
    requiredXp: 45,
    swatch: '#52341f',
    accent: '#f5b95b',
  },
];

export const MASCOT_OPTIONS = [
  {
    id: 'slime',
    name: { id: 'Piko the Cozy Slime', en: 'Piko the Cozy Slime' },
    requiredXp: 0,
    desc: { id: 'Maskot slime klasik 16×16.', en: 'Classic 16×16 bouncing slime.' },
  },
  {
    id: 'knight',
    name: { id: 'Aetherya Mini Knight', en: 'Aetherya Mini Knight' },
    requiredXp: 45,
    desc: { id: 'Ksatria mini penjaga meja dev.', en: 'Miniature knight guarding the dev desk.' },
  },
];

export const WALL_POSTER_OPTIONS = [
  {
    id: 'none',
    name: { id: 'Dinding Polos', en: 'Clean Wall' },
    requiredXp: 0,
    src: null,
  },
  {
    id: 'warisan',
    name: { id: 'Poster Warisan Rasa', en: 'Warisan Rasa Poster' },
    requiredXp: 25,
    src: 'assets/warisan-rasa/boot_splash.png',
  },
  {
    id: 'aetherya',
    name: { id: 'Poster AETHERYA Knight', en: 'AETHERYA Knight Poster' },
    requiredXp: 50,
    src: 'assets/aetherya/m4_equipped_preview_x3.png',
  },
  {
    id: 'warden',
    name: { id: 'Poster The Blind Warden', en: 'The Blind Warden Poster' },
    requiredXp: 80,
    src: 'assets/jullcom/warden_midnight_scene.png',
  },
];

export const ACHIEVEMENT_BADGES = [
  {
    id: 'explorer',
    icon: '🧭',
    title: { id: 'Desk Explorer', en: 'Desk Explorer' },
    desc: { id: 'Selesaikan minimal 2 misi meja', en: 'Complete at least 2 desk quests' },
  },
  {
    id: 'godot_fan',
    icon: '🎮',
    title: { id: 'Godot Dev Scout', en: 'Godot Dev Scout' },
    desc: { id: 'Buka Monitor PC & cek proyek game', en: 'Inspect game projects on the PC monitor' },
  },
  {
    id: 'pixel_artist',
    icon: '🎨',
    title: { id: 'Pixel Artist', en: 'Pixel Artist' },
    desc: { id: 'Gambar minimal 1 pixel di Kanvas 16×16', en: 'Paint at least 1 pixel on the 16×16 canvas' },
  },
  {
    id: 'cozy_ritual',
    icon: '☕',
    title: { id: 'Cozy Ritualist', en: 'Cozy Ritualist' },
    desc: { id: 'Seruput kopi, elus maskot, atau putar Lo-Fi', en: 'Sip coffee, pet mascot, or play Lo-Fi radio' },
  },
  {
    id: 'arcade_hero',
    icon: '🏆',
    title: { id: 'Arcade Champion', en: 'Arcade Champion' },
    desc: { id: 'Raih skor 50+ di Piko Pixel Dash', en: 'Score 50+ in Piko Pixel Dash mini-game' },
  },
  {
    id: 'studio_master',
    icon: '👑',
    title: { id: 'Studio Master', en: 'Studio Master' },
    desc: { id: 'Selesaikan seluruh 6 misi (100%)', en: 'Complete all 6 exploration quests (100%)' },
  },
];
