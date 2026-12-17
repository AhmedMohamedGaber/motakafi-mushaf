# Provenance

Where the page images in this repository come from, how they were made, and on what terms they may be used.

## Hafs 'an Asim — `images/hafs/`, `pages.json`

The Hafs set is the Madinah mushaf pages from the King Fahd Glorious Qur'an Printing Complex's Hafs edition, 604 pages, published as 654 × 960 WebP in `images/hafs/001.webp` to `604.webp` with `pages.json` as its manifest. The set was published before this record was started, so no source file was kept and no PDF hash can be recorded for it; the other five sets below each name their source file, edition and SHA-256. The images were cropped and resized to 654 × 960 and not otherwise altered.

---

## Warsh 'an Nafi' — `images/warsh/`, `pages.warsh.json`

| | |
| --- | --- |
| Source | https://cdn.quran.ws/KFGQPC/resources/quran-qiraat/warsh39-1/warsh39-1.pdf |
| Publisher | King Fahd Glorious Qur'an Printing Complex (KFGQPC / مجمع الملك فهد لطباعة المصحف الشريف), Madinah |
| Edition | KFGQPC Warsh mushaf, file `warsh39-1.pdf` — the Complex's own Warsh 'an Nafi' edition of the Madinah mushaf |
| File size | 234,137,763 bytes |
| SHA-256 | `f33a6e55530548d9cbf7e0ab6d8154ba46eea12d227208ce849915b808850074` |
| Pages in the PDF | 640 |
| Pages in this set | 604 |
| Output | `images/warsh/001.webp` to `604.webp`, 654 × 960, WebP lossy, quality 82 |

### Which PDF pages are in the set

The PDF is 640 pages, but only 604 of them are Quran pages. The set is those 604 pages and nothing else.

| PDF pages | Content | In this set |
| --- | --- | --- |
| 1-3 | Front matter: title page and the Complex's publication pages | No |
| 4-607 | The mushaf, printed page 1 to page 604 | Yes — all 604 |
| 608-640 | Back matter: certificate pages, the juz and page index tables, the council page, and a blank page | No |

The mapping is `printed page = PDF page - 3`. It was read off the printed footer page numbers in the scan itself, at PDF pages 6, 100, 200, 300, 400, 500, 600, 606 and 607, which print 3, 97, 197, 297, 397, 497, 597, 603 and 604. PDF page 4 prints 1 and is Al-Fatihah in its ornamental frame; PDF page 607 prints 604 and carries Al-Ikhlas, Al-Falaq and An-Nas.

The page numbers in this set are the printed Warsh page numbers. They are **not** Hafs page numbers: the two riwayat divide the text differently because their ayah counts differ, so page 100 of Warsh is a different place in the Quran from page 100 of Hafs.

### How the images were made

Each page was taken from the page image embedded in the PDF itself (1531 × 2189 px, about 288 dpi), so no page was re-photographed or upscaled. All 604 pages were cut with one fixed crop box, measured as the union of the printed area across the whole set, so every page keeps the same scale and position as its neighbours; the printed border, the surah headings, the side markers and the footer page number are all inside the crop. Each crop was resized with Lanczos to 654 × 960 and encoded as WebP at quality 82.

Nothing was added or retouched: no watermark, no recolouring, no cropping of the text, no page from any other source.

### Licence basis

The Complex publishes its digital mushaf for free use, and its stated usage rights are what this set relies on. In its own terms, the digital files may be used free of charge in personal and individual work, in the work of government departments and agencies, in the publications of private and national institutions, and in Quran printing, digital publishing, media use, and use in websites, software and similar media, inside the Kingdom and outside it. The one right it reserves is physical: printing mushafs inside Saudi Arabia other than at the Complex, and importing them for commercial sale there, are restricted by Royal Decree No. 136/8 (1/2/1406 AH) and Royal Decree No. 9/B/46356 (28/9/1424 AH).

This repository uses the pages digitally only, and does not print or sell printed mushafs.

The statement is published by the Complex at <https://qurancomplex.gov.sa>. It is reproduced in full, in Arabic and English, in the quran.ws licensing documentation at <https://quran.ws/docs/reference/licensing/> and in the quran-svg NOTICE at <https://github.com/quranpedia/quran-svg/blob/main/NOTICE.md>, which is where the wording above was read.

### No rights claimed

This repository claims no ownership of and grants no licence over these images. They remain the Complex's edition, and are re-published here as WebP files plus a URL manifest so that apps can load them from a CDN. Anyone using them is bound by the Complex's terms, summarised above. The credit for the mushaf belongs to the King Fahd Glorious Qur'an Printing Complex.

---

## Qalun 'an Nafi' — `images/qalun/`, `pages.qalun.json`

| | |
| --- | --- |
| Source | https://cdn.quran.ws/KFGQPC/resources/quran-qiraat/qaloun-1/qaloun-1.pdf |
| Publisher | King Fahd Glorious Qur'an Printing Complex (KFGQPC), Madinah |
| Edition | KFGQPC Qalun mushaf, file `qaloun-1.pdf` |
| File size | 242,085,976 bytes |
| SHA-256 | `57386a907a400bbad0cbc16002acb314db08350b5c5aabd43a6362085fb306cc` |
| Pages in the PDF | 640 |
| Pages in this set | 604 |
| Output | `images/qalun/001.webp` to `604.webp`, 654 × 960, WebP lossy, quality 82 |

The PDF is 640 pages; 604 are Quran pages and 36 are not.

| PDF pages | Content | In this set |
| --- | --- | --- |
| 1-3 | Front matter: title pages | No |
| 4-607 | The mushaf, printed page 1 to page 604 | Yes — all 604 |
| 608-640 | Back matter: notes on the edition, the juz and page index tables, certificate and blank pages | No |

Mapping: `printed page = PDF page - 3`, read from the printed footer numbers at PDF pages 6, 100, 300 and 607, which print 3, 97, 297 and 604. PDF page 4 prints 1 and is Al-Fatihah; PDF page 607 prints 604 and carries Al-Ikhlas, Al-Falaq and An-Nas.

The page numbers are Qalun page numbers, not Hafs page numbers; a page number means something only inside its own riwayah.

Method and terms are the same as the Warsh set above: cut from the PDF's own embedded page images (about 288 dpi) with one fixed crop box shared by the whole set, resized with Lanczos to 654 × 960, encoded as WebP at quality 82, nothing added or retouched. It is used under the Complex's stated usage rights, and this repository claims no ownership of and grants no licence over it.

---

## Shu'bah 'an Asim — `images/shubah/`, `pages.shubah.json`

| | |
| --- | --- |
| Source | https://cdn.quran.ws/KFGQPC/resources/quran-qiraat/shuba-1/shuba-1.pdf |
| Publisher | King Fahd Glorious Qur'an Printing Complex (KFGQPC), Madinah |
| Edition | KFGQPC Shu'bah mushaf, file `shuba-1.pdf` |
| File size | 231,035,551 bytes |
| SHA-256 | `51cc438eb199ee3fa379dbd1ca35b4abcf2d1a4ad778f52dfdcdc9df1a564d05` |
| Pages in the PDF | 640 |
| Pages in this set | 604 |
| Output | `images/shubah/001.webp` to `604.webp`, 654 × 960, WebP lossy, quality 82 |

The PDF is 640 pages; 604 are Quran pages and 36 are not.

| PDF pages | Content | In this set |
| --- | --- | --- |
| 1-3 | Front matter: title pages | No |
| 4-607 | The mushaf, printed page 1 to page 604 | Yes — all 604 |
| 608-640 | Back matter: notes on the edition, the juz and page index tables, certificate and blank pages | No |

Mapping: `printed page = PDF page - 3`, read from the printed footer numbers at PDF pages 6, 100, 300 and 607, which print 3, 97, 297 and 604. PDF page 4 prints 1 and is Al-Fatihah; PDF page 607 prints 604 and carries Al-Ikhlas, Al-Falaq and An-Nas.

The page numbers are Shu'bah page numbers, not Hafs page numbers; a page number means something only inside its own riwayah.

Method and terms are the same as the Warsh set above: cut from the PDF's own embedded page images (about 288 dpi) with one fixed crop box shared by the whole set, resized with Lanczos to 654 × 960, encoded as WebP at quality 82, nothing added or retouched. Used under the Complex's stated usage rights; this repository claims no ownership of and grants no licence over it.

---

## Al-Duri 'an Abi 'Amr — `images/duri/`, `pages.duri.json`

| | |
| --- | --- |
| Source | https://cdn.quran.ws/KFGQPC/resources/quran-qiraat/douri-1/douri-1.pdf |
| Publisher | King Fahd Glorious Qur'an Printing Complex (KFGQPC), Madinah |
| Edition | KFGQPC Al-Duri mushaf, file `douri-1.pdf` |
| File size | 259,685,371 bytes |
| SHA-256 | `918f24f92104407712224ebb0f3172f8c18f33dbddd1db85d16c3705e4644ea0` |
| Pages in the PDF | 640 |
| Pages in this set | 604 |
| Output | `images/duri/001.webp` to `604.webp`, 654 × 960, WebP lossy, quality 82 |

The PDF is 640 pages; 604 are Quran pages and 36 are not.

| PDF pages | Content | In this set |
| --- | --- | --- |
| 1-3 | Front matter: title pages | No |
| 4-607 | The mushaf, printed page 1 to page 604 | Yes — all 604 |
| 608-640 | Back matter: notes on the edition, the juz and page index tables, certificate and blank pages | No |

Mapping: `printed page = PDF page - 3`, read from the printed footer numbers at PDF pages 6, 100, 300 and 607, which print 3, 97, 297 and 604. PDF page 4 prints 1 and is Al-Fatihah; PDF page 607 prints 604 and carries Al-Ikhlas, Al-Falaq and An-Nas.

The page numbers are Al-Duri page numbers, not Hafs page numbers; a page number means something only inside its own riwayah.

Method and terms are the same as the Warsh set above: cut from the PDF's own embedded page images (about 288 dpi) with one fixed crop box shared by the whole set, resized with Lanczos to 654 × 960, encoded as WebP at quality 82, nothing added or retouched. Used under the Complex's stated usage rights; this repository claims no ownership of and grants no licence over it.

---

## Al-Susi 'an Abi 'Amr — `images/susi/`, `pages.susi.json`

| | |
| --- | --- |
| Source | https://cdn.quran.ws/KFGQPC/resources/quran-qiraat/sousi-1/sousi-1.pdf |
| Publisher | King Fahd Glorious Qur'an Printing Complex (KFGQPC), Madinah |
| Edition | KFGQPC Al-Susi mushaf, file `sousi-1.pdf` |
| File size | 212,948,986 bytes |
| SHA-256 | `265b50e718bedec3df1a9ece77480baeec22f73137fa3a01ab6efc071a65005a` |
| Pages in the PDF | 624 |
| Pages in this set | 604 |
| Output | `images/susi/001.webp` to `604.webp`, 654 × 960, WebP lossy, quality 82 |

This PDF is 624 pages, not 640: 604 Quran pages and 20 pages that are not Quran pages.

| PDF pages | Content | In this set |
| --- | --- | --- |
| 1-3 | Front matter: title pages | No |
| 4-607 | The mushaf, printed page 1 to page 604 | Yes — all 604 |
| 608-624 | Back matter: notes on the edition, the juz and page index tables, certificate and blank pages | No |

Mapping: `printed page = PDF page - 3`, read from the printed footer numbers at PDF pages 6, 100, 300, 600, 601 and 602, which print 3, 97, 297, 597, 598 and 599. PDF page 4 prints 1 and is Al-Fatihah; PDF page 607 prints 604 and carries Al-Ikhlas, Al-Falaq and An-Nas.

The page numbers are Al-Susi page numbers, not Hafs page numbers; a page number means something only inside its own riwayah.

Method and terms are the same as the Warsh set above: cut from the PDF's own embedded page images (about 288 dpi) with one fixed crop box shared by the whole set, resized with Lanczos to 654 × 960, encoded as WebP at quality 82, nothing added or retouched. Used under the Complex's stated usage rights; this repository claims no ownership of and grants no licence over it.
