// Centralized Portfolio Configuration — Phạm Minh Chiến (pmchien.cv)
// Maintain all profile, projects, experience, and tech stack entries here.

window.PORTFOLIO_DATA = {
  meta: {
    siteUrl: "https://pmchien.cv",
    domain: "pmchien.cv",
    defaultLang: "vi",
    defaultTheme: "dark",
    showPhone: true // Set to false to hide phone number on the public Contact section
  },

  profile: {
    fullName: "Phạm Minh Chiến",
    shortName: "Chiến Phạm",
    initials: "PMC",
    headline: {
      vi: "Full-Stack & Mobile Developer | Automation Engineering Student @ HUST | AI Tooling & Self-Hosted Systems Builder",
      en: "Full-Stack & Mobile Developer | Automation Engineering Student @ HUST | AI Tooling & Self-Hosted Systems Builder"
    },
    availability: {
      vi: "Sẵn sàng cho cơ hội Thực tập / Kiến tập (Software Engineering, Full-Stack, Mobile, AI Application)",
      en: "Open to Internship / Trainee roles (Software Engineering, Full-Stack, Mobile, AI Application)"
    },
    heroTitle: {
      prefix: { vi: "Xây dựng hệ thống ", en: "Engineering " },
      highlight: { vi: "thực chiến", en: "resilient" },
      suffixBeforeUnderline: { vi: "từ web đến ", en: "systems from web to " },
      underline: { vi: "phần cứng", en: "hardware" }
    },
    summary: {
      vi: "Sinh viên năm 3 ngành Tự động hóa tại Đại học Bách khoa Hà Nội (HUST). Tập trung xây dựng sản phẩm Full-Stack hiệu năng cao, ứng dụng di động, hệ thống AI chống gian lận, công cụ mã hóa vật lý và hạ tầng self-hosted trên Linux.",
      en: "Junior Automation Engineering student at Hanoi University of Science and Technology (HUST). Focused on shipping performant full-stack web apps, cross-platform mobile apps, anti-fraud AI pipelines, air-gapped security tools, and self-hosted Linux systems."
    },
    philosophy: {
      vi: "Kết hợp tư duy điều khiển hệ thống của kỹ sư Tự động hóa với tốc độ thực thi của Full-Stack & Mobile Developer — ưu tiên kiến trúc rõ ràng, độ trễ thấp, khả năng vận hành bền bỉ và giải quyết bài toán thực tế.",
      en: "Combining systems-level discipline from Automation Engineering with full-stack and mobile execution speed — prioritizing clean architecture, low latency, resilient deployment, and real-world problem solving."
    },
    education: {
      school: {
        vi: "Đại học Bách khoa Hà Nội (HUST)",
        en: "Hanoi University of Science and Technology (HUST)"
      },
      major: {
        vi: "Kỹ thuật Điều khiển & Tự động hóa — Sinh viên năm 3",
        en: "Control & Automation Engineering — 3rd-Year Undergraduate"
      },
      gpa: "3.02 / 4.0",
      location: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" }
    },
    languages: [
      {
        name: { vi: "Tiếng Việt", en: "Vietnamese" },
        level: { vi: "Bản ngữ", en: "Native" }
      },
      {
        name: { vi: "Tiếng Trung", en: "Chinese (Mandarin)" },
        level: { vi: "HSK 3–4", en: "HSK 3–4" }
      },
      {
        name: { vi: "Tiếng Anh", en: "English" },
        level: {
          vi: "Giao tiếp cơ bản & đọc hiểu tài liệu kỹ thuật",
          en: "Basic communication & technical documentation"
        }
      }
    ],
    contact: {
      website: "https://pmchien.cv",
      github: "https://github.com/YIZ006",
      githubHandle: "@YIZ006",
      linkedin: "https://vn.linkedin.com/in/chi%E1%BA%BFn-ph%E1%BA%A1m-5808a13a5",
      email: "phamc13579@gmail.com",
      phone: "0339799810"
    }
  },

  marqueeItems: [
    { projectId: "ieltshsk", tag: "FEATURED", title: "IeltsHSK (ieltshsk.me)", desc: { vi: "ASP.NET Core + PostgreSQL + Upstash Redis + PWA Offline", en: "ASP.NET Core + PostgreSQL + Upstash Redis + Offline PWA" } },
    { projectId: "shieldlink-keri-ai", tag: "AI EXTENSION", title: "ShieldLink · Keri AI", desc: { vi: "MV3 Extension + @keri/ml LightGBM + Cloudflare Workers + Android", en: "MV3 Extension + @keri/ml LightGBM + Cloudflare Workers + Android" } },
    { projectId: "paper-void", tag: "SECURITY VAULT", title: "PAPER-VOID (57mm Vault)", desc: { vi: "AES-256-GCM + Reed-Solomon PV-RIBBON + Android BLE Bridge", en: "AES-256-GCM + Reed-Solomon PV-RIBBON + Android BLE Bridge" } },
    { projectId: "phonebox-dev", tag: "SYSTEMS & MOBILE", title: "PhoneBox Dev Edition", desc: { vi: ".NET 10 + Kotlin + UDP :8767 Touchpad + 2-Way Audio", en: ".NET 10 + Kotlin + UDP :8767 Touchpad + 2-Way Audio" } },
    { projectId: "iconnative", tag: "MOBILE & AI", title: "IConNative (Orbit v1.5.2)", desc: { vi: "Flutter + On-Device ML + iOS WidgetKit / Android RemoteViews", en: "Flutter + On-Device ML + iOS WidgetKit / Android RemoteViews" } },
    { projectId: "dinh-vi-yimei", tag: "IOT TELEMETRY", title: "Yimei Tracking Ecosystem", desc: { vi: "Android Java (OSMDroid/BLE) + Flask REST + ESP32 Beacon", en: "Android Java (OSMDroid/BLE) + Flask REST + ESP32 Beacon" } }
  ],

  architectureNodes: {
    modes: [
      {
        id: "fullstack",
        label: { vi: "Full-Stack & Edge", en: "Full-Stack & Edge" },
        summary: {
          vi: "Luồng Web tối ưu độ trễ: Cloudflare phân phối & bảo vệ biên → ASP.NET Core / Laravel / Node.js xử lý nghiệp vụ → Redis cache & PostgreSQL / MySQL lưu trữ.",
          en: "Low-latency web flow: Cloudflare edge protection → ASP.NET Core / Laravel / Node.js APIs → Redis caching & PostgreSQL / MySQL persistence."
        },
        activeNodes: [0, 1, 2, 3]
      },
      {
        id: "ai",
        label: { vi: "AI & Anti-Fraud", en: "AI & Anti-Fraud" },
        summary: {
          vi: "Kiến trúc luồng kép (Dual-Flow): chạy suy luận LightGBM Pure-TS 0 ms tại client/extension kết hợp Cloudflare Workers AI, RDAP/OSINT và xác thực đa tín hiệu.",
          en: "Dual-flow intelligence: 0 ms Pure-TS LightGBM inference on client/extension paired with Cloudflare Workers AI, RDAP/OSINT, and multi-signal corroboration."
        },
        activeNodes: [0, 1, 4, 5]
      },
      {
        id: "systems",
        label: { vi: "Systems & Hardware", en: "Systems & Hardware" },
        summary: {
          vi: "Tự vận hành & phần cứng: Debian home server (Docker + AdGuard Home + Tailscale), cầu nối PC ↔ Android qua ADB/UDP/BLE và vi điều khiển ESP32.",
          en: "Self-hosted & hardware stack: Debian home server (Docker + AdGuard Home + Tailscale), PC ↔ Android bridges via ADB/UDP/BLE, and ESP32 nodes."
        },
        activeNodes: [2, 3, 4, 5]
      }
    ],
    nodes: [
      { code: "01", title: "Client & Extension", sub: "MV3 Extension · Flutter · React · Blazor" },
      { code: "02", title: "Edge & Security", sub: "Cloudflare Workers · AES-256-GCM · Dual-Flow" },
      { code: "03", title: "Backend Core", sub: "ASP.NET Core (.NET 10) · Laravel · Flask · Express" },
      { code: "04", title: "Data & Cache", sub: "PostgreSQL · D1 · MySQL · Upstash Redis" },
      { code: "05", title: "AI & ML Inference", sub: "@keri/ml LightGBM · On-Device ML · Gemini API" },
      { code: "06", title: "Infra & Embedded", sub: "Debian · Docker · Tailscale · BLE · ESP32" }
    ]
  },

  categories: [
    { id: "all", label: { vi: "Tất cả", en: "All" } },
    { id: "Full-Stack", label: { vi: "Full-Stack", en: "Full-Stack" } },
    { id: "AI & Data", label: { vi: "AI & Data", en: "AI & Data" } },
    { id: "Mobile", label: { vi: "Mobile", en: "Mobile" } },
    { id: "Systems & Hardware", label: { vi: "Systems & Hardware", en: "Systems & Hardware" } }
  ],

  projects: [
    {
      id: "ieltshsk",
      featured: true,
      title: "IeltsHSK (ieltshsk.me)",
      categories: ["Full-Stack", "AI & Data"],
      period: { vi: "08/2026 – Hiện tại", en: "08/2026 – Present" },
      role: { vi: "Founder & Full-Stack Developer", en: "Founder & Full-Stack Developer" },
      liveUrl: "https://ieltshsk.me",
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Nền tảng web học và đánh giá tự động song ngữ Anh (IELTS) – Trung (HSK), tối ưu trải nghiệm học liên tục với chế độ hoạt động ngoại tuyến (PWA).",
        en: "Bilingual English (IELTS) & Chinese (HSK) learning and automated assessment web platform with seamless offline PWA support."
      },
      highlights: {
        vi: [
          "Kiến trúc full-stack tối ưu tốc độ truy vấn bằng Redis caching trên Upstash và lớp bảo vệ/phân phối qua Cloudflare.",
          "Hỗ trợ Progressive Web App (PWA) cho phép ôn tập offline mượt mà trên cả máy tính lẫn điện thoại.",
          "Tự xây dựng và chuẩn hóa bộ dữ liệu ngôn ngữ quy mô lớn: hơn 11.300 từ vựng tiếng Anh (chuẩn Oxford & chủ đề IELTS Academic) và bộ CSV đầy đủ HSK 1–6 (chuẩn HSK 3.0) kèm Pinyin, từ loại, nghĩa tiếng Việt và câu ví dụ."
        ],
        en: [
          "Full-stack architecture tuned for fast query latency using Upstash Redis caching and Cloudflare edge caching/protection.",
          "Progressive Web App (PWA) support enabling smooth offline revision across desktop and mobile devices.",
          "Curated and standardized large-scale linguistic datasets: 11,300+ English vocabulary entries (Oxford & IELTS Academic) and complete HSK 1–6 (HSK 3.0) CSV sets with Pinyin, POS tags, Vietnamese meanings, and example sentences."
        ]
      },
      techStack: [".NET (ASP.NET Core)", "PostgreSQL (Supabase)", "Redis (Upstash)", "Cloudflare", "PWA"]
    },
    {
      id: "shieldlink-keri-ai",
      featured: true,
      title: "ShieldLink · Keri AI (Extension & Anti-Fraud Ecosystem)",
      subtitle: { vi: "MoMo Tech Contest 2026", en: "MoMo Tech Contest 2026" },
      categories: ["AI & Data", "Full-Stack", "Mobile"],
      period: { vi: "11/2026 – 12/2026", en: "11/2026 – 12/2026" },
      role: { vi: "Team Leader — Đội BKHAUI", en: "Team Leader — Team BKHAUI" },
      liveUrl: "https://shield-link.me",
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Hệ sinh thái trợ lý AI phòng chống lừa đảo trực tuyến & quét mã QR giả mạo (Extension MV3 + Mobile App + Dual Cloudflare Workers), dự thi MoMo Tech Contest 2026.",
        en: "Anti-phishing & QR fraud detection AI ecosystem (MV3 Browser Extension + Android App + Dual Cloudflare Workers), built for MoMo Tech Contest 2026."
      },
      highlights: {
        vi: [
          "Xây dựng lõi @keri/ml Pure-TypeScript (LightGBM cho URL/SMS, bộ phân tích VietQR EMVCo & CRC-16, nhận diện IDN Homograph / giả mạo thương hiệu) chạy đồng nhất 0 ms trên cả Extension, Android và Cloudflare Workers.",
          "Phát triển Browser Extension MV3 (WXT + TypeScript) cho Chrome/Edge: Domain X-Ray, Form Guard chống rò OTP, Hover Shield, Side Panel chat Keri AI và xuất miền Gmail qua QR tự hủy 5 phút.",
          "Triển khai 2 backend Cloudflare Workers (Hono + D1 + KV + Workers AI + Cron) đồng bộ nguồn OSINT (Tín Nhiệm Mạng, PhishTank, OpenPhish, Tranco, OSV/KEV) và ứng dụng Android React Native + Kotlin Native."
        ],
        en: [
          "Built shared @keri/ml Pure-TypeScript core (LightGBM URL/SMS models, VietQR EMVCo CRC-16 parser, IDN Homograph & brand corroboration) running identically across Extension, Android, and Cloudflare Workers.",
          "Engineered an MV3 Browser Extension (WXT + TypeScript) for Chrome/Edge featuring Domain X-Ray, Form Guard, Link Hover Shield, Keri AI Side Panel, and 5-minute burn-after-read QR sync.",
          "Deployed dual Cloudflare Workers backends (Hono + D1 + KV + Workers AI + Cron) ingesting OSINT feeds alongside a React Native + Kotlin Android companion app."
        ]
      },
      techStack: ["WXT / MV3 Extension", "TypeScript", "Cloudflare Workers (D1/KV)", "LightGBM (@keri/ml)", "React Native / Kotlin"]
    },
    {
      id: "paper-void",
      featured: true,
      title: "PAPER-VOID — Thermal Paper-Key File Vault",
      categories: ["Systems & Hardware", "Full-Stack"],
      period: { vi: "11/2026", en: "11/2026" },
      role: { vi: "Creator & Systems Engineer", en: "Creator & Systems Engineer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006/PAPER-VOID-Thermal-Paper-Key-File-Vault",
      shortDesc: {
        vi: "Hệ thống mã hóa file theo kiến trúc Hybrid Paper-Key Vault chuẩn AES-256-GCM, biến máy in nhiệt mini 57mm (TinyPrint X5) thành két khóa vật lý Air-Gapped.",
        en: "Hybrid Paper-Key File Vault encrypting files with streaming AES-256-GCM and turning a 57mm mini thermal printer (TinyPrint X5) into an air-gapped physical key."
      },
      highlights: {
        vi: [
          "Mã hóa streaming AES-256-GCM (1 MB/chunk + SHA-256 + tùy chọn 2FA scrypt) ra file .pvvault, còn Master Key 256-bit được đóng gói thành 1 Thẻ Khóa duy nhất dài ~8.4 cm.",
          "Thiết kế mã quang học PV-RIBBON v1 dùng thuật toán sửa lỗi Reed-Solomon RS(158, 86) (dư thừa 45.6%) + 3 dòng Base32 CRC-16 chịu nhăn, mờ và xoay 180°.",
          "Phát triển app Android TinyPrint Bridge kết nối PC qua USB ADB / Tailscale (:9100), vừa in trực tiếp qua Bluetooth BLE (MXW01 / Classic) vừa quét camera Live để giải mã."
        ],
        en: [
          "Streaming AES-256-GCM encryption (1 MB chunks + SHA-256 + optional scrypt 2FA) outputting .pvvault containers while packing the 256-bit key onto a single ~8.4 cm paper strip.",
          "Engineered PV-RIBBON v1 optical encoding with Reed-Solomon RS(158, 86) error correction (45.6% redundancy) plus fallback Base32 + CRC-16 recovery lines.",
          "Built TinyPrint Bridge Android companion over USB ADB / Tailscale (:9100) for direct BLE thermal printing (MXW01 / Classic) and live camera key scanning."
        ]
      },
      techStack: ["Python", "AES-256-GCM", "Reed-Solomon", "Android (BLE / Camera)", "USB ADB / Tailscale"]
    },
    {
      id: "phonebox-dev",
      featured: true,
      title: "PhoneBox (AI Coding & Dev Edition)",
      categories: ["Systems & Hardware", "Mobile", "Full-Stack"],
      period: { vi: "11/2026", en: "11/2026" },
      role: { vi: "Developer (Extended Fork)", en: "Developer (Extended Fork)" },
      liveUrl: "https://github.com/YIZ006/PhoneBox-for-dev/releases/latest",
      repoUrl: "https://github.com/YIZ006/PhoneBox-for-dev",
      shortDesc: {
        vi: "Biến điện thoại Android thành bảng điều khiển, touchpad độ trễ thấp, micro 2 chiều và màn hình theo dõi quota/phiên AI coding (Antigravity, Codex, Claude Code) cho PC.",
        en: "Turns an Android phone into a low-latency PC desk panel, UDP touchpad, 2-way audio bridge, and live AI coding monitor (Antigravity, Codex, Claude Code)."
      },
      highlights: {
        vi: [
          "Xây dựng kênh Touchpad kết hợp WebSocket TCP_NODELAY và Raw UDP :8767 (tự nâng quyền Admin UIPI bypass trên Windows) cho tốc độ điều khiển mượt 60–120 FPS.",
          "Tích hợp âm thanh 2 chiều (PhoneMic 48 kHz qua VB-Cable & WASAPI Loopback PhoneSpeaker 24 kHz) cùng Floating Overlay Pill chạy nền ngoài ứng dụng.",
          "Mở rộng trên nền tảng ersinkoc/phonebox (.NET 10 Agent + Android Kotlin App) với 127 widgets, chuyển đổi đa máy tính qua LAN/Tailscale và cầu nối AI Agents."
        ],
        en: [
          "Implemented hybrid WebSocket TCP_NODELAY + Raw UDP :8767 touchpad streaming (with Windows Auto-Elevate UIPI bypass) for responsive 60–120 FPS cursor control.",
          "Added 2-way audio streaming (48 kHz PhoneMic to VB-Cable & 24 kHz WASAPI loopback PhoneSpeaker) and a persistent Android Floating Overlay Pill.",
          "Extended ersinkoc/phonebox (.NET 10 Agent + Kotlin Android App) with multi-PC switching over LAN/Tailscale and live AI coding session bridges."
        ]
      },
      techStack: [".NET 10 (C#)", "Android (Kotlin)", "WebSocket & Raw UDP", "WASAPI / VB-Cable", "Tailscale"]
    },
    {
      id: "iconnative",
      featured: false,
      title: "IConNative (ICNative — Orbit v1.5.2)",
      categories: ["Mobile", "AI & Data"],
      period: { vi: "09/2026 – 11/2026", en: "09/2026 – 11/2026" },
      role: { vi: "Mobile Developer", en: "Mobile Developer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006/ICNative",
      shortDesc: {
        vi: "Ứng dụng chia sẻ ảnh Home Screen Widget thời gian thực (tương tự Locket), tích hợp AI thị giác On-Device tự động nhận diện mép vật thể và neo sticker/meme (<500ms).",
        en: "Real-time Home Screen Widget photo-sharing app integrating On-Device Vision AI to detect object edges and anchor interactive meme stickers (<500ms)."
      },
      highlights: {
        vi: [
          "Xử lý nhận diện vật thể & neo sticker hoàn toàn On-Device (0 VNĐ Cloud AI), kèm tương tác kéo, xoay, phóng to thu nhỏ theo ngữ cảnh ảnh.",
          "Tối ưu bộ nén WebP <= 150 KB để vận hành bền vững trên Firebase Spark Tier miễn phí.",
          "Tích hợp Home Screen Widget đa nền tảng (Android RemoteViews & iOS WidgetKit qua App Groups) và quy trình debug trên máy thật qua Wireless ADB."
        ],
        en: [
          "100% On-Device object edge detection and contextual meme snapping (<500ms, zero Cloud AI cost) with interactive drag/rotate/scale controls.",
          "Built a WebP compression pipeline keeping payloads <= 150 KB to stay within Firebase Spark free-tier limits.",
          "Implemented cross-platform Home Widgets (Android RemoteViews & iOS WidgetKit via App Groups) with real-device Wireless ADB testing."
        ]
      },
      techStack: ["Flutter", "Dart", "Firebase", "On-Device ML Kit", "Android RemoteViews / WidgetKit"]
    },
    {
      id: "dinh-vi-yimei",
      featured: false,
      title: "Yimei Tracking Ecosystem (Định vị Yimei)",
      categories: ["Mobile", "Full-Stack", "Systems & Hardware"],
      period: { vi: "2026", en: "2026" },
      role: { vi: "Full-Stack, Mobile & Embedded Developer", en: "Full-Stack, Mobile & Embedded Developer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006/Dinh_vi_yimei",
      shortDesc: {
        vi: "Hệ sinh thái giám sát & định vị thiết bị 3 tầng kết hợp ứng dụng Android (OSMDroid + BLE), máy chủ điều khiển Flask/SQLite và beacon phần cứng ESP32.",
        en: "3-tier device telemetry and location tracking ecosystem combining an Android client (OSMDroid + BLE), Python/Flask REST backend, and ESP32 hardware beacon."
      },
      highlights: {
        vi: [
          "Phát triển Android Client bằng Java sử dụng Foreground Service, FusedLocationProvider, OkHttp và bản đồ OSMDroid (lọc nhiễu GPS <5m chống tràn bộ nhớ).",
          "Xây dựng Backend REST API bằng Python/Flask + SQLite lưu trữ telemetry, lịch sử di chuyển và hiển thị trên web dashboard.",
          "Lập trình node phần cứng ESP32 (C++) vừa hiển thị animation kiểu Dasai Mochi trên màn hình TFT vừa phát quảng bá BLE (YIMEI_RADAR_X) để điện thoại quét gần."
        ],
        en: [
          "Built the Java Android Client with Foreground Services, FusedLocationProvider, OkHttp telemetry, and OSMDroid maps (filtering <5m GPS drift).",
          "Implemented a Python/Flask + SQLite REST backend and web dashboard for device telemetry and route history.",
          "Programmed an ESP32 hardware beacon (C++) driving animated TFT frames and broadcasting BLE radar signals (YIMEI_RADAR_X)."
        ]
      },
      techStack: ["Android (Java)", "OSMDroid & BLE", "Python (Flask)", "SQLite", "ESP32 (C++)"]
    },
    {
      id: "vietlance",
      featured: false,
      title: "Vietlance — IT Recruitment & Freelance Platform",
      categories: ["Full-Stack"],
      period: { vi: "12/2025 – 01/2026", en: "12/2025 – 01/2026" },
      role: { vi: "Full-Stack Developer", en: "Full-Stack Developer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Nền tảng kết nối tuyển dụng IT và làm việc tự do (Freelance) tích hợp trợ lý AI và cơ chế đánh giá hồ sơ ứng viên.",
        en: "IT recruitment and freelance marketplace platform featuring an AI assistant and structured candidate evaluation."
      },
      highlights: {
        vi: [
          "Phân quyền đầy đủ theo vai trò Client (nhà tuyển dụng) và Talent (ứng viên/freelancer).",
          "Xây dựng tính năng cuộc thi chấm điểm CV (CV Scoring Competitions) giúp sàng lọc hồ sơ trực quan.",
          "Tích hợp chatbot hỗ trợ qua Gemini API, bảo mật form bằng Google reCAPTCHA, và hệ thống gửi thông báo qua Multi-mailer."
        ],
        en: [
          "Implemented role-based access control for Client (recruiter) and Talent (candidate/freelancer) workflows.",
          "Built CV Scoring Competitions to support structured, visual candidate screening.",
          "Integrated a Gemini API support chatbot, Google reCAPTCHA form protection, and Multi-mailer notifications."
        ]
      },
      techStack: ["PHP", "Laravel", "MySQL", "Gemini API", "Google reCAPTCHA"]
    },
    {
      id: "valorant-db",
      featured: false,
      title: "Valorant Database Web App",
      categories: ["Full-Stack"],
      period: { vi: "11/2025 – 12/2025", en: "11/2025 – 12/2025" },
      role: { vi: "Full-Stack Developer", en: "Full-Stack Developer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Ứng dụng web tra cứu dữ liệu game Valorant với cơ sở dữ liệu quan hệ có cấu trúc và triển khai production trên đám mây.",
        en: "Valorant game data lookup web application backed by a structured relational database and cloud production deployment."
      },
      highlights: {
        vi: [
          "Thiết kế lược đồ cơ sở dữ liệu quan hệ MySQL cho thông tin nhân vật, vũ khí và chỉ số trong game.",
          "Xây dựng RESTful backend bằng Node.js / Express và triển khai lên nền tảng Railway."
        ],
        en: [
          "Structured a relational MySQL schema for game agents, weapons, and metadata.",
          "Built a Node.js / Express backend and deployed the production app on Railway."
        ]
      },
      techStack: ["Node.js", "Express", "MySQL", "Railway"]
    },
    {
      id: "debian-homelab",
      featured: false,
      title: "Self-Hosted Debian Home Server & Network Lab",
      categories: ["Systems & Hardware"],
      period: { vi: "10/2026 – 11/2026", en: "10/2026 – 11/2026" },
      role: { vi: "System Administrator", en: "System Administrator" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Tận dụng phần cứng laptop cũ cấu hình thấp để dựng máy chủ tại nhà chạy Debian Linux 24/7, quản lý mạng nội bộ và tối ưu tài nguyên bằng container.",
        en: "Repurposed low-spec legacy laptop hardware into a 24/7 Debian Linux home server managing local DNS and containerized services."
      },
      highlights: {
        vi: [
          "Triển khai AdGuard Home làm Local DNS chặn quảng cáo và theo dõi trên toàn bộ thiết bị trong mạng LAN.",
          "Thiết lập mạng riêng ảo ngang hàng (Mesh VPN) với Tailscale để truy cập và quản trị an toàn từ xa.",
          "Đóng gói và vận hành các dịch vụ nhẹ bằng Docker."
        ],
        en: [
          "Deployed AdGuard Home as a LAN-wide Local DNS sinkhole for ad and tracker blocking.",
          "Configured a peer-to-peer Mesh VPN with Tailscale for secure remote access and administration.",
          "Containerized and operated lightweight services using Docker."
        ]
      },
      techStack: ["Debian Linux", "Docker", "AdGuard Home", "Local DNS", "Tailscale"]
    },
    {
      id: "embedded-esp32-arduino",
      featured: false,
      title: "Embedded Systems & DIY Prototyping (ESP32 / Arduino)",
      categories: ["Systems & Hardware"],
      period: { vi: "2025 – 2026", en: "2025 – 2026" },
      role: { vi: "Hardware & Firmware Tinkerer", en: "Hardware & Firmware Tinkerer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Chuỗi dự án thực hành phần cứng và lập trình nhúng gắn với nền tảng Tự động hóa: điều khiển hiển thị đồ họa trên màn hình OLED và thử nghiệm mô hình hiển thị hologram kim tự tháp.",
        en: "Hands-on hardware and embedded firmware prototyping aligned with Automation Engineering: OLED graphics rendering and pyramid hologram display rigs."
      },
      highlights: {
        vi: [
          "Lập trình vi điều khiển ESP32 và Arduino bằng C/C++ điều khiển màn hình OLED qua thư viện Adafruit_GFX / SSD1306.",
          "Thử nghiệm cơ cấu hiển thị hologram kim tự tháp phục vụ trực quan hóa phần cứng."
        ],
        en: [
          "Programmed ESP32 and Arduino microcontrollers in C/C++ driving OLED displays via Adafruit_GFX / SSD1306.",
          "Prototyped pyramid hologram display setups for hardware visualization."
        ]
      },
      techStack: ["ESP32", "Arduino", "C/C++", "OLED (Adafruit_GFX / SSD1306)"]
    }
  ],

  experiences: [
    {
      period: "11/2026",
      title: {
        vi: "Mentor (Zone 9) — NASA Space Apps Challenge 2026",
        en: "Mentor (Zone 9) — NASA Space Apps Challenge 2026"
      },
      badge: { vi: "Mentorship", en: "Mentorship" },
      description: {
        vi: "Hướng dẫn kỹ thuật và định hướng giải pháp cho các đội thi trong khuôn khổ hackathon quốc tế NASA Space Apps Challenge.",
        en: "Provided technical mentorship and solution guidance to competing teams during the international NASA Space Apps Challenge hackathon."
      }
    },
    {
      period: "11/2026",
      title: {
        vi: "Team Leader (Đội BKHAUI) — MoMo Tech Contest 2026",
        en: "Team Leader (Team BKHAUI) — MoMo Tech Contest 2026"
      },
      badge: { vi: "Leadership", en: "Leadership" },
      description: {
        vi: "Dẫn dắt đội thiết kế hệ thống AI chống lừa đảo mã QR ShieldLink · Keri AI theo kiến trúc luồng kép (Dual-Flow).",
        en: "Led the team in architecting ShieldLink · Keri AI, a Dual-Flow AI anti-fraud system for QR phishing detection."
      }
    },
    {
      period: "2026",
      title: {
        vi: "AI Vision Data Trainer & Vietnamese Data Annotator",
        en: "AI Vision Data Trainer & Vietnamese Data Annotator"
      },
      badge: { vi: "Remote · Outlier.ai / Alignerr", en: "Remote · Outlier.ai / Alignerr" },
      description: {
        vi: "Tham gia huấn luyện dữ liệu thị giác máy tính (học cử chỉ tương tác) và chuẩn hóa, đánh giá chất lượng dữ liệu AI tiếng Việt.",
        en: "Contributed to computer vision training datasets (interactive gesture recognition) and standardized Vietnamese AI training data quality."
      }
    }
  ],

  skillsMatrix: [
    {
      id: "frontend-web",
      label: { vi: "Frontend Web", en: "Frontend Web" },
      code: "01",
      items: [
        "SPA / React",
        "ASP.NET Core + Blazor (PWA)",
        "Realtime UI (HTML5 / CSS3 / Vanilla JS)",
        "Server-side Rendering (EJS, JSP, JSTL)"
      ]
    },
    {
      id: "frontend-mobile",
      label: { vi: "Frontend & Mobile", en: "Frontend & Mobile" },
      code: "02",
      items: ["React", "Tailwind CSS", "Framer Motion", "Blazor", "Flutter", "Android (Java, Kotlin, Jetpack Compose)"]
    },
    {
      id: "backend",
      label: { vi: "Backend", en: "Backend" },
      code: "03",
      items: ["ASP.NET Core (.NET 8/9/10, C#)", "PHP / Laravel", "Node.js / Express", "Python (Flask)", "Java Web (JSP/Servlet/Hibernate)"]
    },
    {
      id: "database-cloud",
      label: { vi: "Database & Cloud", en: "Database & Cloud" },
      code: "04",
      items: ["PostgreSQL (Supabase)", "MySQL", "SQL Server", "SQLite", "Redis (Upstash)", "Cloudflare (Workers/D1/KV)", "Render", "Railway", "AWS"]
    },
    {
      id: "ai-linux-embedded",
      label: { vi: "AI Workflow, Linux & Embedded", en: "AI Workflow, Linux & Embedded" },
      code: "05",
      items: [
        "AI Agents / MCP / Local LLMs",
        "LightGBM / On-Device ML",
        "Linux (Arch, Debian, Kali)",
        "Docker",
        "Tailscale",
        "AdGuard Home",
        "ESP32 & Arduino (C++)",
        "MPU6050",
        "QMC5883L (GY-271)",
        "OLED (Adafruit_GFX / SSD1306)"
      ]
    }
  ]
};
