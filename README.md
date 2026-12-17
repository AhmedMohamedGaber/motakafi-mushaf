<p align="center"><img src="docs/logo.png" alt="معتكفي" width="240"></p>

# Quran Mushaf Page Images

[![CDN: jsDelivr](https://img.shields.io/badge/CDN-jsDelivr-e8752a.svg)](https://www.jsdelivr.com/package/gh/AhmedMohamedGaber/motakafi-mushaf)
[![pages](https://img.shields.io/badge/pages-604-2f7d4f.svg)](#image-specifications)
[![format](https://img.shields.io/badge/format-WebP-1f6f8b.svg)](#image-specifications)
[![size](https://img.shields.io/badge/654%C3%97960-px-5b4bb7.svg)](#image-specifications)
[![manifest](https://img.shields.io/badge/manifest-pages.json-8a6d3b.svg)](#the-api-pagesjson)

The complete Madinah mushaf as page images, in six riwayat: Hafs, Warsh, Qalun, Shu'bah, al-Duri and al-Susi. Every set is 604 pages, one WebP file per page, 654 × 960, served from the jsDelivr CDN. There is no server to run and no API key to get. One JSON manifest per set lists every page URL, and a single URL pattern builds any page. Hafs is the default set and keeps `pages.json`.

**Manifest (the API):** https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json

**Image URL pattern:** `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/{page}.webp`

**Landing page:** https://ahmedmohamedgaber.github.io/motakafi-mushaf/

| | | |
| --- | --- | --- |
| ![Mushaf page 1, Al-Fatihah](https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/001.webp) | ![Mushaf page 2, the opening of Al-Baqarah](https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/002.webp) | ![Mushaf page 604, Al-Ikhlas, Al-Falaq and An-Nas](https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/604.webp) |
| Page 1, Al-Fatihah | Page 2, the opening of Al-Baqarah | Page 604, Al-Ikhlas, Al-Falaq, An-Nas |

---

## What it is

A static image set for Quran apps, mushaf readers, hifz trackers, print previews and teaching tools. If you were looking for Quran page images, mushaf page images, a Quran image API or the Quran in WebP on a free CDN, this repository is that: image files plus a URL list, nothing to install.

| | |
| --- | --- |
| 6 riwayat, 604 pages each | Hafs (`pages.json`, `images/hafs/`), Warsh, Qalun, Shu'bah, al-Duri, al-Susi, 654 × 960 WebP |
| Hafs page images | `images/hafs/001.webp` to `images/hafs/604.webp` |
| Manifest | [`pages.json`](pages.json), 84 KB, page number to CDN URL |
| Total size | about 172 MB of images: 97 MB Hafs, 75 MB Warsh |
| Delivery | jsDelivr CDN, CORS open, browser cache 7 days |
| Access | plain HTTPS GET, no key, no rate limit from this repository |

---

## Riwayat in this repository

Riwayat are published here, each in its own folder with its own manifest. Every set is 654 × 960 WebP, one file per page, named `001.webp` up to the set's last page.

| Riwayah | Pages | Images | Manifest | Files |
| --- | --- | --- | --- | --- |
| Hafs 'an Asim | 604 | `images/hafs/` | [`pages.json`](pages.json) | `001.webp` to `604.webp` |
| Warsh 'an Nafi' | 604 | `images/warsh/` | [`pages.warsh.json`](pages.warsh.json) | `001.webp` to `604.webp` |
| Qalun 'an Nafi' | 604 | `images/qalun/` | [`pages.qalun.json`](pages.qalun.json) | `001.webp` to `604.webp` |
| Shu'bah 'an Asim | 604 | `images/shubah/` | [`pages.shubah.json`](pages.shubah.json) | `001.webp` to `604.webp` |
| Al-Duri 'an Abi 'Amr | 604 | `images/duri/` | [`pages.duri.json`](pages.duri.json) | `001.webp` to `604.webp` |
| Al-Susi 'an Abi 'Amr | 604 | `images/susi/` | [`pages.susi.json`](pages.susi.json) | `001.webp` to `604.webp` |

[`riwayat.json`](riwayat.json) lists both sets with their manifest and image base URL.

**A page number does not carry across riwayat.** Page 100 in Warsh is not page 100 in Hafs: the two divide the text into pages differently, because their ayah counts differ. A page number means something only inside its own set, so never take a page number from one riwayah and use it in another. Carry the surah and ayah, and look the page up in that riwayah's own manifest.

The Warsh pages come from the King Fahd Glorious Qur'an Printing Complex's own Warsh edition. [`PROVENANCE.md`](PROVENANCE.md) records the source, the edition, the licence basis and the PDF's SHA-256.

---

## The API: `pages.json`

`pages.json` is the Hafs set, the default. Every other riwayah has a manifest of the same shape: `pages.warsh.json`, `pages.qalun.json`, `pages.shubah.json`, `pages.duri.json`, `pages.susi.json`. `riwayat.json` lists all six with their manifest and image base URL.

`pages.json` is the whole API. One GET returns every page number with its ready-made CDN URL, so a client never has to build a string.

```bash
curl https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json
```

```json
{
  "status": "success",
  "total_pages": 604,
  "pages": [
    {
      "page_number": 1,
      "page_url": "https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/001.webp"
    }
  ]
}
```

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | string | `"success"` when the manifest was generated correctly |
| `total_pages` | number | always `604` |
| `pages` | array | one entry per page, in mushaf page order |
| `pages[].page_number` | number | 1 to 604 |
| `pages[].page_url` | string | absolute jsDelivr URL for that page |

Read it in a browser and preload the first two pages:

```js
const manifest = await fetch(
  'https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json'
).then((r) => r.json());

for (const { page_url } of manifest.pages.slice(0, 2)) {
  new Image().src = page_url;
}
```

Read it in Python:

```python
import json, urllib.request

url = "https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json"
manifest = json.load(urllib.request.urlopen(url))

print(manifest["total_pages"], manifest["pages"][603]["page_url"])
```

---

## Image URLs

One pattern covers the mushaf. `{page}` is the page number from `001` to `604`, zero-padded to three digits.

```
https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/{page}.webp
```

| Page | URL |
| --- | --- |
| 1 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/001.webp` |
| 2 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/002.webp` |
| 100 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/100.webp` |
| 604 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/604.webp` |

Page 1 is Al-Fatihah and page 604 is the last page of the mushaf. Every image is a full page as printed, with its own page number in the footer, so page order is the mushaf's page order and no other mapping is needed.

---

## Usage

**HTML**

```html
<img
  src="https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/001.webp"
  width="654" height="960" loading="lazy"
  alt="Quran mushaf page 1, Al-Fatihah">
```

**JavaScript**

```js
const BASE = 'https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images';

const pageUrl = (n) => `${BASE}/${String(n).padStart(3, '0')}.webp`;

document.querySelector('img').src = pageUrl(42);
```

**Python**

```python
BASE = "https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images"

def page_url(n: int) -> str:
    return f"{BASE}/{n:03d}.webp"

print(page_url(604))
```

**React Native, Flutter, Swift, Kotlin:** the same string. Pass it to `<Image source={{ uri }}>`, `Image.network(url)`, `AsyncImage` or your image loader.

---

## Image specifications

| Property | Value |
| --- | --- |
| Pages | 604 per set, the complete mushaf |
| Format | WebP, lossy, with alpha channel |
| Dimensions | 654 × 960 px, portrait |
| File size | 148 KB to 236 KB per page, 165 KB average |
| Total image size | about 97 MB for the Hafs set, 75 MB for the Warsh set |
| File names | `001.webp` to `604.webp`, zero-padded to three digits |
| Page 1 and page 604 | Al-Fatihah, and Al-Ikhlas, Al-Falaq, An-Nas |
| Layout | Madinah mushaf page: ornamental border, surah heading, verse markers, page number in the footer |

GitHub reports the repository at about 102 MB for the Hafs set alone, which counts git data on top of the 97 MB of images; the Warsh set adds its own 75 MB of images and the git objects for them.

---

## Caching and performance

What the CDN returns for a page image, measured on this repository:

```
HTTP/2 200
content-type: image/webp
content-length: 239256
cache-control: public, max-age=604800, s-maxage=43200
access-control-allow-origin: *
cross-origin-resource-policy: cross-origin
accept-ranges: bytes
```

- **Browser cache:** `max-age=604800` is 7 days, so a page a reader has already opened usually returns without a request.
- **Edge cache:** `s-maxage=43200` is 12 hours on the jsDelivr edge, so repeat loads land on a nearby node instead of GitHub.
- **CORS:** `access-control-allow-origin: *` means `fetch`, `XMLHttpRequest` and canvas work from any origin, with no proxy.
- **`@main` moves:** the URLs point at the branch. Pin a commit instead of the branch when you need a frozen copy: replace `@main` with `@6b49875` and the same paths keep serving that revision.
- **Load what is shown:** a full mushaf is about 97 MB. Lazy-load images, preload the next page or two, and never fetch all 604 at once.
- **Set `width` and `height`:** 654 × 960 keeps the layout stable while a page loads and prevents reflow when a reader turns the page.
- **Ranges:** `accept-ranges: bytes` lets a client resume a partial download.
- **Fallback:** `https://raw.githubusercontent.com/AhmedMohamedGaber/motakafi-mushaf/main/images/hafs/001.webp` serves the same file straight from GitHub, with no CDN in front.

jsDelivr is free for open source projects. For heavy commercial traffic, check jsDelivr's current usage terms, or mirror the images somewhere you control.

---

## Source and attribution

The mushaf pages come from the King Fahd Glorious Qur'an Printing Complex's Madinah editions. Each riwayah comes from its own file at the Complex, cropped to 654 × 960; the source URL, the edition and the PDF's SHA-256 for every set are recorded in [`PROVENANCE.md`](PROVENANCE.md).

---

## License

No ownership is claimed over the page images. They keep their original source, described above, and nothing in this repository grants a license over them.

What remains besides the images is `pages.json` and this README: a list of URLs and the documentation for it. Copy and adapt those freely.

---

## Contributing

Issues and pull requests are welcome for broken URLs, wrong page numbers, manifest errors, documentation fixes and usage examples. Please do not replace the page images with modified versions; they are meant to stay as the source published them.

---

<div dir="rtl">

## العربية

### صور صفحات المصحف كاملة، ٦٠٤ صفحة بصيغة WebP

هذا المستودع يحتوي على صور صفحات المصحف كاملة، ٦٠٤ صفحة، كل صفحة ملف WebP مستقل، جاهزة للعرض في المواقع والتطبيقات مباشرة من شبكة jsDelivr، مع ملف `pages.json` فيه روابط كل الصفحات.

**ملف الروابط (واجهة الاستخدام):**

`https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json`

**نمط رابط الصفحة:**

`https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/{رقم الصفحة}.webp`

رقم الصفحة من `001` إلى `604` بثلاثة أرقام، مثل `001.webp` للفاتحة و`604.webp` لآخر المصحف.

**مثال:**

```html
<img
  src="https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/hafs/001.webp"
  width="654" height="960" loading="lazy"
  alt="صفحة ١ من المصحف">
```

**المواصفات:**

- مقاس كل صفحة: ٦٥٤ × ٩٦٠ بكسل.
- حجم الصفحة: من ١٤٨ إلى ٢٣٦ كيلوبايت، بمتوسط ١٦٥ كيلوبايت.
- الحجم الكامل: نحو ٩٧ ميجابايت.
- الصفحة ١ هي الفاتحة، والصفحة ٦٠٤ هي الإخلاص والفلق والناس.
- الصور تعمل مع `fetch` وcanvas ومن أي نطاق، لأن إعدادات CORS مفتوحة.

**المصدر:** صور المصحف من إصدارات مجمع الملك فهد لطباعة المصحف الشريف بالمدينة المنورة، وكل رواية مأخوذة من ملفها الخاص في المجمع ومقصوصة إلى ٦٥٤ × ٩٦٠، وتفاصيل المصدر والطبعة وبصمة الملف في `PROVENANCE.md`.

**رواية ورش عن نافع:** أُضيفت أيضاً في المجلد `images/warsh/` مع ملف روابط `pages.warsh.json`، ومصدرها نسخة مجمع الملك فهد لطباعة المصحف الشريف برواية ورش، والتفاصيل في `PROVENANCE.md`.

**رواية قالون عن نافع:** أُضيفت أيضاً في المجلد `images/qalun/` مع ملف روابط `pages.qalun.json`، ومصدرها نسخة مجمع الملك فهد لطباعة المصحف الشريف برواية قالون.

**رواية شعبة عن عاصم:** أُضيفت أيضاً في المجلد `images/shubah/` مع ملف روابط `pages.shubah.json`، ومصدرها نسخة مجمع الملك فهد لطباعة المصحف الشريف برواية شعبة.

**رواية الدوري عن أبي عمرو:** أُضيفت أيضاً في المجلد `images/duri/` مع ملف روابط `pages.duri.json`، ومصدرها نسخة مجمع الملك فهد لطباعة المصحف الشريف برواية الدوري.

**رواية السوسي عن أبي عمرو:** أُضيفت أيضاً في المجلد `images/susi/` مع ملف روابط `pages.susi.json`، ومصدرها نسخة مجمع الملك فهد لطباعة المصحف الشريف برواية السوسي.

**تنبيه:** رقم الصفحة في رواية ورش ليس هو رقم الصفحة في رواية حفص، لأن عدد الآيات يختلف بين الروايات، فرقم الصفحة لا يُنقل من رواية إلى أخرى. انقل السورة ورقم الآية، ثم ابحث عن الصفحة في ملف روابط تلك الرواية.

</div>

---

## Page image locations

Every riwayah has its own folder, and the folder is part of the URL:

| Riwayah | Folder |
| --- | --- |
| Hafs 'an Asim | `images/hafs/` |
| Warsh 'an Nafi' | `images/warsh/` |
| Qalun 'an Nafi' | `images/qalun/` |
| Shu'bah 'an Asim | `images/shubah/` |
| Al-Duri 'an Abi 'Amr | `images/duri/` |
| Al-Susi 'an Abi 'Amr | `images/susi/` |

The Hafs pages used to sit directly in `images/` (`images/001.webp`). They now live in `images/hafs/001.webp`; the files themselves are unchanged, byte for byte, and `pages.json` already points at the new paths. Any URL that was built by hand from the old pattern needs `hafs/` added after `images/`; anything that reads `pages.json` needs no change at all.
