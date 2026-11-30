# Cozy Dev Desk — Portfolio Farid Arrasyid

Portofolio interaktif bertema **Cozy Room / Desk Simulator** yang dibangun dengan **React + Vite**, menampilkan profil, proyek game & pemrograman, serta galeri 24 aset pixel art asli dari game **Warisan Rasa**.

🌐 **Live Demo (GitHub Pages):** https://seikaal.github.io/

## Fitur Utama Simulasi
- **Ruangan Kerja Interaktif**:
  - **Pinboard `[1]`** → Character Sheet RPG **Farid Arrasyid** (Mahasiswa Teknik Informatika Semester 3), atribut dev, & perjalanan Semester 1–3.
  - **Monitor PC Godot `[2]`** → Daftar proyek (**Warisan Rasa v1.1.0**, **AETHERYA v0.7.0**, **JULLCOM: The Blind Warden**, **Maps Graph Pathfinder**, **Coding Camp Web**) + **Playable Mini-Game 2D (`Piko's Pixel Dash`)**.
  - **Rak Buku & Cartridge `[3]`** → Skill Tree Grimoire (**Godot Engine**, **Python & Java**, **Aseprite**, **Teknik Informatika Sem 3**).
  - **Pen Tablet Aseprite `[4]`** → Galeri **24 Aset Asli Warisan Rasa** (termasuk 12 kuliner Nusantara & 7 ekspresi Raka/Mbah Wati), galeri sprite 16×16, dan **Kanvas Gambar 16×16** interaktif (ekspor PNG).
  - **Retro Smartphone `[5]`** → Kontak (**Email** `faridarrasyd20@gmail.com` & **GitHub** `SeikaaL`) + terminal kirim pesan kolaborasi.
  - **Objek Cozy Tambahan**: Jendela cuaca dinamis (*Sore Hangat / Malam Lo-Fi / Hujan Rintik*), Lampu Meja, Kopi Hangat (`+25 Energi`), Piko si Pixel Slime (`+15 Mood`), dan Radio Lo-Fi Web Audio.

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Mengedit Data Portofolio
Edit file `src/data/portfolioData.js` untuk memperbarui profil, proyek, skill, maupun aset.

## Build Produksi
```bash
npm run build
```
Hasil build statis berada di folder `dist/` dan dipublikasikan ke branch `gh-pages` untuk GitHub Pages.
