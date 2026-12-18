<p align="center" dir="ltr"><kbd>العربية</kbd> &nbsp; <a href="README.en.md"><kbd>English</kbd></a></p>

<div dir="rtl">

<p align="center"><a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/"><img src="docs/logo.png" alt="معتكفي" width="260"></a></p>

<h1 align="center">صور صفحات المصحف الشريف</h1>

<p align="center">مصحف المدينة المنورة كاملًا كصور صفحات، ٦٠٤ صفحة في كل رواية من ست روايات، تُقدَّم من Cloudflare Pages.</p>

<p align="center">
  <a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/"><img alt="الموقع" src="https://img.shields.io/badge/site-open%20the%20site-2f7d4f.svg"></a>
  <img alt="الروايات" src="https://img.shields.io/badge/riwayat-6-1f6f8b.svg">
  <img alt="الصفحات" src="https://img.shields.io/badge/pages-604%20per%20set-2f7d4f.svg">
  <img alt="الصيغة" src="https://img.shields.io/badge/format-WebP-5b4bb7.svg">
  <img alt="مقاس الصفحة" src="https://img.shields.io/badge/page-654%C3%97960-8a6d3b.svg">
  <img alt="الاستضافة" src="https://img.shields.io/badge/host-Cloudflare%20Pages-f38020.svg">
</p>

<p align="center"><a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/"><img src="docs/screenshot-site.png" alt="موقع معتكفي: صفحة المصحف من جهة، ونمط الرابط وأرقام المجموعة من جهة أخرى" width="860"></a></p>

**حفص عن عاصم، وورش عن نافع، وقالون عن نافع، وشعبة عن عاصم، والدوري عن أبي عمرو، والسوسي عن أبي عمرو.** كل رواية ٦٠٤ صفحات، صفحة واحدة لكل ملف WebP، بمقاس ٦٥٤ × ٩٦٠، مأخوذة من إصدارات مجمع الملك فهد لطباعة المصحف الشريف في المدينة المنورة. والصور تُقدَّم من Cloudflare Pages على حساب المشروع نفسه، فلا توجد شبكة توزيع طرف ثالث، ولا خادم تشغّله، ولا خطوة بناء، ولا مفتاح API تطلبه. ولكل رواية ملف روابط JSON يسرد كل صفحاتها، ونمط رابط واحد يبني أي صفحة.

| | |
| --- | --- |
| **قاعدة الروابط** | `https://motakafi-mushaf.pages.dev` |
| **الموقع** | https://ahmedmohamedgaber.github.io/motakafi-mushaf/ |
| **فهرس الروايات الست** | `https://motakafi-mushaf.pages.dev/pages.json` |
| **ملف رواية حفص** | `https://motakafi-mushaf.pages.dev/pages.hafs.json` |
| **نمط رابط صفحة حفص** | `https://motakafi-mushaf.pages.dev/images/hafs/{page}.webp` |

---

## الروايات الست

صفحة ١ من كل مجموعة، تُحمَّل مباشرة من الاستضافة. السورة نفسها، وست طبعات مختلفة:

| | | |
| :---: | :---: | :---: |
| <img src="https://motakafi-mushaf.pages.dev/images/hafs/001.webp" width="220" alt="صفحة ١ من حفص، الفاتحة"> | <img src="https://motakafi-mushaf.pages.dev/images/warsh/001.webp" width="220" alt="صفحة ١ من ورش، الفاتحة"> | <img src="https://motakafi-mushaf.pages.dev/images/qalun/001.webp" width="220" alt="صفحة ١ من قالون، الفاتحة"> |
| **حفص عن عاصم**<br>Hafs 'an Asim | **ورش عن نافع**<br>Warsh 'an Nafi' | **قالون عن نافع**<br>Qalun 'an Nafi' |
| <img src="https://motakafi-mushaf.pages.dev/images/shubah/001.webp" width="220" alt="صفحة ١ من شعبة، الفاتحة"> | <img src="https://motakafi-mushaf.pages.dev/images/duri/001.webp" width="220" alt="صفحة ١ من الدوري، الفاتحة"> | <img src="https://motakafi-mushaf.pages.dev/images/susi/001.webp" width="220" alt="صفحة ١ من السوسي، الفاتحة"> |
| **شعبة عن عاصم**<br>Shu'bah 'an Asim | **الدوري عن أبي عمرو**<br>Al-Duri 'an Abi 'Amr | **السوسي عن أبي عمرو**<br>Al-Susi 'an Abi 'Amr |

كل مجموعة هي الصفحة كما طبعها المجمع تمامًا: الإطار، وعنوان السورة، وعلامات الآيات، ورقم الصفحة في أسفلها، كلها تخص تلك الطبعة. والرسم والنقط وعلامات الضبط تختلف من رواية إلى أخرى، فصفحة ورش أو قالون قد تبدو غريبة على من اعتاد حفص. هذا هو الإصدار نفسه، وليس خطأً في الملف.

<p align="center"><a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/#riwayat"><img src="docs/screenshot-riwayat.png" alt="قسم الروايات في الموقع مع اختيار ورش، ويظهر ملف الروابط وقاعدة الصور" width="860"></a></p>

### المجموعات وملفات الروابط والأحجام

| الرواية | المجلد | ملف الروابط | الحجم | متوسط الصفحة |
| --- | --- | --- | --- | --- |
| حفص عن عاصم | `images/hafs/` | [`pages.hafs.json`](pages.hafs.json) | 102 MB | 165 KB |
| ورش عن نافع | `images/warsh/` | [`pages.warsh.json`](pages.warsh.json) | 75 MB | 122 KB |
| قالون عن نافع | `images/qalun/` | [`pages.qalun.json`](pages.qalun.json) | 82 MB | 133 KB |
| شعبة عن عاصم | `images/shubah/` | [`pages.shubah.json`](pages.shubah.json) | 74 MB | 119 KB |
| الدوري عن أبي عمرو | `images/duri/` | [`pages.duri.json`](pages.duri.json) | 73 MB | 119 KB |
| السوسي عن أبي عمرو | `images/susi/` | [`pages.susi.json`](pages.susi.json) | 70 MB | 113 KB |

كل مجموعة ٦٠٤ ملفات باسم `001.webp` حتى `604.webp`، بمقاس ٦٥٤ × ٩٦٠. والروايات الست كلها نحو ٤٧٧ ميجابايت من الصور. والتسمية واحدة للست جميعًا، بلا استثناء لحفص: ملف روابط واحد `pages.<slug>.json` ومجلد صور واحد `images/<slug>/`. وكل ملف روابط يُقدَّم على المسار نفسه من الاستضافة، فـ `https://motakafi-mushaf.pages.dev/pages.hafs.json` هو الملف الذي يقرأه التطبيق.

### رقم الصفحة لا ينتقل بين الروايات

الصفحة ١٠٠ في ورش ليست الصفحة ١٠٠ في حفص. المجموعات تقسم النص تقسيمًا مختلفًا لأن عدد الآيات يختلف بينها، فروقم الصفحة معنى داخل مجموعته فقط. انقل السورة ورقم الآية، ثم ابحث عن الصفحة في ملف روابط تلك الرواية. وهذا هو الخطأ الذي يجب تجنّبه عند إضافة رواية ثانية إلى تطبيق كانت فيه رواية واحدة.

---

## البدء السريع

وجّه وسم الصورة إلى أي صفحة:

```html
<img
  src="https://motakafi-mushaf.pages.dev/images/hafs/001.webp"
  width="654" height="960" loading="lazy"
  alt="صفحة ١ من المصحف، الفاتحة">
```

أو اقرأ فهرس الروايات كلها:

```bash
curl -s https://motakafi-mushaf.pages.dev/pages.json
```

---

## واجهة الاستخدام: `pages.json`

ملف `pages.json` هو الفهرس. طلب واحد يخبر التطبيق بكل مجموعة ينشرها المستودع، وبملف روابطها وقاعدة صورها. وهو لا يحمل قائمة صفحات بنفسه.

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

| الحقل | النوع | المعنى |
| --- | --- | --- |
| `status` | string | `"success"` إذا وُلّد الفهرس بشكل سليم |
| `count` | number | عدد المجموعات المنشورة، حاليًا `6` |
| `default_riwayah` | string | الرواية التي تُفتح أولًا، `"hafs"` |
| `riwayat` | array | عنصر لكل رواية: `slug` و`name` و`name_ar` و`total_pages` و`manifest` و`image_base` |

والعناصر الستة هي نفسها الموجودة في [`riwayat.json`](riwayat.json) بدون `default_riwayah`، فيمكن للتطبيق أن يقرأ أيًّا من الملفين.

## ملف الرواية: `pages.<slug>.json`

ملف كل رواية هو الذي يحمل الصفحات، والست جميعًا بالشكل نفسه.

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

| الحقل | النوع | المعنى |
| --- | --- | --- |
| `status` | string | `"success"` إذا وُلّد الملف بشكل سليم |
| `total_pages` | number | دائمًا `604` |
| `pages` | array | عنصر لكل صفحة، بترتيب صفحات المصحف |
| `pages[].page_number` | number | رقم الصفحة من 1 إلى 604 |
| `pages[].page_url` | string | رابط الصفحة المطلق على الاستضافة |
| `riwayah` و`riwayah_ar` | string | اسم الرواية بالإنجليزية والعربية |
| `edition` و`dimensions` و`format` | string | طبعة المجمع، و`654x960`، و`webp` |
| `source` | string أو null | ملف المصدر للرواية؛ و`null` في حفص لأن ملف مصدره أقدم من بدء التسجيل |

اقرأ ملف رواية في المتصفح وسبّق أول صفحتين:

```js
const manifest = await fetch(
  'https://motakafi-mushaf.pages.dev/pages.hafs.json'
).then((r) => r.json());

for (const { page_url } of manifest.pages.slice(0, 2)) {
  new Image().src = page_url;
}
```

أو اقرأه من بايثون:

```python
import json, urllib.request

url = "https://motakafi-mushaf.pages.dev/pages.hafs.json"
manifest = json.load(urllib.request.urlopen(url))

print(manifest["total_pages"], manifest["pages"][603]["page_url"])
```

حجم كل ملف رواية نحو ٨٨ كيلوبايت، وحجم الفهرس `pages.json` نحو ٢ كيلوبايت.

---

## روابط الصور

نمط واحد يغطي أي مجموعة. `{page}` هو رقم الصفحة من `001` إلى `604` بثلاثة أرقام، و`{slug}` هو اسم المجلد.

```
https://motakafi-mushaf.pages.dev/images/{slug}/{page}.webp
```

| الرواية | `{slug}` | مثال |
| --- | --- | --- |
| حفص عن عاصم | `hafs` | `.../images/hafs/001.webp` |
| ورش عن نافع | `warsh` | `.../images/warsh/001.webp` |
| قالون عن نافع | `qalun` | `.../images/qalun/001.webp` |
| شعبة عن عاصم | `shubah` | `.../images/shubah/001.webp` |
| الدوري عن أبي عمرو | `duri` | `.../images/duri/001.webp` |
| السوسي عن أبي عمرو | `susi` | `.../images/susi/001.webp` |

الصفحة ١ هي الفاتحة، والصفحة ٦٠٤ هي آخر المصحف، في كل رواية. وكل صورة صفحة كاملة كما طُبعت، وفي أسفلها رقم صفحتها، فترتيب الصور هو ترتيب صفحات المصحف، ولا حاجة إلى أي تحويل آخر.

---

## أمثلة الاستخدام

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

**React Native وFlutter وSwift وKotlin:** الرابط نفسه. مرّره إلى `<Image source={{ uri }}>` أو `Image.network(url)` أو `AsyncImage` أو أي مكتبة تحميل صور.

---

## مواصفات الصور

| الخصيصة | القيمة |
| --- | --- |
| المجموعات | ٦ روايات، ٦٠٤ صفحة لكل واحدة، ٣٦٢٤ صورة في المجموع |
| الصيغة | WebP، ضياعية، بقناة شفافية |
| المقاس | ٦٥٤ × ٩٦٠ بكسل، طولي |
| حجم الملف | من ١٠٠ إلى ٢٣٦ كيلوبايت للصفحة، حسب الرواية |
| متوسط الصفحة | ١٦٥ كيلوبايت في حفص، ومن ١١٣ إلى ١٣٣ كيلوبايت في الخمس الأخرى |
| الحجم الكامل للصور | نحو ٤٧٧ ميجابايت للروايات الست |
| أسماء الملفات | `001.webp` حتى `604.webp`، بثلاثة أرقام |
| الصفحة ١ والصفحة ٦٠٤ | الفاتحة، والإخلاص والفلق والناس |
| التخطيط | صفحة مصحف المدينة: إطار مزخرف، وعنوان سورة، وعلامات آيات، ورقم الصفحة في الأسفل |

يقدّر GitHub حجم بيانات git في المستودع بنحو ٤٥٥ ميجابايت، وهي الصور وتاريخها.

---

## التخزين المؤقت والأداء

ما ترجعه الاستضافة لصورة صفحة، مقيسًا على هذا المشروع:

```
HTTP/2 200
content-type: image/webp
content-length: 239256
cache-control: public, max-age=0, must-revalidate
etag: "08831ce2f3140bbfd55f409fe51e859a"
access-control-allow-origin: *
```

- **إعادة تحقق لا تخزين طويل:** `max-age=0, must-revalidate` تعني أن المتصفح يسأل مرة أخرى عند الفتح التالي، و`etag` يجعل الجواب `304 Not Modified` صغيرًا بدل الصفحة كاملة. فالبايتات تُنزَّل مرة واحدة لكل قارئ لكل صفحة، وأي تحديث للملف يُلتقط فورًا لا بعد مدة ثابتة.
- **CORS:** `access-control-allow-origin: *` تعني أن `fetch` و`XMLHttpRequest` وcanvas تعمل من أي نطاق، بلا وسيط وبلا ترويسة إضافية.
- **حمّل ما يُعرض فقط:** المجموعة الواحدة من ٧٠ إلى ١٠٢ ميجابايت، والست ٤٧٧ ميجابايت. استخدم التحميل المتأخر، وسبّق الصفحة التالية أو اثنتين، ولا تجلب ٦٠٤ صفحات مرة واحدة.
- **حدّد `width` و`height`:** ٦٥٤ × ٩٦٠ يثبّت التخطيط قبل وصول الصورة ويمنع قفز النص عند قلب الصفحة.
- **لا طلبات نطاق:** الاستضافة ترجّع الملف كاملًا عند طلب `Range`، فلا تعتمد على تنزيل جزئي قابل للاستكمال لصفحة واحدة.
- **كل شيء من أصل واحد:** الصور وملفات الروابط من الاستضافة نفسها، فلا حاجة إلى طلب CORS مسبق للـ JSON ولا إلى اتصال ثانٍ.

---

## المصدر والإسناد

كل صفحة مأخوذة من إصدارات مجمع الملك فهد لطباعة المصحف الشريف في المدينة المنورة، ملف PDF واحد لكل رواية، مقصوصة إلى ٦٥٤ × ٩٦٠. ومجموعة حفص نُشرت قبل بدء تسجيل المصدر؛ وللخمس الأخرى، يذكر [`PROVENANCE.md`](PROVENANCE.md) ملف المصدر، والطبعة، وبصمة SHA-256 لكل ملف PDF، وأي صفحات PDF صارت أي صفحات مطبوعة، وكيف صُنع كل قص.

والفضل في المصحف لمجمع الملك فهد لطباعة المصحف الشريف.

---

## الدعم

الصور لا تكلّف شيئًا في تقديمها، والمشروع لا يستقبل أموالًا. وما ينفع فعلًا:

- **نجمة على المستودع.** هي الإشارة الوحيدة التي تخبر غيرك أن المجموعة تستحق الاستخدام.
- **انشر الموقع.** https://ahmedmohamedgaber.github.io/motakafi-mushaf/ هو أقصر طريق لشرح المشروع لمطوّر آخر.
- **بلّغ عن صفحة غير سليمة.** افتح [مشكلة](https://github.com/AhmedMohamedGaber/motakafi-mushaf/issues) واذكر الرواية ورقم الصفحة، وقل ما الذي يبدو خطأً. الرابط المعطوب، أو الصفحة الخارجة عن ترتيبها، أو الخطأ في ملف الروابط، يُصلَح.
- **اطلب رواية.** إذا نشر المجمع طبعة غير موجودة هنا، افتح مشكلة برابط ملفها.
- **أخبرنا بما بنيت.** التطبيقات والمواقع التي تقرأ هذه المجموعات تُذكر في المشكلات، ويجدها غيرك بها.

---

## الترخيص

لا تُدّعى ملكية على صور الصفحات. وهي تحتفظ بمصدرها الأصلي الموصوف أعلاه، ولا شيء في هذا المستودع يمنح ترخيصًا عليها.

وما يبقى غير الصور هو `pages.json` وملفات الروابط الأخرى و`riwayat.json` وهذا الملف: قائمة روابط وتوثيقها. انسخها وعدّلها بحرية.

---

## المساهمة

المشكلات وطلبات الدمج مرحّب بها في الروابط المعطوبة، وأرقام الصفحات الخاطئة، وأخطاء ملفات الروابط، وتصحيحات التوثيق، وأمثلة الاستخدام. وبرجاء عدم استبدال صور الصفحات بنسخ معدّلة؛ فهي مقصودة أن تبقى كما نشرها المصدر.

---

<p align="center"><sub>معتكفي · صور المصحف على استضافة مجانية · <a href="https://ahmedmohamedgaber.github.io/motakafi-mushaf/">ahmedmohamedgaber.github.io/motakafi-mushaf</a></sub></p>

</div>
