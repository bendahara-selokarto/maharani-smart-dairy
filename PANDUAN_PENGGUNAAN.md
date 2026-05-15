# Panduan Penggunaan Sistem Maharani Smart Dairy (Untuk Pemula)

Selamat! Sistem manajemen digital untuk Maharani Smart Dairy siap digunakan. Ikuti langkah-langkah sederhana di bawah ini untuk mengaktifkan sistem Anda tanpa perlu keahlian pemrograman.

---

## Langkah 1: Menyiapkan Database (Google Sheets)
Sistem ini menggunakan Google Sheets sebagai "buku besar" digital.
1.  Buka [Google Sheets](https://sheets.new).
2.  Beri nama file: **Maharani Smart Dairy System**.
3.  Buatlah 6 Sheet (tab di bagian bawah) dengan nama berikut:
    *   `Data_Sapi`
    *   `Pemerahan`
    *   `Kesehatan`
    *   `Pakan`
    *   `Penjualan`
    *   `Keuangan`
4.  Buka file **`Sheet_Structure_Definition.md`** di folder proyek Anda. Salin nama-nama kolom ke baris pertama (header) di masing-masing sheet yang sesuai.

---

## Langkah 2: Mengaktifkan Otomatisasi (Google Apps Script)
Agar sistem bisa mengirim laporan otomatis ke Email dan Telegram.
1.  Di Google Sheets Anda, klik menu **Extensions (Ekstensi)** > **Apps Script**.
2.  Hapus semua kode yang ada di editor.
3.  Buka file **`Smart_Dairy_Automation.gs`** dan **`Telegram_Integration.gs`** dari folder proyek.
4.  Salin seluruh isi kedua file tersebut dan tempel ke editor Apps Script tadi.
5.  **Yang perlu diubah:**
    *   Cari tulisan `RECIPIENT_EMAIL` dan ganti dengan alamat email Anda.
    *   Cari tulisan `BOT_TOKEN` dan `CHAT_ID` (ikuti instruksi di Langkah 3 untuk mendapatkannya).
6.  Klik ikon **Save (Simpan)**.

---

## Langkah 3: Menghubungkan ke Telegram (Laporan HP)
Agar Anda mendapat laporan langsung di HP.
1.  Buka aplikasi Telegram, cari user bernama **@BotFather**.
2.  Ketik `/newbot` dan ikuti petunjuknya sampai Anda mendapat kode panjang (**API Token**).
3.  Cari user bernama **@userinfobot** di Telegram untuk mendapatkan nomor ID Anda (**Chat ID**).
4.  Masukkan kedua kode tersebut ke dalam script di Langkah 2.

---

## Langkah 4: Mengatur Jadwal Laporan Otomatis
1.  Di halaman Apps Script, klik ikon **Triggers (Pemicu)** yang berbentuk jam di sebelah kiri.
2.  Klik tombol **+ Add Trigger (Tambah Pemicu)** di pojok kanan bawah.
3.  Pilih fungsi: `sendDailyReportWithTelegram`.
4.  Pilih sumber acara: **Time-driven (Berdasarkan waktu)**.
5.  Pilih jenis pemicu: **Day timer (Pemicu hari)**.
6.  Pilih waktu: Misal **5pm to 6pm** (Laporan akan dikirim setiap sore).
7.  Klik **Save**. Jika muncul peringatan keamanan dari Google, klik *Advanced* dan *Go to Maharani (unsafe)* untuk memberi izin.

---

## Langkah 5: Input Data dari HP (AppSheet)
Untuk memudahkan pekerja menginput data tanpa membuka spreadsheet.
1.  Di Google Sheets, klik menu **Extensions** > **AppSheet** > **Create an app**.
2.  Ikuti petunjuk di layar. AppSheet akan otomatis mengenali kolom yang Anda buat.
3.  Download aplikasi **AppSheet** di PlayStore/AppStore dan login dengan akun Google Anda.
4.  Sekarang Anda bisa mengisi data produksi susu atau kesehatan sapi langsung dari kandang!

---

**Tips:** Selalu pastikan Ear Tag sapi yang diinput di sheet `Pemerahan` atau `Kesehatan` sama persis dengan yang ada di sheet `Data_Sapi`.
