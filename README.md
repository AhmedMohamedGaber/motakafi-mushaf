<p align="center"><a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/"><img src="docs/logo.png" alt="معتكفي" width="260"></a></p>

<h1 align="center">Quran Mushaf Page Images</h1>

<p align="center">The complete Madinah mushaf as page images, 604 pages in each of six riwayat, served from Cloudflare Pages.</p>

<p align="center">
  <a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/"><img alt="Landing page" src="https://img.shields.io/badge/site-open%20the%20site-2f7d4f.svg"></a>
  <img alt="Riwayat" src="https://img.shields.io/badge/riwayat-6-1f6f8b.svg">
  <img alt="Pages" src="https://img.shields.io/badge/pages-604%20per%20set-2f7d4f.svg">
  <img alt="Format" src="https://img.shields.io/badge/format-WebP-5b4bb7.svg">
  <img alt="Page size" src="https://img.shields.io/badge/page-654%C3%97960-8a6d3b.svg">
  <img alt="Host" src="https://img.shields.io/badge/host-Cloudflare%20Pages-f38020.svg">
</p>

<p align="center"><a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/"><img src="docs/screenshot-site.png" alt="The معتكفي site: the mushaf page on one side, the URL pattern and the set numbers on the other" width="860"></a></p>

**Hafs 'an Asim, Warsh 'an Nafi', Qalun 'an Nafi', Shu'bah 'an Asim, al-Duri 'an Abi 'Amr and al-Susi 'an Abi 'Amr.** Every set is 604 pages, one WebP file per page, 654 × 960, taken from the King Fahd Glorious Qur'an Printing Complex's own editions in Madinah. The images are served from Cloudflare Pages on the project's own account, so there is no third-party CDN in the path, no server to run, no build step and no API key. One JSON manifest per set lists every page URL, and a single URL pattern builds any page.

| | |
| --- | --- |
| **Base URL** | `https://motakafi-mushaf.pages.dev` |
| **Site** | https://ahmedmohamedgaber.github.io/motakafi-mushaf/ |
| **Index of all six** | `https://motakafi-mushaf.pages.dev/pages.json` |
| **Hafs manifest** | `https://motakafi-mushaf.pages.dev/pages.hafs.json` |
| **Hafs image pattern** | `https://motakafi-mushaf.pages.dev/images/hafs/{page}.webp` |

---

## The six riwayat

Page 1 of each set, loaded live from the host. Same surah, six printed editions:

| | | |
| :---: | :---: | :---: |
| <img src="https://motakafi-mushaf.pages.dev/images/hafs/001.webp" width="220" alt="Hafs page 1, Al-Fatihah"> | <img src="https://motakafi-mushaf.pages.dev/images/warsh/001.webp" width="220" alt="Warsh page 1, Al-Fatihah"> | <img src="https://motakafi-mushaf.pages.dev/images/qalun/001.webp" width="220" alt="Qalun page 1, Al-Fatihah"> |
| **حفص عن عاصم**<br>Hafs 'an Asim | **ورش عن نافع**<br>Warsh 'an Nafi' | **قالون عن نافع**<br>Qalun 'an Nafi' |
| <img src="https://motakafi-mushaf.pages.dev/images/shubah/001.webp" width="220" alt="Shu'bah page 1, Al-Fatihah"> | <img src="https://motakafi-mushaf.pages.dev/images/duri/001.webp" width="220" alt="Al-Duri page 1, Al-Fatihah"> | <img src="https://motakafi-mushaf.pages.dev/images/susi/001.webp" width="220" alt="Al-Susi page 1, Al-Fatihah"> |
| **شعبة عن عاصم**<br>Shu'bah 'an Asim | **الدوري عن أبي عمرو**<br>Al-Duri 'an Abi 'Amr | **السوسي عن أبي عمرو**<br>Al-Susi 'an Abi 'Amr |

Each set is the page exactly as the Complex printed it: the border, the surah heading, the verse markers and the page number in the footer all belong to that edition. The script, the dotting and the vowel marks change from one riwayah to the next, so a Warsh or Qalun page can look unfamiliar to a reader raised on Hafs. That is the edition, not a fault in the file.

<p align="center"><a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/#riwayat"><img src="docs/screenshot-riwayat.png" alt="The riwayat section of the site with Warsh selected, showing its manifest and image base URL" width="860"></a></p>

### Sets, manifests and sizes

| Riwayah | Folder | Manifest | Size | Average page |
| --- | --- | --- | --- | --- |
| Hafs 'an Asim | `images/hafs/` | [`pages.hafs.json`](pages.hafs.json) | 102 MB | 165 KB |
| Warsh 'an Nafi' | `images/warsh/` | [`pages.warsh.json`](pages.warsh.json) | 75 MB | 122 KB |
| Qalun 'an Nafi' | `images/qalun/` | [`pages.qalun.json`](pages.qalun.json) | 82 MB | 133 KB |
| Shu'bah 'an Asim | `images/shubah/` | [`pages.shubah.json`](pages.shubah.json) | 74 MB | 119 KB |
| Al-Duri 'an Abi 'Amr | `images/duri/` | [`pages.duri.json`](pages.duri.json) | 73 MB | 119 KB |
| Al-Susi 'an Abi 'Amr | `images/susi/` | [`pages.susi.json`](pages.susi.json) | 70 MB | 113 KB |

Each set is 604 files named `001.webp` up to `604.webp`, 654 × 960. All six together are about 477 MB of images. The naming is the same for all six, with no exception for Hafs: one manifest `pages.<slug>.json` and one image folder `images/<slug>/`. Every manifest is served at the same path on the host, so `https://motakafi-mushaf.pages.dev/pages.hafs.json` is the document a client should read.

### A page number does not carry across riwayat

Page 100 in Warsh is not page 100 in Hafs. The sets divide the text differently because their ayah counts differ, so a page number means something only inside its own set. Carry the surah and the ayah, then look the page up in that riwayah's own manifest. This is the mistake to avoid when you add a second set to an app that already had one.

---

## Quick start

Point an image tag at a page:

```html
<img
  src="https://motakafi-mushaf.pages.dev/images/hafs/001.webp"
  width="654" height="960" loading="lazy"
  alt="Quran mushaf page 1, Al-Fatihah">
```

Or read the index of every set:

```bash
curl -s https://motakafi-mushaf.pages.dev/pages.json
```

---

## The API: `pages.json`

`pages.json` is the index. One request tells a client every set the repository publishes, with each set's manifest and image base. It holds no page list of its own.

```json
{
  "status": "success",
  "count": 6,
  "default_riwayah": "hafs",
  "riwayat": [
    {
      "slug": "hafs",
      "name": "Hafs 'an Asim",
      "name_ar": "حفص عن عاصم",
      "total_pages": 604,
      "manifest": "https://motakafi-mushaf.pages.dev/pages.hafs.json",
      "image_base": "https://motakafi-mushaf.pages.dev/images/hafs"
    }
  ]
}
```

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | string | `"success"` when the index was generated correctly |
| `count` | number | how many sets this repository publishes, currently `6` |
| `default_riwayah` | string | the set to open first, `"hafs"` |
| `riwayat` | array | one entry per set: `slug`, `name`, `name_ar`, `total_pages`, `manifest`, `image_base` |

The six entries are the same ones [`riwayat.json`](riwayat.json) carries, without `default_riwayah`, so a client can read either file.

## A set manifest: `pages.<slug>.json`

Each set's manifest is where the pages live, and all six have the same shape.

```json
{
  "status": "success",
  "total_pages": 604,
  "pages": [
    {
      "page_number": 1,
      "page_url": "https://motakafi-mushaf.pages.dev/images/hafs/001.webp"
    }
  ],
  "riwayah": "Hafs 'an Asim",
  "riwayah_ar": "حفص عن عاصم",
  "edition": "KFGQPC Hafs mushaf, Madinah mushaf",
  "dimensions": "654x960",
  "format": "webp",
  "source": null
}
```

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | string | `"success"` when the manifest was generated correctly |
| `total_pages` | number | always `604` |
| `pages` | array | one entry per page, in mushaf page order |
| `pages[].page_number` | number | 1 to 604 |
| `pages[].page_url` | string | absolute URL for that page on the host |
| `riwayah`, `riwayah_ar` | string | the set's name in English and Arabic |
| `edition`, `dimensions`, `format` | string | which Complex edition, `654x960`, `webp` |
| `source` | string or null | the source PDF for the set; `null` for Hafs, whose source file predates the record |

Read a set manifest in a browser and preload its first two pages:

```js
const manifest = await fetch(
  'https://motakafi-mushaf.pages.dev/pages.hafs.json'
).then((r) => r.json());

for (const { page_url } of manifest.pages.slice(0, 2)) {
  new Image().src = page_url;
}
```

Read it in Python:

```python
import json, urllib.request

url = "https://motakafi-mushaf.pages.dev/pages.hafs.json"
manifest = json.load(urllib.request.urlopen(url))

print(manifest["total_pages"], manifest["pages"][603]["page_url"])
```

Each set manifest is about 88 KB. The index `pages.json` is about 2 KB.

---

## Image URLs

One pattern covers a set. `{page}` is the page number from `001` to `604`, zero-padded to three digits, and `{slug}` is the folder name.

```
https://motakafi-mushaf.pages.dev/images/{slug}/{page}.webp
```

| Riwayah | `{slug}` | Example |
| --- | --- | --- |
| Hafs 'an Asim | `hafs` | `.../images/hafs/001.webp` |
| Warsh 'an Nafi' | `warsh` | `.../images/warsh/001.webp` |
| Qalun 'an Nafi' | `qalun` | `.../images/qalun/001.webp` |
| Shu'bah 'an Asim | `shubah` | `.../images/shubah/001.webp` |
| Al-Duri 'an Abi 'Amr | `duri` | `.../images/duri/001.webp` |
| Al-Susi 'an Abi 'Amr | `susi` | `.../images/susi/001.webp` |

Page 1 is Al-Fatihah and page 604 is the last page of the mushaf, in every set. Each image is a full page as printed, with its own page number in the footer, so page order is the mushaf's page order and no other mapping is needed.

---

## Usage

**JavaScript**

```js
const BASE = 'https://motakafi-mushaf.pages.dev/images';

const pageUrl = (riwayah, n) =>
  `${BASE}/${riwayah}/${String(n).padStart(3, '0')}.webp`;

document.querySelector('img').src = pageUrl('warsh', 42);
```

**Python**

```python
BASE = "https://motakafi-mushaf.pages.dev/images"

def page_url(riwayah: str, n: int) -> str:
    return f"{BASE}/{riwayah}/{n:03d}.webp"

print(page_url("hafs", 604))
```

**React Native, Flutter, Swift, Kotlin:** the same string. Pass it to `<Image source={{ uri }}>`, `Image.network(url)`, `AsyncImage` or your image loader.

---

## Image specifications

| Property | Value |
| --- | --- |
| Sets | 6 riwayat, 604 pages each, 3,624 images in total |
| Format | WebP, lossy, with alpha channel |
| Dimensions | 654 × 960 px, portrait |
| File size | 100 KB to 236 KB per page, depending on the set |
| Average page | 165 KB in Hafs, 113 KB to 133 KB in the other five |
| Total image size | about 477 MB for all six sets |
| File names | `001.webp` to `604.webp`, zero-padded to three digits |
| Page 1 and page 604 | Al-Fatihah, and Al-Ikhlas, Al-Falaq, An-Nas |
| Layout | Madinah mushaf page: ornamental border, surah heading, verse markers, page number in the footer |

GitHub reports about 455 MB of git data for the repository, which is the images plus the history of them.

---

## Caching and performance

What the host returns for a page image, measured on this project:

```
HTTP/2 200
content-type: image/webp
content-length: 239256
cache-control: public, max-age=0, must-revalidate
etag: "08831ce2f3140bbfd55f409fe51e859a"
access-control-allow-origin: *
```

- **Revalidation, not a long cache:** `max-age=0, must-revalidate` means a browser asks again on the next view, and the `etag` lets the answer be a small `304 Not Modified` instead of the whole page. The bytes only travel once per reader per page, and an updated file is picked up immediately rather than after a fixed window.
- **CORS:** `access-control-allow-origin: *` means `fetch`, `XMLHttpRequest` and canvas work from any origin, with no proxy and no extra header.
- **Load what is shown:** one set is 70 MB to 102 MB, and six are 477 MB. Lazy-load images, preload the next page or two, and never fetch all 604 at once.
- **Set `width` and `height`:** 654 × 960 keeps the layout stable while a page loads and prevents reflow when a reader turns the page.
- **No range requests:** the host answers a `Range` header with the whole file, so do not plan on resumable partial downloads of a single page.
- **Everything is one origin:** images and manifests come from the same host, so an app needs no CORS preflight for the JSON and no second connection.

---

## Source and attribution

Every page comes from the King Fahd Glorious Qur'an Printing Complex's own Madinah editions, one PDF per riwayah, cut to 654 × 960. The Hafs set was published before the record was kept; for the other five, [`PROVENANCE.md`](PROVENANCE.md) names the source file, the edition, the PDF's SHA-256, which PDF pages became which printed pages, and how each crop was made.

The credit for the mushaf belongs to the Complex.

---

## Support

The images cost nothing to serve and the project takes no money. What actually helps:

- **Star the repository.** It is the one signal that tells other people the set is worth using.
- **Share the site.** https://ahmedmohamedgaber.github.io/motakafi-mushaf/ is the shortest way to explain the project to another developer.
- **Report a bad page.** Open an [issue](https://github.com/AhmedMohamedGaber/motakafi-mushaf/issues) with the riwayah and the page number, and say what looks wrong. A broken URL, a page out of order or a wrong manifest entry gets fixed.
- **Ask for a riwayah.** If the Complex publishes an edition that is not here yet, open an issue with the link to its file.
- **Tell us what you built.** Apps and sites that read these sets are listed in the issues, and other people find them useful.

---

## License

No ownership is claimed over the page images. They keep their original source, described above, and nothing in this repository grants a license over them.

What remains besides the images is `pages.json`, the other manifests, `riwayat.json` and this README: a list of URLs and the documentation for it. Copy and adapt those freely.

---

## Contributing

Issues and pull requests are welcome for broken URLs, wrong page numbers, manifest errors, documentation fixes and usage examples. Please do not replace the page images with modified versions; they are meant to stay as the source published them.

---

<div dir="rtl">

## العربية

### صور صفحات المصحف كاملة، ست روايات، ٦٠٤ صفحة لكل رواية

هذا المستودع يحمل صور صفحات المصحف كاملة بصيغة WebP، ست روايات: حفص عن عاصم، وورش عن نافع، وقالون عن نافع، وشعبة عن عاصم، والدوري عن أبي عمرو، والسوسي عن أبي عمرو. كل رواية ٦٠٤ صفحات، كل صفحة ملف مستقل بمقاس ٦٥٤ × ٩٦٠، والصور تُقدَّم من استضافة Cloudflare Pages الخاصة بالمشروع، بلا خادم تشغّله وبلا مفتاح API، مع ملف روابط لكل رواية.

**قاعدة الروابط:** `https://motakafi-mushaf.pages.dev`

**الموقع:** https://ahmedmohamedgaber.github.io/motakafi-mushaf/

**الفهرس:** `https://motakafi-mushaf.pages.dev/pages.json` فيه الروايات الستة كلها تحت `riwayat`، كل واحدة بملفها وقاعدة صورها، ومفيش جواه صفحات. ولكل رواية ملف صفحاتها بنفس النمط `pages.<slug>.json`: `pages.hafs.json` و`pages.warsh.json` و`pages.qalun.json` و`pages.shubah.json` و`pages.duri.json` و`pages.susi.json`، ولا استثناء لحفص.

**نمط رابط الصفحة:**

`https://motakafi-mushaf.pages.dev/images/{الرواية}/{رقم الصفحة}.webp`

أسماء المجلدات: `hafs` و`warsh` و`qalun` و`shubah` و`duri` و`susi`. ورقم الصفحة من `001` إلى `604` بثلاثة أرقام، مثل `001.webp` للفاتحة و`604.webp` لآخر المصحف.

**مثال:**

```html
<img
  src="https://motakafi-mushaf.pages.dev/images/warsh/001.webp"
  width="654" height="960" loading="lazy"
  alt="صفحة ١ من مصحف ورش">
```

**المواصفات:**

- مقاس كل صفحة: ٦٥٤ × ٩٦٠ بكسل.
- حجم الصفحة: من ١٠٠ إلى ٢٣٦ كيلوبايت حسب الرواية، بمتوسط ١٦٥ كيلوبايت في حفص.
- الحجم الكامل للروايات الست: نحو ٤٧٧ ميجابايت.
- الصفحة ١ هي الفاتحة، والصفحة ٦٠٤ هي الإخلاص والفلق والناس، في كل رواية.
- الصور تعمل مع `fetch` وcanvas ومن أي نطاق، لأن `access-control-allow-origin` مفتوح.
- المتصفح يعيد التحقق من الصورة في كل فتحة بترويسة `etag`، فالإجابة تكون `304` صغيرة إن لم يتغيّر الملف، ولا تُنزّل الصفحة مرتين لنفس القارئ.

**تنبيه مهم:** رقم الصفحة في رواية ورش ليس هو رقم الصفحة في رواية حفص، لأن عدد الآيات يختلف بين الروايات، فرقم الصفحة لا يُنقل من رواية إلى أخرى. انقل السورة ورقم الآية، ثم ابحث عن الصفحة في ملف روابط تلك الرواية.

**ملاحظة على الشكل:** كل رواية مصوّرة كما طبعها المجمع، فالرسم والنقط وعلامات الضبط تختلف من رواية إلى أخرى، ولهذا تبدو صفحة ورش أو قالون غريبة على من اعتاد حفص. هذا هو الإصدار نفسه، وليس خطأً في الملف.

**المصدر:** صور المصحف من إصدارات مجمع الملك فهد لطباعة المصحف الشريف بالمدينة المنورة، وكل رواية مأخوذة من ملفها الخاص في المجمع ومقصوصة إلى ٦٥٤ × ٩٦٠، وتفاصيل المصدر والطبعة وبصمة كل ملف في `PROVENANCE.md`.

**الدعم:** المشروع مجاني ولا يستقبل أموالاً. ما ينفع فعلاً: نجمة على المستودع، ونشر رابط الموقع، وفتح مشكلة عند وجود صفحة غير سليمة أو طلب رواية غير موجودة، وإخبارنا بما بنيته على هذه الصور.

</div>

---

<p align="center"><sub>معتكفي · صور المصحف على شبكة مجانية · <a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/">ahmedmohamedgaber.github.io/motakafi-mushaf</a></sub></p>
