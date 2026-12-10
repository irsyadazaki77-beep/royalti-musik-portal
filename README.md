# Portal Data & Referensi — Regulasi Hak Cipta & Royalti Musik Digital

Website pendamping presentasi **BBK2BAB2 • Etika Profesi, Regulasi TI & HKI** (Kelompok 2 • SI-08-03 • S1 Sistem Informasi Telkom University 2026).

## Struktur File
- `index.html` — Struktur portal dan modal generator QR Code
- `styles.css` — Tema Neo-Brutalist Gen Z (selaras dengan deck Canva)
- `data/portal-data.js` — Data royalti LMKN 2025, matriks UU No. 28/2014 & PP No. 56/2021, dossier kasus *Bilang Saja* (2023–2026), arsitektur PDLM–SILM, glosarium, dan bank Q&A dosen
- `app.js` — Logika tab, pencarian instan lintas bagian (`/` atau `Ctrl+K`), alur arsitektur interaktif, dan generator QR PNG/SVG
- `vendor/qrcode.js` — Library `qrcode-generator` lokal (tanpa ketergantungan CDN)

## Cara Menjalankan Secara Lokal
Jalankan salah satu perintah berikut di dalam folder ini:

```powershell
python -m http.server 4173
```
atau:
```powershell
npx serve . -l 4173
```
Lalu buka `http://localhost:4173` di browser.

## Cara Deploy Gratis & Pasang QR ke Canva
1. **Vercel / Netlify / GitHub Pages:** Upload atau push folder ini (tanpa perlu build step).
2. Buka website yang sudah online, klik tombol **"Buat QR Code Canva"**.
3. Pastikan URL sudah terisi URL publik website, lalu klik **"Unduh PNG (Siap Canva)"**.
4. Unggah PNG QR tersebut ke Slide 1 (Cover) atau Slide 10 di Canva.
