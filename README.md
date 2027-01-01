<div align="center">

# AmirLauncher

**Lightweight. Fast. Modern.**
A Minecraft Java Edition launcher for Windows, with a polished Persian (RTL) and English interface.

`Windows 10/11 (64-bit)` · `Minecraft Java Edition` · `Rust + Tauri 2`

[English](#english) · [فارسی](#فارسی)

</div>

---

<a id="english"></a>

## English

AmirLauncher is a small, modern launcher for **Minecraft Java Edition** on Windows. It is built for people who want to install a version, add mods and press Play — without a heavy interface, and with first-class support for both Persian (right-to-left) and English.

### Highlights

- **Offline accounts.** Pick a player name and play. No Microsoft login is required.
- **Works without internet.** Once an instance is installed it launches fully offline. Instances that are ready are marked with an *Offline ready* badge, and *Prepare for offline play* downloads anything that is still missing.
- **Skins for offline accounts.** Import a 64×64 skin from a file, or fetch one by a player's username. The launcher applies it automatically through a tiny resource pack.
- **Mod loaders.** Fabric, Quilt, Forge and NeoForge are installed for you.
- **Mod manager.** Search and install mods, resource packs and shaders from Modrinth, with dependency handling and update checks.
- **Modpacks.** Import and export Modrinth modpacks (`.mrpack`).
- **Instances.** Keep separate instances per version and loader, with their own Java and RAM settings. Duplicate an instance, back up and restore worlds, and open folders in one click.
- **Smart Java handling.** AmirLauncher detects Java and downloads the right runtime automatically into one shared folder, so the same runtime is never downloaded twice.
- **Fast, reliable downloads.** Files download in parallel, are verified with SHA-1 and are retried automatically. An optional BMCLAPI mirror helps in regions where the official servers are slow.
- **Crash diagnostics.** When the game crashes, the launcher explains the likely cause in plain language (for example: Java too old, out of memory, a missing mod dependency, a mixin failure, a GPU driver problem) and can copy a diagnostic report with your username, paths and tokens masked.
- **Logs.** The launcher log and the live game log in one place.
- **Welcome wizard.** On first run you choose the language and theme, your player name, and your folders and download source.
- **Persian and English, properly.** A true right-to-left layout, light / dark / system themes, keyboard navigation, and support for reduced motion.

### Privacy and safety

- No telemetry and no analytics.
- Downloads use HTTPS only.
- Archives are extracted with path-traversal protection.
- Diagnostic reports mask your username, home folder and access tokens.

### Good to know

- **No Microsoft sign-in (yet).** AmirLauncher currently supports offline accounts(crack) only.
- **Skins are local.** Because offline accounts do not use Mojang's skin servers, your skin is applied through a resource pack and is visible **to you only**. It works on Minecraft 1.8 and newer, and only 64×64 skins are accepted.
- **Unsigned installer.** The installer is not code-signed, so Windows SmartScreen may show a warning. Choose *More info → Run anyway*.
- **Windows only.** Windows 10 and 11 (64-bit).
- **Modrinth only.** Mods and modpacks come from Modrinth; CurseForge is not supported yet.

### Where your data lives

Everything AmirLauncher stores — settings, instances, skins, Java runtimes and logs — is kept in `%APPDATA%\AmirLauncher`. You can change the folders for instances and shared game files in the settings.

### Disclaimer

AmirLauncher is an independent project. It is not an official Minecraft product and is not approved by or associated with Mojang Studios or Microsoft. *Minecraft* is a trademark of Mojang Studios.

---

<a id="فارسی"></a>

<div dir="rtl" align="right">

## فارسی

AmirLauncher یک لانچر سبک و مدرن برای **Minecraft Java Edition** روی ویندوز است. برای کسانی ساخته شده که می‌خواهند یک نسخه را نصب کنند، ماد اضافه کنند و بازی را شروع کنند — بدون رابط سنگین، و با پشتیبانی کامل از فارسی (راست‌به‌چپ) و انگلیسی.

### ویژگی‌ها

- **حساب آفلاین.** فقط یک نام بازیکن انتخاب کنید و بازی کنید؛ ورود با مایکروسافت لازم نیست.
- **اجرا بدون اینترنت.** بعد از نصب یک نمونه، بازی کاملاً آفلاین اجرا می‌شود. نمونه‌های آماده با نشان «آماده آفلاین» مشخص می‌شوند و گزینه‌ی «آماده‌سازی برای بازی آفلاین» فایل‌های ناقص را دانلود می‌کند.
- **اسکین برای حساب آفلاین.** اسکین ۶۴×۶۴ را از فایل یا با نام کاربری بازیکن وارد کنید. لانچر آن را خودکار و با یک ریسورس‌پک کوچک اعمال می‌کند.
- **لودرهای ماد.** Fabric، Quilt، Forge و NeoForge به‌صورت خودکار نصب می‌شوند.
- **مدیریت ماد.** جستجو و نصب ماد، ریسورس‌پک و شیدر از Modrinth، همراه با مدیریت وابستگی‌ها و بررسی آپدیت.
- **مادپک.** ایمپورت و اکسپورت مادپک‌های Modrinth (`.mrpack`).
- **مدیریت نمونه‌ها.** برای هر نسخه و لودر یک نمونه‌ی جدا، با تنظیم Java و RAM مخصوص خودش. کپی‌کردن نمونه، پشتیبان‌گیری و بازیابی دنیاها، و باز کردن سریع پوشه‌ها.
- **مدیریت هوشمند Java.** Java شناسایی می‌شود و نسخه‌ی مناسب خودکار در یک پوشه‌ی مشترک دانلود می‌شود؛ هیچ نسخه‌ای دو بار دانلود نمی‌شود.
- **دانلود سریع و مطمئن.** دانلود موازی، بررسی SHA-1 و تلاش مجدد خودکار. برای مناطقی که دسترسی به سرورهای رسمی کند است، آینه‌ی اختیاری BMCLAPI هم هست.
- **عیب‌یابی کرش.** وقتی بازی می‌بندد، لانچر علت احتمالی را به زبان ساده توضیح می‌دهد (مثلاً Java قدیمی، کمبود حافظه، وابستگی ماد، خطای mixin یا مشکل درایور کارت گرافیک) و می‌تواند گزارش تشخیصی را با پنهان‌کردن نام کاربری، مسیرها و توکن‌ها کپی کند.
- **گزارش‌ها.** لاگ لانچر و لاگ زنده‌ی بازی در یک جا.
- **صفحه‌ی خوش‌آمد.** در اولین اجرا زبان و پوسته، نام بازیکن و پوشه‌ها و منبع دانلود را انتخاب می‌کنید.
- **فارسی و انگلیسی، درست و کامل.** چیدمان واقعاً راست‌به‌چپ، پوسته‌ی روشن / تیره / سیستم، قابل استفاده با کیبورد و احترام به تنظیم «کاهش حرکت».

### حریم خصوصی و امنیت

- بدون تلمتری و بدون آنالیتیکس.
- دانلودها فقط با HTTPS انجام می‌شوند.
- استخراج فایل‌های فشرده با محافظت در برابر path traversal انجام می‌شود.
- گزارش‌های تشخیصی نام کاربری، پوشه‌ی کاربر و توکن‌ها را پنهان می‌کنند.

### خوب است بدانید

- **ورود با مایکروسافت فعلاً نیست.** در حال حاضر فقط حساب آفلاین(کرکی) پشتیبانی می‌شود.
- **اسکین فقط محلی است.** حساب‌های آفلاین از سرورهای اسکین Mojang استفاده نمی‌کنند؛ پس اسکین با ریسورس‌پک اعمال می‌شود و **فقط برای خودتان** دیده می‌شود. از Minecraft 1.8 به بعد کار می‌کند و فقط اسکین‌های ۶۴×۶۴ پذیرفته می‌شوند.
- **نصاب امضا نشده است.** چون نصاب امضای دیجیتال ندارد، ممکن است Windows SmartScreen هشدار بدهد. گزینه‌ی «More info ← Run anyway» را بزنید.
- **فقط ویندوز.** ویندوز ۱۰ و ۱۱ (۶۴ بیتی).
- **فقط Modrinth.** ماد و مادپک از Modrinth می‌آید؛ CurseForge هنوز پشتیبانی نمی‌شود.

### داده‌ها کجا ذخیره می‌شوند؟

همه‌ی داده‌های AmirLauncher — تنظیمات، نمونه‌ها، اسکین‌ها، Java و لاگ‌ها — در `%APPDATA%\AmirLauncher` نگه‌داری می‌شود. پوشه‌ی نمونه‌ها و فایل‌های مشترک بازی را می‌توانید در تنظیمات عوض کنید.

### سلب مسئولیت

AmirLauncher یک پروژه‌ی مستقل است. محصول رسمی Minecraft نیست و توسط Mojang Studios یا Microsoft تأیید نشده و به آن‌ها وابسته نیست. *Minecraft* علامت تجاری Mojang Studios است.

</div>
