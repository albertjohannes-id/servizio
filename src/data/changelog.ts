/**
 * What's new, newest first. The first entry must match `package.json` / `app.json` version
 * and the git tag `v{version}` (run `npm run release:check`).
 * Keep each note to one plain sentence a non-technical user would understand.
 */
export interface ChangelogEntry {
  version: string;
  /** YYYY-MM-DD */
  date: string;
  en: string[];
  id: string[];
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '1.2.16',
    date: '2026-12-16',
    en: [
      'The PIN screen takes less space and scrolls on a short phone.',
      'The required asterisk is red, and the cost field starts empty.',
      'An asset that is on track says On track, the same words as the home filter.',
    ],
    id: [
      'Layar PIN lebih ringkas dan bisa digulir di ponsel yang pendek.',
      'Tanda bintang wajib diisi berwarna merah, dan kolom biaya dimulai kosong.',
      'Aset yang aman tertulis Aman, sama seperti filter di beranda.',
    ],
  },
  {
    version: '1.2.15',
    date: '2026-12-15',
    en: [
      'A service tag is only for a car or a motorcycle.',
      'Each morning, Servizio can email you when a service is overdue. Turn it off under Notifications in Account.',
    ],
    id: [
      'Stiker servis hanya untuk mobil atau motor.',
      'Tiap pagi, Servizio bisa mengirim email saat servis terlambat. Matikan di Notifikasi pada Akun.',
    ],
  },
  {
    version: '1.2.14',
    date: '2026-12-15',
    en: [
      'A bike no longer uses kilometers. Logging a service is a one-off visit.',
      'You can still set a date reminder. Cars and motorcycles keep kilometer tracking.',
    ],
    id: [
      'Sepeda tidak lagi memakai kilometer. Mencatat servis berarti kunjungan sekali jalan.',
      'Pengingat tanggal tetap bisa diatur. Mobil dan motor tetap memakai pelacakan kilometer.',
    ],
  },
  {
    version: '1.2.13',
    date: '2026-12-15',
    en: [
      'Each shape now looks like the original product photo, for a car, motorcycle, bike, air conditioner, water heater, or other item.',
      'A color tints that photo. Leave the first color swatch selected to keep the photo as it is.',
    ],
    id: [
      'Setiap bentuk kini tampil seperti foto produk aslinya, untuk mobil, motor, sepeda, AC, pemanas air, atau barang lain.',
      'Warna mewarnai foto itu. Biarkan pilihan warna pertama agar foto tetap seperti aslinya.',
    ],
  },
  {
    version: '1.2.12',
    date: '2026-12-15',
    en: [
      'On add and edit, you can change an asset’s shape and color. The original photo stays until you pick one.',
      'A car, motorcycle, bike, air conditioner, water heater, or other item each has its own shapes, including a central or window air conditioner.',
    ],
    id: [
      'Saat menambah atau mengubah aset, kamu bisa mengganti bentuk dan warnanya. Foto asli tetap tampil sampai kamu memilih.',
      'Mobil, motor, sepeda, AC, pemanas air, atau barang lain punya bentuknya sendiri, termasuk AC sentral atau AC jendela.',
    ],
  },
  {
    version: '1.2.11',
    date: '2026-12-15',
    en: [
      'Home filters are Overdue, Due soon, and On track, and all three start selected.',
      'Bike brands now include Camp, Cervelo, Colnago, Dahon, Element, Fnhon, and Liv. Shops include Bintang Buana Berjaya. Brands, dealers, and shops are listed from A to Z.',
      'Install app is in Appearance, with the home layout.',
    ],
    id: [
      'Filter beranda kini Terlambat, Segera, dan Aman, dan ketiganya mulai dalam keadaan dipilih.',
      'Merek sepeda kini mencakup Camp, Cervelo, Colnago, Dahon, Element, Fnhon, dan Liv. Bengkel mencakup Bintang Buana Berjaya. Merek, dealer, dan bengkel diurutkan dari A ke Z.',
      'Pasang aplikasi ada di Tampilan, bersama pengaturan tata letak beranda.',
    ],
  },
  {
    version: '1.2.10',
    date: '2026-12-15',
    en: [
      'A receipt or a service tag can now be a photo or a PDF.',
      'Next-service shortcuts are 1, 3, 6, 12, 18, and 24 months.',
      'Account no longer repeats language, what changed, or the version. Those stay in the top bar.',
    ],
    id: [
      'Nota atau stiker servis kini bisa berupa foto atau PDF.',
      'Pintasan servis berikutnya kini 1, 3, 6, 12, 18, dan 24 bulan.',
      'Akun tidak lagi mengulang bahasa, daftar perubahan, atau versi. Semuanya tetap di bilah atas.',
    ],
  },
  {
    version: '1.2.9',
    date: '2026-12-14',
    en: [
      'Home and Account now have a top bar and a floating bar at the bottom: Home, Add, and Account.',
      'Language is one badge. Tap EN to switch to ID, and tap again to switch back.',
      'Tap the version in the top bar to open what changed in each version.',
    ],
    id: [
      'Beranda dan Akun kini punya bilah atas dan bilah mengambang di bawah: Beranda, Tambah, dan Akun.',
      'Bahasa kini satu lencana. Ketuk EN untuk ganti ke ID, ketuk lagi untuk kembali.',
      'Ketuk versi di bilah atas untuk membuka daftar perubahan tiap versi.',
    ],
  },
  {
    version: '1.2.8',
    date: '2026-12-14',
    en: [
      'The guides now match the installable app, including the Android install dialog and the iPhone and iPad steps.',
    ],
    id: [
      'Panduan kini sesuai dengan aplikasi yang bisa dipasang, termasuk dialog pasang di Android dan langkah di iPhone serta iPad.',
    ],
  },
  {
    version: '1.2.7',
    date: '2026-12-14',
    en: [
      'Servizio can now be installed on your phone from the browser, and it opens like an app.',
      'On iPhone and iPad, Install shows the exact taps: Share, then Add to Home Screen.',
      'Once installed, the app shell still opens when you are offline. Your records were already stored on the device.',
    ],
    id: [
      'Servizio kini bisa dipasang di ponsel dari browser, dan terbuka seperti aplikasi.',
      'Di iPhone dan iPad, Pasang menampilkan langkahnya: Bagikan, lalu Tambahkan ke Layar Utama.',
      'Setelah dipasang, aplikasi tetap bisa dibuka saat offline. Catatanmu memang sudah tersimpan di perangkat.',
    ],
  },
  {
    version: '1.2.6',
    date: '2026-11-18',
    en: [
      'The verification code is now entered in six boxes, like a one-time PIN. Your phone can still suggest the code from the email.',
      'The verification email shows the code once, near the top, so it reads more clearly.',
      'Fixed a white strip at the bottom of the page on some Android phones.',
      'Fixed “Create PIN” showing twice on the PIN screen.',
    ],
    id: [
      'Kode verifikasi kini dimasukkan di enam kotak, seperti PIN sekali pakai. Ponsel tetap bisa menyarankan kodenya dari email.',
      'Email verifikasi menampilkan kode sekali, di bagian atas, agar lebih jelas.',
      'Diperbaiki: garis putih di bagian bawah halaman pada beberapa ponsel Android.',
      'Diperbaiki: “Buat PIN” tampil dua kali di layar PIN.',
    ],
  },
  {
    version: '1.2.5',
    date: '2026-11-18',
    en: [
      'The verification email is simpler and clearer, so Gmail and other mail apps can suggest the code for you. The code is in the subject and at the top of the email.',
      'The email also explains what to do if no suggestion appears: copy the code and paste it into the app.',
    ],
    id: [
      'Email verifikasi kini lebih sederhana dan jelas, sehingga Gmail dan aplikasi email lain bisa menyarankan kodenya. Kode ada di subjek dan di bagian atas email.',
      'Email juga menjelaskan apa yang dilakukan jika saran tidak muncul: salin kodenya lalu tempel di aplikasi.',
    ],
  },
  {
    version: '1.2.4',
    date: '2026-11-18',
    en: [
      'On the home screen, tap Overdue, Due soon, On track or No schedule to show only those assets. Tap more to add them, and “Show all” brings everything back.',
      'With 3 assets per row, the pictures are now bigger.',
      'A blue verified badge now appears next to “Email verified”.',
      'New Log out button at the bottom of Account. It asks first and makes clear that ALL data on this device is deleted; your cloud copy stays and returns when you sign in again.',
      'The asset page shows “-” when there are no reminders.',
      'Fixed: something you saved while the app was syncing could be lost. It is now always kept and sent to the cloud right after.',
    ],
    id: [
      'Di layar utama, ketuk Terlambat, Segera, Aman, atau Belum jadwal untuk menampilkan aset itu saja. Ketuk yang lain untuk menambah, dan “Tampilkan semua” mengembalikan semuanya.',
      'Dengan 3 aset per baris, gambarnya kini lebih besar.',
      'Lencana terverifikasi biru kini muncul di samping “Email terverifikasi”.',
      'Tombol Keluar baru di bagian bawah Akun. Akan bertanya dulu dan menegaskan bahwa SEMUA data di perangkat ini dihapus; salinan cloud tetap ada dan kembali saat kamu masuk lagi.',
      'Halaman aset menampilkan “-” jika belum ada pengingat.',
      'Diperbaiki: data yang kamu simpan saat aplikasi sedang sinkronisasi bisa hilang. Kini selalu tersimpan dan langsung dikirim ke cloud sesudahnya.',
    ],
  },
  {
    version: '1.2.3',
    date: '2026-11-18',
    en: [
      'When you verify your email, your phone can now suggest the code from the email above the keyboard, so you can fill it in with one tap.',
    ],
    id: [
      'Saat memverifikasi email, ponselmu kini bisa menyarankan kode dari email di atas keyboard, jadi cukup satu ketukan untuk mengisinya.',
    ],
  },
  {
    version: '1.2.2',
    date: '2026-11-18',
    en: [
      'The quick month buttons (+1m to +6m) now fit on one row, even on small phones.',
      'Removed the “Add schedule” button from the asset page. You can still set reminders from Edit.',
    ],
    id: [
      'Tombol bulan cepat (+1bln sampai +6bln) kini muat dalam satu baris, juga di ponsel kecil.',
      'Tombol “Tambah jadwal” dihapus dari halaman aset. Pengingat tetap bisa diatur lewat Ubah.',
    ],
  },
  {
    version: '1.2.1',
    date: '2026-11-18',
    en: [
      'After saving a service record, the back arrow now takes you to Home instead of back to the form.',
      'Same fix after saving a km update, editing an asset, or archiving one.',
      'New accounts no longer see the “What’s new” pop-up on their first visit.',
      'Service records on an asset are now listed by service date, newest first.',
    ],
    id: [
      'Setelah menyimpan catatan servis, tombol kembali kini membawamu ke Beranda, bukan ke formulir lagi.',
      'Perbaikan yang sama setelah menyimpan km, mengubah aset, atau mengarsipkannya.',
      'Akun baru tidak lagi melihat pop-up “Yang baru” saat pertama kali masuk.',
      'Catatan servis pada aset kini diurutkan menurut tanggal servis, yang terbaru di atas.',
    ],
  },
  {
    version: '1.2.0',
    date: '2026-11-18',
    en: [
      'Press Enter to continue after typing your email, and to verify your code.',
      'Signing in with an email you already registered now loads your data automatically.',
      'New “What’s new” page in Account, so you can see what changed in each version.',
    ],
    id: [
      'Tekan Enter untuk lanjut setelah mengetik email, dan untuk memverifikasi kode.',
      'Masuk dengan email yang sudah terdaftar kini memuat datamu secara otomatis.',
      'Halaman “Yang baru” di Akun, supaya kamu tahu apa yang berubah di tiap versi.',
    ],
  },
  {
    version: '1.1.0',
    date: '2026-11-05',
    en: [
      'Your assets now sync across devices after you verify your email.',
      'Receipt and service tag photos are saved in the cloud and follow you to a new device.',
      'You can add, change, or remove photos on a past service record.',
      'Simpler asset details and editing, and a tidier home screen.',
      'Servizio now lives at servizio.ai.id.',
    ],
    id: [
      'Asetmu kini tersinkron di semua perangkat setelah email diverifikasi.',
      'Foto nota dan stiker servis tersimpan di cloud dan ikut ke perangkat baru.',
      'Kamu bisa menambah, mengganti, atau menghapus foto di catatan servis lama.',
      'Detail dan pengeditan aset lebih sederhana, tampilan beranda lebih rapi.',
      'Servizio kini ada di servizio.ai.id.',
    ],
  },
  {
    version: '1.0.0',
    date: '2026-08-20',
    en: [
      'First release: track cars, motorcycles, AC, water heaters, and more in one place.',
      'See what is due soon or overdue, by date, by km, or both.',
      'Log services and odometer readings, with cost, vendor, and photos.',
      'Protected by a PIN on your device. English and Indonesian.',
    ],
    id: [
      'Rilis pertama: catat mobil, motor, AC, water heater, dan lainnya di satu tempat.',
      'Lihat mana yang segera jatuh tempo atau terlambat, berdasarkan tanggal, km, atau keduanya.',
      'Catat servis dan odometer, lengkap dengan biaya, bengkel, dan foto.',
      'Dilindungi PIN di perangkatmu. Tersedia dalam bahasa Inggris dan Indonesia.',
    ],
  },
];
