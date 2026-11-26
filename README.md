# Undangan Pernikahan Digital — Putri & Fahmi

Website undangan pernikahan **Putri & Fahmi** (12 Desember 2026), mobile-first. Di desktop tampil sebagai frame ponsel di tengah layar dengan background merah marun gelap.

## Cara menjalankan

```bash
cd wedding
python3 -m http.server 8080
```

Buka: [http://localhost:8080](http://localhost:8080)

Dengan nama tamu:

```
http://localhost:8080/?to=Budi+Santoso
```

## Struktur

```
wedding/
├── index.html
├── config.js               # ★ Semua data & path foto
├── css/styles.css
├── js/main.js
├── assets/
│   ├── images/             # Aset dari Slicing Putri & Fahmi
│   └── music/
├── Slicing Putri & Fahmi/  # Sumber desain/slicing
└── rsvp/
```

## Ganti data

Edit **`config.js`**: nama, tanggal, lokasi, rekening, cerita, path foto, mode RSVP.

## Halaman

1. Cover — foto + logo P&F  
2. Open Invitation — foto + nama tamu + tombol  
3. Profile — Bismillah, The Bride & The Groom  
4. The Story — 4 babak + quote  
5. Save the Date — akad, resepsi, lokasi  
6. Our Moment — preview galeri  
7. RSVP  
8. Wishes  
9. Wedding Gift — rekening + alamat  
10. See You There  

## RSVP

Di `config.js` → `rsvp.mode`: `"local"` | `"appscript"` | `"supabase"`.
