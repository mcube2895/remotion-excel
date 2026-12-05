# Remotion Excel — 10 Video Edukasi Excel Viral (TikTok & IG Reels)

Proyek Remotion 4 lengkap dengan **10 Episode Edukasi Excel Murni** (`ep01` s/d `ep10`) untuk menumbuhkan followers, lengkap dengan:
- **Karakter Narator Baru ("Rafi")**: Laki-laki streetwear pakai **jaket bomber biru-oranye + kupluk (beanie) belang warna-warni**, ditaruh di **kiri bawah** (100% aman dari tombol TikTok/Reels).
- **Transisi Halus (`@remotion/transitions`)**: Slide, wipe, dan fade mulus antar scene + animasi formula bar, tabel Excel, tombol keyboard 3D, flowchart, dan dropdown interaktif.
- **Subtitle Karaoke**: Kata yang sedang diucapkan menyala kuning otomatis.
- **Gemini TTS (`Puck`) — 1 Request per Video**: Hemat kuota Free Tier (10–15 episode/hari) + musik latar Upbeat Groove 112 BPM *auto-ducking* + SFX transisi.
- **Sampul 1080×1920 PNG** per episode dengan *1:1 IG Profile Grid Safe Zone*.

---

## 📋 Daftar 10 Episode
- `ep01`: **XLOOKUP vs VLOOKUP**
- `ep02`: **Flash Fill (`Ctrl + E`)**
- `ep03`: **SUMIFS Multi Kriteria**
- `ep04`: **IF & IFS Otomatis**
- `ep05`: **TRIM + PROPER**
- `ep06`: **COUNTIFS**
- `ep07`: **Conditional Formatting**
- `ep08`: **Data Validation (Dropdown List)**
- `ep09`: **Remove Duplicates vs UNIQUE**
- `ep10`: **4 Shortcut Wajib Anak Kantor**

---

## 🚀 Cara Pakai di Repositori GitHub Baru
1. Buat **repository baru** di GitHub (misal `remotion-excel`).
2. Upload seluruh isi folder `c:\Users\reyhan\Desktop\Remotion Excel` ke repo tersebut (pastikan `.github/workflows/render.yml` ikut masuk — kalau terlewati saat drag-and-drop web, buat manual lewat **Add file → Create new file → `.github/workflows/render.yml`**).
3. Masuk ke **Settings → Secrets and variables → Actions → New repository secret**:
   - **Name:** `GEMINI_API_KEY`
   - **Secret:** *(API Key gratis dari [aistudio.google.com/apikey](https://aistudio.google.com/apikey))*
4. Buka tab **Actions → Render Edukasi Excel (MP4 + Sampul) → Run workflow**:
   - Pilih episode **`ep01`** sampai **`ep10`** dari dropdown!
   - Tunggu ~2–3 menit sampai centang hijau ✅ → download Artifact **`Excel-Tips-ep01`** (sudah lengkap MP4 + Sampul PNG + MP3 suara untuk cache revisi!).
