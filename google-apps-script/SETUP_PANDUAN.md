# Panduan Setup Google Apps Script (Backend Kit Media Pesantren)

Ikuti langkah berikut untuk menghubungkan Google Sheet Anda dengan aplikasi web **Kit Media Pesantren**:

1. Buka [Project Editor Apps Script Anda](https://script.google.com/u/0/home/projects/1CUa1MuKwAdoX9FVxKr-ItF8iT5UHPgVwJmcxb8slNcVBFPjsGvDwyuwj/edit).
2. Hapus seluruh isi default di `Code.gs`, lalu **salin dan tempel** seluruh kode dari file [`Code.gs`](./Code.gs) di folder ini, kemudian klik **Save** (`Ctrl+S`).
3. *(Opsional)* Untuk langsung membuat 3 tab Sheet (`Pesantren`, `RTL_Progress`, `Settings`) secara otomatis:
   - Pilih fungsi `getOrInitSheets` di dropdown toolbar atas, lalu klik **Run** dan izinkan akses Spreadsheet (*Review Permissions → Allow*).
4. Klik tombol **Deploy** (kanan atas) → **New deployment**:
   - **Select type:** `Web app`
   - **Description:** `Kit Media Pesantren API v1`
   - **Execute as:** `Me` (akun Google pemilik Sheet)
   - **Who has access:** `Anyone` *(wajib `Anyone` agar santri bisa akses tanpa login Google di HP)*
5. Klik **Deploy**, lalu salin **Web app URL** yang berakhiran `/exec` (contoh: `https://script.google.com/macros/s/.../exec`).
6. Kirimkan **Web app URL** tersebut ke chat ini agar langsung saya hubungkan ke aplikasi React!

---

### Akun Admin Default (Otomatis Dibuat di Sheet `Pesantren`)
- **Kode / No. WA:** `ADMINRMI`
- **PIN Default:** `123456`
- *Anda dapat mengubah nama, No. WA, atau membuat akun admin tambahan langsung di Google Sheet.*
