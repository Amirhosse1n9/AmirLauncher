/**
 * تنظیمات مرکزی سایت — قبل از انتشار این مقدارها را عوض کنید.
 * Central config — edit these values before publishing.
 *
 * - مقدار "#" یعنی «هنوز تنظیم نشده»: دکمه‌ی دانلود کاری نمی‌کند و لینک «همه‌ی نسخه‌ها» نمایش داده نمی‌شود.
 * - اگر FILE_SIZE_TEXT یا SHA256_CHECKSUM خالی باشد، بخش مربوط به آن نمایش داده نمی‌شود.
 */
export const DOWNLOAD_URL = "https://github.com/Amirhosse1n9/AmirLauncher/releases/download/v1.0.0/AmirLauncher_v1.0.0.exe"; // مثلاً "https://example.com/AmirLauncher_0.1.0_x64-setup.exe"
export const RELEASES_URL = "#"; // صفحه‌ی همه‌ی نسخه‌ها (اختیاری)
export const VERSION = "v1.0.0";
export const FILE_SIZE_TEXT = "3 MB"; // مثلاً "~12 MB"
export const SHA256_CHECKSUM = ""; // خروجی Get-FileHash نصاب نهایی

export const isConfigured = (url: string) => url !== "" && url !== "#";
