# Geofence

Sistem presensi berbasis lokasi menggunakan **Google Apps Script** dan **Google Forms**. Sistem ini memverifikasi lokasi pengguna menggunakan GPS sebelum mengizinkan akses ke formulir presensi.

## Fitur

- **Validasi Lokasi Real-time** - Menggunakan GPS perangkat untuk memverifikasi posisi pengguna
- **Perhitungan Jarak Akurat** - Menggunakan rumus Haversine untuk menghitung jarak antara lokasi pengguna dan target
- **Konfigurasi Radius Fleksibel** - Dapat mengatur radius area yang diizinkan (default: 50 meter)
- **Responsive Design** - Tampilan optimal di desktop maupun mobile
- **Akses Terkontrol** - Formulir hanya dapat diakses jika berada dalam radius yang ditentukan
- **Logging & Debug** - Menyimpan log koordinat untuk keperluan debugging

## Cara Setup

### Langkah 1: Buka Editor Script dari Google Form

1. Buka **Google Form** yang ingin Anda pakai untuk presensi
2. Klik tanda **titik tiga (⋮)** di pojok kanan atas (sebelah tombol Kirim/Send)
3. Pilih **Editor Skrip** (Script Editor)
4. Jendela baru akan terbuka berisi proyek Apps Script yang "terikat" dengan Form tersebut

### Langkah 2: Kode Server (Code.gs)

1. **Hapus** kode bawaan `myFunction` yang ada
2. **Salin** kode dari file `Code.gs` di repository ini
3. **Paste** ke dalam editor

**Perubahan Utama:**
Script ini menggunakan `FormApp.getActiveForm().getPublishedUrl()` untuk **otomatis mengambil link form** tempat script ini berada, jadi Anda tidak perlu input URL manual.

**Konfigurasi Lokasi:**

Edit bagian atas `Code.gs`:

```javascript
const TARGET_LAT = -7.922944; // Ganti dengan Latitude lokasi Anda
const TARGET_LNG = 110.29672; // Ganti dengan Longitude lokasi Anda
const MAX_RADIUS_METERS = 50; // Radius dalam meter
```

### Langkah 3: Kode Tampilan (Index.html)

1. Di Editor Script, klik tanda **+ (Add a file)** di panel kiri
2. Pilih **HTML**
3. Beri nama `Index` (tanpa .html, akan otomatis ditambahkan)
4. **Hapus** kode bawaan
5. **Salin** kode dari file `Index.html` di repository ini
6. **Paste** ke dalam editor HTML

### Langkah 4: Deploy (Sangat Penting)

Karena script ini menempel di Form, pengaturan deploy harus teliti agar bisa diakses siswa/pengguna:

1. Di Editor Script, klik tombol **Deploy** > **New deployment**
2. Klik icon **Settings/Type** > Pilih **Web app**
3. Atur konfigurasi:

   **Deskripsi:** Isi bebas (contoh: "Presensi v1")

   **Execute as:** **PILIH "Me" (Saya)** (PENTING)

   > **Kenapa harus "Me"?**  
   > Agar script punya izin mengambil Link Form (`FormApp`) menggunakan akun Anda (pemilik).  
   > Jika pilih "User accessing the web app", script akan **error** karena siswa tidak punya akses edit ke form Anda.

   **Who has access:** Pilih **Anyone** (jika untuk umum/siswa berbagai email)

4. Klik **Deploy**
5. Akan muncul permintaan izin:
   - Klik **Authorize access**
   - Pilih **Akun Google Anda**
   - Klik **Advanced** > **Go to [Project Name] (unsafe)**
   - Klik **Allow**
6. **Salin URL Aplikasi Web** yang muncul (Web app URL)

### Langkah 5: Bagikan Link

**PENTING:**

- **JANGAN bagikan** Link Form asli (yang ada di tombol "Kirim" form)
- **HARUS bagikan** URL Aplikasi Web (hasil deployment Langkah 4) kepada siswa/pengguna

Hanya yang mengakses melalui URL Web App yang akan dicek lokasinya!

## Cara Mendapatkan Koordinat yang Tepat

1. **Deploy** aplikasi terlebih dahulu (ikuti Langkah 1-4)
2. Buka **URL Web App** di smartphone di **lokasi target** (tempat presensi)
3. Klik **"Mulai Cek Lokasi"**
4. Jika muncul error jarak, akan ditampilkan **koordinat Anda saat ini**
5. **Copy** koordinat tersebut
6. **Paste** ke `TARGET_LAT` dan `TARGET_LNG` di file `Code.gs`
7. **Simpan** (Ctrl+S)
8. **Deploy ulang**:
   - Klik **Deploy** > **Manage deployments**
   - Klik **Edit** pada deployment aktif
   - Ubah **Version** menjadi **New version**
   - Klik **Deploy**
