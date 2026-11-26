# Musik Latar

Saat ini ada file placeholder `soundtrack.wav` (silence 2 detik) agar tombol musik berfungsi.

1. Ganti dengan lagu MP3 Anda, misalnya `soundtrack.mp3`
2. Update `config.js`:

```js
music: {
  src: "assets/music/soundtrack.mp3",
  title: "Judul Lagu",
  artist: "Nama Artis",
}
```

Catatan: autoplay hanya berjalan setelah tamu menekan **OPEN INVITATION**
(syarat browser iOS/Android). Tombol speaker di kiri bawah untuk play/pause.
