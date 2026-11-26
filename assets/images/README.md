# Foto Undangan

Simpan semua foto di folder ini, lalu update path di `config.js` → `images`.

## Saran penamaan & ukuran

| Key di config.js     | File contoh              | Orientasi | Catatan              |
|----------------------|--------------------------|-----------|----------------------|
| cover                | cover.jpg                | vertikal  | berwarna, outdoor    |
| opening              | opening.jpg              | vertikal  | B&W potret           |
| teaser               | teaser.jpg               | vertikal  | B&W                  |
| islamic              | islamic.jpg              | vertikal  | berwarna hangat      |
| bride                | bride.jpg                | vertikal  | potret wanita        |
| brideExtra           | bride-extra.jpg          | vertikal  | tambahan             |
| groom                | groom.jpg                | vertikal  | potret pria          |
| groomExtra           | groom-extra.jpg          | vertikal  | tambahan             |
| story                | story.jpg                | landscape | B&W                  |
| saveTheDate          | save-the-date.jpg        | vertikal  | berwarna             |
| galleryPreview1/2    | gallery-preview-1.jpg    | vertikal  |                      |
| closing / closingBw  | closing.jpg              | vertikal  | color + B&W          |
| footer               | footer.jpg               | vertikal  | B&W                  |
| gallery[]            | gallery-01.jpg … 14.jpg  | campuran  | 10–15 foto           |

## Contoh di config.js

```js
images: {
  cover: "assets/images/cover.jpg",
  opening: "assets/images/opening.jpg",
  // ...
  gallery: [
    "assets/images/gallery-01.jpg",
    "assets/images/gallery-02.jpg",
  ],
}
```

Tips: kompres foto (WebP/JPG ~80% quality, lebar max ~1200px) agar loading ringan.
Saat demo, project memakai URL Unsplash sebagai placeholder.
