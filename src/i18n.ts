export type Lang = "en" | "fa";

export const I18N = {
  en: {
    "meta.title": "AmirLauncher — Lightweight, fast Minecraft launcher",
    "meta.description":
      "A lightweight, modern Minecraft Java Edition launcher for Windows with offline play, Modrinth integration, smart Java handling, and full Persian & English UI.",
    "meta.versionBadge": "v0.1.0",
    "a11y.skip": "Skip to content",

    "nav.features": "Features",
    "nav.screenshots": "Screenshots",
    "nav.how": "How it works",
    "nav.faq": "FAQ",
    "nav.download": "Download",
    "nav.langTooltip": "Switch to Persian",
    "nav.themeTooltip": "Switch theme (Light / Dark / System)",

    "hero.tagline": "Lightweight. Fast. Modern.",
    "hero.title": "A lighter way to play Minecraft.",
    "hero.subtitle":
      "A modern Minecraft Java Edition launcher for Windows — built with Rust and Tauri 2 for instant offline play, Modrinth integration, and a polished Persian & English interface.",
    "hero.downloadCta": "Download for Windows",
    "hero.exploreCta": "Explore features",
    "hero.pill2": "Windows 10/11 (64-bit)",

    "mock.home": "Home",
    "mock.instances": "Instances",
    "mock.mods": "Mods",
    "mock.skins": "Skins",
    "mock.logs": "Logs",
    "mock.settings": "Settings",
    "mock.ready": "Ready to play",
    "mock.offlineAccount": "Offline account",
    "mock.offlineReady": "Offline ready",
    "mock.play": "Play",
    "mock.launching": "Launching…",
    "mock.checking": "Verifying game files (SHA-1)",
    "mock.javaLabel": "Java runtime",
    "mock.ramLabel": "Allocated RAM",
    "mock.prepareOffline": "Prepare for offline play",
    "mock.previewAria": "Interactive preview of the AmirLauncher desktop interface",
    "mock.skinCaption": "64×64 local resource pack (1.8+, visible to you only)",
    "mock.logLine1": "[14:02:11] [INFO] Starting Minecraft 1.21.4 (Fabric)",
    "mock.logLine2": "[14:02:12] [INFO] Using shared Java runtime: java-21",
    "mock.logLine3": "[14:02:13] [OK] SHA-1 verification complete",
    "mock.wizardHint": "Welcome wizard: language/theme → player name → folders & source",

    "why.1.val": "Lightweight build",
    "why.1.label": "Rust + Tauri 2, no bundled Chromium",
    "why.2.val": "Privacy-first",
    "why.2.label": "No telemetry, HTTPS-only downloads",
    "why.3.val": "Offline-ready",
    "why.3.label": "Play without internet",
    "why.4.val": "Bilingual UI",
    "why.4.label": "Persian (RTL) & English",

    "features.eyebrow": "Features",
    "features.title": "Everything you need to launch and play.",
    "features.desc":
      "Focused tools for offline play, mods, skins, and troubleshooting — without bloat.",

    "feat.offline.title": "Instant offline accounts & offline play",
    "feat.offline.desc":
      "Start playing with just a username — no Microsoft login required. Once installed, instances run fully offline. A badge marks offline-ready instances, with one-click “Prepare for offline play”.",
    "feat.offline.badge": "Offline ready",
    "feat.offline.cta": "Prepare for offline play",

    "feat.mods.title": "Mod loaders, Modrinth & modpacks",
    "feat.mods.desc":
      "Install Fabric, Quilt, Forge, and NeoForge automatically. Search and install mods, resource packs, and shaders from Modrinth with dependency handling, update checks, and .mrpack import/export.",

    "feat.skins.title": "Local skins for offline play",
    "feat.skins.desc":
      "Import a 64×64 skin file or fetch by username. Applied automatically via a tiny resource pack (Minecraft 1.8+, visible to you only).",
    "feat.skins.swap": "Swap preview",

    "feat.instances.title": "Instances & smart Java",
    "feat.instances.desc":
      "Separate instances with per-instance Java and RAM, duplicate, world backup & restore, and quick folder access. Java runtimes download once to a shared folder.",
    "feat.instances.chip1": "Shared Java",
    "feat.instances.chip2": "World backups",
    "feat.instances.chip3": "Duplicate",

    "feat.diag.title": "Crash diagnostics & logs",
    "feat.diag.desc":
      "Plain-language explanations for crashes (Java version, RAM, missing dependency, mixin, GPU driver) plus one-click masked diagnostic copy and live logs.",

    "feat.safety.title": "Fast, safe & bilingual",
    "feat.safety.desc":
      "Parallel SHA-1 verified downloads with retry and optional BMCLAPI mirror. HTTPS-only, path-traversal-safe extraction, welcome wizard, RTL Persian & English UI, and light/dark/system themes.",
    "feat.safety.chip1": "SHA-1 verified",
    "feat.safety.chip2": "BMCLAPI mirror",
    "feat.safety.chip3": "HTTPS-only",

    "shots.eyebrow": "Interface",
    "shots.title": "Designed to stay out of your way.",
    "shots.desc":
      "Keyboard-accessible, responsive, and consistent in both Persian RTL and English LTR.",
    "shots.tab.instances": "Instances",
    "shots.tab.mods": "Mods",
    "shots.tab.skins": "Skins",
    "shots.tab.diagnostics": "Diagnostics",
    "shots.tab.settings": "Settings",
    "shots.mock.backup": "Backups",
    "shots.mock.folder": "Folder",
    "shots.mock.mod1": "Performance optimization · Fabric",
    "shots.mock.mod2": "General-purpose optimization",
    "shots.mock.mod3": "Shader pack · Modrinth",
    "shots.mock.installed": "Installed",
    "shots.mock.update": "Update",
    "shots.mock.install": "Install",
    "shots.mock.skinTitle": "Offline Skin Manager",
    "shots.mock.skinNote":
      "Applies via a tiny resource pack (Minecraft 1.8+, visible to you only).",
    "shots.mock.importPng": "Import 64×64 PNG",
    "shots.mock.fetchUser": "Fetch by username",
    "shots.mock.diagTitle": "Crash analysis",
    "shots.mock.copyDiag": "Copy diagnostic info",
    "shots.mock.copied": "Copied (masked)",
    "shots.mock.masked": "Masks username, paths & tokens",
    "shots.mock.lang": "Language",
    "shots.mock.theme": "Theme",
    "shots.mock.themeVal": "Light · Dark · System",
    "shots.mock.source": "Download source",
    "shots.mock.wizard": "First-run wizard",
    "shots.mock.wizardVal": "Language · Name · Folders",

    "how.eyebrow": "How it works",
    "how.title": "From download to your first world in minutes.",
    "how.s1.num": "1",
    "how.s1.title": "Download & install",
    "how.s1.desc":
      "Run the lightweight Windows installer. It creates a desktop shortcut and stores Java runtimes in a shared folder.",
    "how.s2.num": "2",
    "how.s2.title": "Create your player",
    "how.s2.desc":
      "Follow the short welcome wizard: choose language & theme, pick a player name, and select your folders and download source.",
    "how.s3.num": "3",
    "how.s3.title": "Create an instance & press Play",
    "how.s3.desc":
      "Pick a Minecraft version and loader (Fabric, Quilt, Forge, or NeoForge). AmirLauncher handles Java and files automatically.",

    "dl.eyebrow": "Download",
    "dl.title": "Get AmirLauncher for Windows",
    "dl.cta": "Download Installer",
    "dl.allReleases": "All releases",
    "dl.gtk.title": "Good to know",
    "dl.gtk.1": "Microsoft sign-in is not supported yet — offline accounts only.",
    "dl.gtk.2":
      "The installer is not code-signed, so Windows SmartScreen may show a warning. Click “More info → Run anyway”.",
    "dl.gtk.3":
      "Custom skins are applied via a local resource pack and are visible only to you.",
    "dl.verify.summary": "Verify your download (SHA-256)",
    "dl.verify.desc":
      "Compare the SHA-256 checksum after downloading in PowerShell with Get-FileHash:",
    "dl.verify.copy": "Copy command",
    "dl.verify.copied": "Copied",

    "faq.eyebrow": "FAQ",
    "faq.title": "Frequently asked questions",
    "faq.q1": "Is AmirLauncher free?",
    "faq.a1":
      "Yes. AmirLauncher is free to download and use on Windows 10/11.",
    "faq.q2": "Do I need a Microsoft account?",
    "faq.a2":
      "No. AmirLauncher currently supports offline accounts only — just enter a username and play. Microsoft sign-in is not supported yet.",
    "faq.q3": "Can I play without an internet connection?",
    "faq.a3":
      "Yes. Once an instance is installed, it launches fully offline. A badge shows which instances are “offline ready”, and you can click “Prepare for offline play” to make sure all required files are downloaded.",
    "faq.q4": "Will other players see my skin?",
    "faq.a4":
      "No. Because offline accounts do not use Mojang skin servers, AmirLauncher applies your 64×64 skin automatically through a tiny local resource pack (Minecraft 1.8+). It is only visible to you.",
    "faq.q5": "Does it support mods, shaders, and modpacks?",
    "faq.a5":
      "Yes. It automatically installs Fabric, Quilt, Forge, and NeoForge, searches Modrinth for mods, resource packs, and shaders (with dependency handling and update checks), and supports importing and exporting Modrinth .mrpack modpacks.",
    "faq.q6": "Why does Windows SmartScreen show a warning?",
    "faq.a6":
      "The installer is not code-signed with a paid certificate, so Windows may display a standard SmartScreen warning. Click “More info” and then “Run anyway” to install.",
    "faq.q7": "Where are my files and Java runtimes stored?",
    "faq.a7":
      "You choose your folders during the first-run welcome wizard. Java runtimes are downloaded automatically into a shared folder to avoid duplicates, and each instance has quick folder access and world backup/restore.",
    "faq.q8": "Is AmirLauncher affiliated with Mojang or Microsoft?",
    "faq.a8":
      "No. AmirLauncher is an independent project. It is not an official Minecraft product and is not approved by or associated with Mojang or Microsoft.",
    "faq.q9": "Does AmirLauncher collect telemetry or analytics?",
    "faq.a9":
      "No. AmirLauncher does not collect telemetry, usage tracking, or analytics. Downloads use HTTPS only, and the diagnostic copy button masks your username, paths, and tokens.",

    "footer.desc":
      "Lightweight, fast Minecraft Java launcher for Windows.",
    "footer.releases": "Releases",
    "footer.disclaimer":
      "This launcher is not affiliated with Microsoft or Mojang; it is an independent project.",
    "footer.credit": "Developed by Amirhossein",
  },

  fa: {
    "meta.title": "AmirLauncher — لانچر سبک و سریع ماینکرفت",
    "meta.description":
      "لانچر سبک و مدرن Minecraft Java Edition برای ویندوز با اجرای آفلاین، اتصال به Modrinth، مدیریت هوشمند Java و رابط فارسی و انگلیسی.",
    "meta.versionBadge": "نسخه ۰.۱.۰",
    "a11y.skip": "رفتن به محتوای اصلی",

    "nav.features": "ویژگی‌ها",
    "nav.screenshots": "تصاویر محیط",
    "nav.how": "نحوه کار",
    "nav.faq": "سوالات متداول",
    "nav.download": "دانلود",
    "nav.langTooltip": "تغییر به انگلیسی",
    "nav.themeTooltip": "تغییر پوسته (روشن / تیره / سیستم)",

    "hero.tagline": "سبک. سریع. مدرن.",
    "hero.title": "راهی سبک‌تر برای بازی ماینکرفت.",
    "hero.subtitle":
      "لانچر مدرن Minecraft Java Edition برای ویندوز — ساخته‌شده با Rust و Tauri 2 برای اجرای آفلاین، نصب آسان ماد از Modrinth و رابط فارسی و انگلیسی.",
    "hero.downloadCta": "دانلود برای ویندوز",
    "hero.exploreCta": "مشاهده ویژگی‌ها",
    "hero.pill2": "ویندوز ۱۰ و ۱۱ (۶۴ بیتی)",

    "mock.home": "خانه",
    "mock.instances": "نمونه‌ها",
    "mock.mods": "مادها",
    "mock.skins": "اسکین‌ها",
    "mock.logs": "گزارش‌ها",
    "mock.settings": "تنظیمات",
    "mock.ready": "آماده برای بازی",
    "mock.offlineAccount": "حساب آفلاین",
    "mock.offlineReady": "آماده آفلاین",
    "mock.play": "شروع بازی",
    "mock.launching": "در حال اجرا…",
    "mock.checking": "بررسی صحت فایل‌ها (SHA-1)",
    "mock.javaLabel": "نسخه Java",
    "mock.ramLabel": "حافظه RAM",
    "mock.prepareOffline": "آماده‌سازی برای بازی آفلاین",
    "mock.previewAria": "پیش‌نمایش تعاملی محیط برنامه AmirLauncher",
    "mock.skinCaption": "ریسورس‌پک محلی ۶۴×۶۴ (۱.۸ به بالا، فقط برای خودتان)",
    "mock.logLine1": "[14:02:11] [INFO] Starting Minecraft 1.21.4 (Fabric)",
    "mock.logLine2": "[14:02:12] [INFO] Using shared Java runtime: java-21",
    "mock.logLine3": "[14:02:13] [OK] SHA-1 verification complete",
    "mock.wizardHint": "ویزارد اولیه: زبان و پوسته ← نام بازیکن ← پوشه‌ها و منبع دانلود",

    "why.1.val": "ساخت سبک",
    "why.1.label": "Rust و Tauri 2، بدون مرورگر همراه",
    "why.2.val": "حریم خصوصی",
    "why.2.label": "بدون تلمتری، دانلود فقط با HTTPS",
    "why.3.val": "آماده آفلاین",
    "why.3.label": "اجرا بدون نیاز به اینترنت",
    "why.4.val": "رابط دوزبانه",
    "why.4.label": "فارسی (راست‌به‌چپ) و انگلیسی",

    "features.eyebrow": "ویژگی‌ها",
    "features.title": "هر آنچه برای اجرا و مدیریت بازی نیاز دارید.",
    "features.desc":
      "امکانات کاربردی برای بازی آفلاین، ماد، اسکین و عیب‌یابی — بدون شلوغی و سنگینی اضافی.",

    "feat.offline.title": "حساب آفلاین فوری و اجرا بدون اینترنت",
    "feat.offline.desc":
      "فقط با انتخاب یک نام کاربری بازی را شروع کنید؛ بدون نیاز به ورود مایکروسافت. بعد از نصب، بازی کاملاً آفلاین اجرا می‌شود و دکمه «آماده‌سازی برای بازی آفلاین» همه‌چیز را بررسی می‌کند.",
    "feat.offline.badge": "آماده آفلاین",
    "feat.offline.cta": "آماده‌سازی برای آفلاین",

    "feat.mods.title": "لودرهای ماد، Modrinth و مادپک‌ها",
    "feat.mods.desc":
      "نصب خودکار Fabric، Quilt، Forge و NeoForge. جستجو و نصب ماد، ریسورس‌پک و شیدر از Modrinth همراه با مدیریت وابستگی‌ها، بررسی آپدیت و ایمپورت/اکسپورت فایل‌های .mrpack.",

    "feat.skins.title": "اسکین برای حساب‌های آفلاین",
    "feat.skins.desc":
      "ورود فایل اسکین ۶۴×۶۴ یا دریافت با نام کاربری. به‌طور خودکار از طریق یک ریسورس‌پک سبک اعمال می‌شود (نسخه ۱.۸ به بالا، فقط برای خودتان قابل مشاهده است).",
    "feat.skins.swap": "تغییر رنگ",

    "feat.instances.title": "مدیریت نمونه‌ها و Java هوشمند",
    "feat.instances.desc":
      "جداسازی نسخه‌ها با تنظیم جداگانه Java و RAM، کپی‌گرفتن از نمونه، بکاپ و بازیابی دنیاها و دسترسی سریع به پوشه‌ها. نسخه‌های Java یک بار در پوشه مشترک دانلود می‌شوند.",
    "feat.instances.chip1": "Java مشترک",
    "feat.instances.chip2": "بکاپ دنیاها",
    "feat.instances.chip3": "تکثیر نمونه",

    "feat.diag.title": "عیب‌یابی کرش و نمایش لاگ",
    "feat.diag.desc":
      "توضیح ساده علت کرش (نسخه Java، کمبود RAM، نبود ماد وابسته، مشکل mixin یا درایور گرافیک)، کپی یک‌کلیکی اطلاعات با پوشاندن نام و مسیرها و نمایش زنده لاگ بازی.",

    "feat.safety.title": "سریع، امن و دوزبانه",
    "feat.safety.desc":
      "دانلود موازی با بررسی SHA-1، تلاش مجدد خودکار و آینه اختیاری BMCLAPI. فقط HTTPS، استخراج امن، ویزارد راه‌اندازی اولیه و رابط فارسی راست‌به‌چپ.",
    "feat.safety.chip1": "تأیید SHA-1",
    "feat.safety.chip2": "آینه BMCLAPI",
    "feat.safety.chip3": "فقط HTTPS",

    "shots.eyebrow": "محیط برنامه",
    "shots.title": "طراحی شده تا تمرکزتان روی بازی بماند.",
    "shots.desc":
      "پشتیبانی کامل از کیبورد، واکنش‌گرا و هماهنگ در هر دو حالت فارسی و انگلیسی.",
    "shots.tab.instances": "نمونه‌ها",
    "shots.tab.mods": "مادها",
    "shots.tab.skins": "اسکین‌ها",
    "shots.tab.diagnostics": "عیب‌یابی",
    "shots.tab.settings": "تنظیمات",
    "shots.mock.backup": "بکاپ‌ها",
    "shots.mock.folder": "پوشه",
    "shots.mock.mod1": "بهینه‌سازی سرعت · Fabric",
    "shots.mock.mod2": "بهینه‌سازی عمومی بازی",
    "shots.mock.mod3": "شیدر‌پک · Modrinth",
    "shots.mock.installed": "نصب‌شده",
    "shots.mock.update": "به‌روزرسانی",
    "shots.mock.install": "نصب",
    "shots.mock.skinTitle": "مدیریت اسکین آفلاین",
    "shots.mock.skinNote":
      "از طریق یک ریسورس‌پک سبک اعمال می‌شود (نسخه ۱.۸ به بالا، فقط برای خودتان).",
    "shots.mock.importPng": "انتخاب فایل ۶۴×۶۴ PNG",
    "shots.mock.fetchUser": "دریافت با نام کاربری",
    "shots.mock.diagTitle": "تحلیل کرش",
    "shots.mock.copyDiag": "کپی اطلاعات عیب‌یابی",
    "shots.mock.copied": "کپی شد (اطلاعات پنهان‌شده)",
    "shots.mock.masked": "نام کاربری، مسیرها و توکن‌ها پنهان می‌شوند",
    "shots.mock.lang": "زبان",
    "shots.mock.theme": "پوسته",
    "shots.mock.themeVal": "روشن · تیره · سیستم",
    "shots.mock.source": "منبع دانلود",
    "shots.mock.wizard": "ویزارد اولیه",
    "shots.mock.wizardVal": "زبان · نام بازیکن · پوشه‌ها",

    "how.eyebrow": "نحوه کار",
    "how.title": "از دانلود تا اولین دنیای شما در چند دقیقه.",
    "how.s1.num": "۱",
    "how.s1.title": "دانلود و نصب",
    "how.s1.desc":
      "فایل نصب سبک ویندوز را اجرا کنید. میانبر دسکتاپ ساخته می‌شود و Java در پوشه مشترک نگهداری خواهد شد.",
    "how.s2.num": "۲",
    "how.s2.title": "ساخت حساب بازیکن",
    "how.s2.desc":
      "در ویزارد راه‌اندازی اولیه، زبان و پوسته، نام کاربری، مسیر پوشه‌ها و منبع دانلود را انتخاب کنید.",
    "how.s3.num": "۳",
    "how.s3.title": "ساخت نمونه و شروع بازی",
    "how.s3.desc":
      "نسخه ماینکرفت و لودر دلخواه (Fabric، Quilt، Forge یا NeoForge) را انتخاب کنید تا بقیه کارها خودکار انجام شود.",

    "dl.eyebrow": "دانلود",
    "dl.title": "دریافت AmirLauncher برای ویندوز",
    "dl.cta": "دانلود فایل نصب",
    "dl.allReleases": "همه نسخه‌ها",
    "dl.gtk.title": "خوب است بدانید",
    "dl.gtk.1":
      "ورود با حساب مایکروسافت هنوز پشتیبانی نمی‌شود (فقط حساب آفلاین).",
    "dl.gtk.2":
      "فایل نصب امضای دیجیتال ندارد؛ ممکن است ویندوز SmartScreen هشدار دهد. روی «More info ← Run anyway» کلیک کنید.",
    "dl.gtk.3":
      "اسکین‌های آفلاین از طریق ریسورس‌پک محلی اعمال می‌شوند و فقط برای خودتان دیده می‌شوند.",
    "dl.verify.summary": "بررسی صحت فایل دانلود (SHA-256)",
    "dl.verify.desc":
      "پس از دانلود می‌توانید هش SHA-256 فایل را در PowerShell با دستور Get-FileHash مقایسه کنید:",
    "dl.verify.copy": "کپی دستور",
    "dl.verify.copied": "کپی شد",

    "faq.eyebrow": "سوالات متداول",
    "faq.title": "پاسخ به پرسش‌های رایج",
    "faq.q1": "آیا AmirLauncher رایگان است؟",
    "faq.a1":
      "بله. دانلود و استفاده از AmirLauncher در ویندوز ۱۰ و ۱۱ رایگان است.",
    "faq.q2": "آیا نیاز به حساب مایکروسافت دارم؟",
    "faq.a2":
      "خیر. در حال حاضر فقط حساب‌های آفلاین پشتیبانی می‌شوند — کافی است یک نام کاربری وارد کنید و بازی کنید.",
    "faq.q3": "آیا می‌توانم بدون اینترنت بازی کنم؟",
    "faq.a3":
      "بله. بعد از نصب یک نمونه، اجرای آن کاملاً آفلاین است. یک نشانگر نشان می‌دهد کدام نمونه‌ها «آماده آفلاین» هستند.",
    "faq.q4": "آیا بقیه بازیکنان اسکین من را می‌بینند؟",
    "faq.a4":
      "خیر. چون حساب‌های آفلاین از سرورهای Mojang استفاده نمی‌کنند، اسکین از طریق یک ریسورس‌پک محلی روی سیستم خودتان نمایش داده می‌شود.",
    "faq.q5": "آیا از ماد، شیدر و مادپک پشتیبانی می‌کند؟",
    "faq.a5":
      "بله. Fabric، Quilt، Forge و NeoForge به‌صورت خودکار نصب می‌شوند و می‌توانید از Modrinth ماد، شیدر و مادپک .mrpack نصب یا صادر کنید.",
    "faq.q6": "چرا ویندوز SmartScreen هشدار می‌دهد؟",
    "faq.a6":
      "چون فایل نصب گواهی امضای دیجیتال پولی ندارد، ویندوز یک هشدار معمول نمایش می‌دهد. با زدن «More info» و سپس «Run anyway» نصب انجام می‌شود.",
    "faq.q7": "فایل‌ها و نسخه‌های Java کجا ذخیره می‌شوند؟",
    "faq.a7":
      "مسیرها را در ویزارد اولین اجرا انتخاب می‌کنید. نسخه‌های Java برای جلوگیری از دانلود تکراری در یک پوشه مشترک ذخیره می‌شوند.",
    "faq.q8": "آیا AmirLauncher وابسته به Mojang یا مایکروسافت است؟",
    "faq.a8":
      "خیر. این یک پروژه مستقل است و هیچ ارتباطی با Mojang یا Microsoft ندارد.",
    "faq.q9": "آیا AmirLauncher تله‌متری یا اطلاعات کاربری جمع‌آوری می‌کند؟",
    "faq.a9":
      "خیر. AmirLauncher هیچ تله‌متری، ردیابی یا تحلیل رفتاری جمع‌آوری نمی‌کند. دانلودها فقط از طریق HTTPS انجام می‌شوند و دکمه کپی اطلاعات عیب‌یابی نام کاربری، مسیرها و توکن‌های شما را پنهان می‌کند.",

    "footer.desc": "لانچر سبک و سریع Minecraft Java برای ویندوز.",
    "footer.releases": "نسخه‌ها",
    "footer.disclaimer":
      "این لانچر هیچ وابستگی به Microsoft یا Mojang ندارد و یک پروژه مستقل است.",
    "footer.credit": "ساخته شده توسط Amirhossein",
  },
} as const;

export type I18nKey = keyof typeof I18N.en;
