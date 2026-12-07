// =======================================================================
// KONFIGURASI SEKOLAH / KLIEN - ABSENSI GURU PRO
// Cukup edit file ini saja untuk setiap sekolah baru.
// Saat ada update fitur di masa depan, cukup timpa file index.html saja.
// =======================================================================

window.SCHOOL_CONFIG = {
    // 1. IDENTITAS SEKOLAH
    namaSekolah: "TK Restu Ibu",
    subJudul: "SISTEM PRESENSI GURU",
    namaAplikasi: "Absensi Guru Pro",

    // Bisa pakai link URL gambar atau file lokal "./logo.png" di folder GitHub yang sama
    logoUrl: "https://github.com/murymaruf83/absensi-tk-restu-ibu/blob/main/Logo%20TK%20Restu%20Ibu.png?raw=true",
    contohNip: "Contoh: 001/RI/2026"",

    // 2. ID UNIK DATABASE
    // Wajib dibedakan tiap sekolah jika memakai 1 Firebase bersama
    // Pastikan nama ini SAMA dengan path di Firestore Rules sekolah tersebut
    uniqueAppId: "absensi-tk-restu-ibu",

    // 3. KEAMANAN ANTI-PEMBAJAKAN (Kunci Domain)
    // Ubah enableDomainLock menjadi true setelah di-upload ke GitHub Pages / Domain Sekolah
    enableDomainLock: false,
    allowedDomains: [
        "murymaruf83.github.io",
        "localhost",
        "127.0.0.1"
    ],

    // 4. KREDENSIAL FIREBASE SEKOLAH
    // Salin dari Firebase Console -> Project Settings -> Your apps (Web)
    // Biarkan default ("ISI_...") jika hanya ingin menjalankan Mode Demo
    firebaseConfig: {
        apiKey: "AIzaSyCydKunsKycdD1Q5vw8jjb5X0Dmd-Kb-D4",
		  authDomain: "absensi-tk-restu-ibu.firebaseapp.com",
		  projectId: "absensi-tk-restu-ibu",
		  storageBucket: "absensi-tk-restu-ibu.firebasestorage.app",
		  messagingSenderId: "690107811920",
		  appId: "1:690107811920:web:874b82336d63eb1ed8e955"
    }
};
