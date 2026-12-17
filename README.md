# Quran Mushaf Page Images: 604 Madinah Mushaf Pages as WebP

**صور صفحات المصحف كاملة، ٦٠٤ صفحة بصيغة WebP، جاهزة للعرض من شبكة توصيل المحتوى.**

All 604 pages of the Madinah mushaf as page images, one WebP file per page, served straight from the jsDelivr CDN. No server to run, no API key, no build step: build the URL, put it in an `<img>`, and the page loads. `pages.json` lists every page URL if you would rather loop over a manifest.

This is a set of static image files for Quran apps, mushaf readers, hifz trackers, print previews and teaching tools. If you searched for Quran page images, mushaf page images, a Quran image API, or a free CDN for the Quran in WebP, this is what the repository holds.

| What | Where | Size |
| --- | --- | --- |
| 604 mushaf page images | `images/001.webp` to `images/604.webp` | about 97 MB in total |
| Page manifest (page number to CDN URL) | [`pages.json`](pages.json) | 84 KB |

- 654 × 960 px, WebP, 148 KB to 236 KB per page
- CORS open, so the images work in `<img>`, `fetch`, canvas, React Native, Flutter and native apps
- Free to load from the CDN for public projects

## The URL pattern

One line covers the whole mushaf:

```
https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/{page}.webp
```

`{page}` is the mushaf page number from `001` to `604`, zero-padded to three digits.

| Page | URL |
| --- | --- |
| 1 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/001.webp` |
| 2 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/002.webp` |
| 100 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/100.webp` |
| 604 | `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/604.webp` |

Page 1 is Al-Fatihah. Page 604 is the last page of the mushaf, holding Al-Ikhlas, Al-Falaq and An-Nas. Each image is a complete page as printed, with its own page number in the footer, so page order is the mushaf's page order and nothing else needs mapping.

## Usage examples

**HTML**

```html
<img
  src="https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/001.webp"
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

**React Native, Flutter, Swift, Kotlin:** the same URL string. Pass it to `<Image source={{ uri }}>`, `Image.network(url)`, `AsyncImage` or an image loading library.

## The `pages.json` manifest

`pages.json` lists every page with its ready-made CDN URL, so you never have to build the string yourself. It is also available over the CDN at `https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json`.

```json
{
  "status": "success",
  "total_pages": 604,
  "pages": [
    {
      "page_number": 1,
      "page_url": "https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/001.webp"
    }
  ]
}
```

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | string | `"success"` when the manifest was generated correctly |
| `total_pages` | number | always `604` |
| `pages` | array | one entry per page, in page order |
| `pages[].page_number` | number | 1 to 604 |
| `pages[].page_url` | string | absolute jsDelivr URL for that page |

Reading it in a browser:

```js
const manifest = await fetch(
  'https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/pages.json'
).then((r) => r.json());

// preload the first two pages before the reader asks for them
for (const { page_url } of manifest.pages.slice(0, 2)) {
  new Image().src = page_url;
}
```

## Image specifications

| Property | Value |
| --- | --- |
| Pages | 604 (complete mushaf) |
| Format | WebP, lossy, with alpha channel |
| Dimensions | 654 × 960 px, portrait |
| File size | 148 KB to 236 KB per page, 165 KB average |
| Total image size | about 97 MB |
| File names | `001.webp` to `604.webp`, zero-padded to three digits |
| Page 1 / page 604 | Al-Fatihah / Al-Ikhlas, Al-Falaq, An-Nas |
| Layout | Madinah mushaf page: ornamental border, surah heading, verse markers, page number in the footer |

GitHub reports the repository at about 102 MB, which includes git data on top of the 97 MB of images.

## Caching and performance

What the CDN returns for a page image, as measured on this repository:

```
HTTP/2 200
content-type: image/webp
content-length: 239256
cache-control: public, max-age=604800, s-maxage=43200
access-control-allow-origin: *
cross-origin-resource-policy: cross-origin
accept-ranges: bytes
```

What that means for you:

- **Browser cache:** `max-age=604800` is 7 days, so a page a reader has already seen usually comes back without a network request.
- **CDN cache:** `s-maxage=43200` is 12 hours at the jsDelivr edge, so repeat loads from your users land on a nearby edge node instead of GitHub.
- **CORS:** `access-control-allow-origin: *` means `fetch`, `XMLHttpRequest` and canvas work from any origin, with no proxy.
- **`@main` moves:** the URL above points at the branch. When the repository changes, jsDelivr re-fetches. If you need a frozen copy, pin the commit instead of the branch: replace `@main` with `@6b49875` and the same paths keep serving that exact revision.
- **Load only what is shown:** a full mushaf is about 97 MB. Lazy-load images (`loading="lazy"` or your platform's equivalent), preload the next page or two, and do not fetch all 604 at once.
- **Set `width` and `height`:** 654 × 960 keeps the layout stable while a page loads and avoids reflow when a reader turns the page.
- **Ranges:** `accept-ranges: bytes` lets a client resume a partial download.
- **Fallback:** `https://raw.githubusercontent.com/AhmedMohamedGaber/motakafi-mushaf/main/images/001.webp` serves the same file directly from GitHub, without a CDN in front of it.

jsDelivr is free for open source projects. For heavy commercial traffic, check jsDelivr's current usage terms, or mirror the images somewhere you control.

## Source and attribution

The page scans are not made by this repository. They come from **quran.yousefheiba.com**, and this repository re-publishes them as WebP files plus a URL manifest so that apps can load them from a CDN. Credit for the mushaf images belongs to that source.

If you use these images, keep that attribution with them, and check the source's own terms for your use case. If you hold the rights to the scans and want them removed or the attribution changed, open an issue and it will be handled.

## License

No ownership is claimed over the page images. They keep their original source, described above, and nothing in this repository grants a license over them.

What is left besides the images is `pages.json` and this README: a list of URLs and the documentation for it. Copy and adapt those freely.

## Contributing

Issues and pull requests are welcome for broken URLs, wrong page numbers, manifest errors, documentation fixes and usage examples. Please do not replace the page images with modified versions; they are meant to stay as the source published them.

<div dir="rtl">

## العربية

### صور صفحات المصحف كاملة (٦٠٤ صفحة) بصيغة WebP

هذا المستودع يحتوي على صور صفحات المصحف كاملة، ٦٠٤ صفحة، كل صفحة ملف WebP مستقل، جاهزة للعرض في المواقع والتطبيقات مباشرة من شبكة jsDelivr، مع ملف `pages.json` فيه روابط كل الصفحات.

**نمط الرابط:**

`https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/{رقم الصفحة}.webp`

رقم الصفحة من `001` إلى `604` بثلاثة أرقام، مثل `001.webp` للفاتحة و`604.webp` لآخر المصحف.

**مثال:**

```html
<img
  src="https://cdn.jsdelivr.net/gh/AhmedMohamedGaber/motakafi-mushaf@main/images/001.webp"
  width="654" height="960" loading="lazy"
  alt="صفحة ١ من المصحف">
```

**المواصفات:**

- مقاس كل صفحة: ٦٥٤ × ٩٦٠ بكسل.
- حجم الصفحة: من ١٤٨ إلى ٢٣٦ كيلوبايت، بمتوسط ١٦٥ كيلوبايت.
- الحجم الكامل: نحو ٩٧ ميجابايت.
- الصفحة ١ هي الفاتحة، والصفحة ٦٠٤ هي الإخلاص والفلق والناس.
- الصور متاحة مع إعدادات CORS مفتوحة، فتعمل مع `fetch` وcanvas ومن أي نطاق.

**المصدر:** صور الصفحات مصدرها quran.yousefheiba.com، وهذا المستودع يعيد نشرها فقط بصيغة WebP مع ملف روابط. حقوق الصور تعود إلى مصدرها الأصلي، ولا يدّعي هذا المستودع ملكيتها. يُرجى إبقاء الإشارة إلى المصدر عند الاستخدام.

</div>
