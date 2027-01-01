# سایت AmirLauncher

صفحه‌ی معرفی لانچر — React + Vite + Tailwind. دوزبانه (فارسی راست‌به‌چپ / انگلیسی)، تم روشن/تیره/سیستم.

## اجرا و ساخت

```bash
npm install
npm run dev        # پیش‌نمایش محلی: http://localhost:5173
npm run typecheck  # بررسی تایپ
npm run build      # خروجی آماده در پوشه‌ی dist/
npm run preview    # دیدن خروجی ساخته‌شده
```

> خروجی `dist/` را باید روی یک وب‌سرور (یا `npm run preview`) باز کرد؛ دابل‌کلیک روی `dist/index.html` با `file://` در مرورگرها اسکریپت‌ها را بلاک می‌کند.

## تنظیم لینک‌ها

همه‌ی مقدارها در `src/config.ts` هستند:

| مقدار | توضیح |
|---|---|
| `DOWNLOAD_URL` | لینک مستقیم فایل نصاب. تا وقتی `"#"` باشد دکمه‌ی دانلود کاری نمی‌کند. |
| `RELEASES_URL` | صفحه‌ی همه‌ی نسخه‌ها. تا وقتی `"#"` باشد نمایش داده نمی‌شود. |
| `VERSION` | شماره‌ی نسخه. |
| `FILE_SIZE_TEXT` | مثلاً `"~12 MB"`. خالی باشد نمایش داده نمی‌شود. |
| `SHA256_CHECKSUM` | خروجی `Get-FileHash` نصاب نهایی. خالی باشد بخش «تأیید دانلود» پنهان می‌ماند. |

متن نسخه‌ی نمایش‌داده‌شده (`meta.versionBadge`) در `src/i18n.ts` است؛ با عوض‌کردن `VERSION` آن را هم دستی به‌روز کن.

## اسکرین‌شات‌های واقعی (اختیاری)

اگر این فایل‌ها را در `public/assets/img/` بگذاری، خودکار جای نمونه‌های کدنویسی‌شده می‌نشینند:
`shot-instances.png`، `shot-mods.png`، `shot-skins.png`، `shot-diagnostics.png`، `shot-settings.png`

## انتشار

**هر هاست استاتیک:** `npm run build` و محتوای `dist/` را آپلود کن (مسیر نسبی است، در هر زیرپوشه کار می‌کند).

**GitHub Pages:** مخزن را بساز، کد را روی شاخه‌ی `main` push کن و در Settings → Pages مقدار Source را روی **GitHub Actions** بگذار. فایل `.github/workflows/deploy.yml` خودش ساخت و انتشار را انجام می‌دهد.

## نکات

- فونت Vazirmatn از CDN (jsDelivr) بارگذاری می‌شود؛ بدون اینترنت فونت سیستم جایگزین می‌شود.
- تصویر پیش‌نمایش لینک (`og:image`) و آدرس canonical عمداً گذاشته نشده‌اند؛ بعد از مشخص‌شدن آدرس نهایی سایت به `index.html` اضافه کن.
