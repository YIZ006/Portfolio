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
      vi: "Sẵn sàng cho cơ hội Thực tập / Kiến tập (SWE, Full-Stack, Mobile, AI Application)",
      en: "Open to Internship / Trainee roles (Software Engineering, Full-Stack, Mobile, AI Application)"
    },
    heroTitle: {
      prefix: { vi: "Xây dựng hệ thống ", en: "Engineering " },
      highlight: { vi: "thực chiến", en: "resilient" },
      suffixBeforeUnderline: { vi: "từ web đến ", en: "systems from web to " },
      underline: { vi: "phần cứng", en: "hardware" }
    },
    summary: {
      vi: "Sinh viên năm 3 ngành Tự động hóa tại Đại học Bách khoa Hà Nội (HUST). Tập trung xây dựng sản phẩm Full-Stack hiệu năng cao, ứng dụng di động, hệ thống AI chống gian lận và hạ tầng tự vận hành (self-hosted) trên Linux.",
      en: "Junior Automation Engineering student at Hanoi University of Science and Technology (HUST). Focused on shipping performant full-stack web apps, cross-platform mobile apps, anti-fraud AI pipelines, and self-hosted Linux systems."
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
    { projectId: "dual-flow-qr-antifraud", tag: "AI & SECURITY", title: "Dual-Flow QR Anti-Fraud", desc: { vi: "MoMo Tech Contest 2026 — Team Leader BKHAUI", en: "MoMo Tech Contest 2026 — BKHAUI Team Leader" } },
    { projectId: "vietlance", tag: "FULL-STACK", title: "Vietlance Platform", desc: { vi: "Laravel + MySQL + Gemini API + CV Scoring", en: "Laravel + MySQL + Gemini API + CV Scoring" } },
    { projectId: "iconnative", tag: "MOBILE", title: "IConNative", desc: { vi: "Flutter & Dart đa nền tảng + Wireless ADB", en: "Cross-platform Flutter & Dart + Wireless ADB" } },
    { projectId: "valorant-db", tag: "WEB APP", title: "Valorant Database", desc: { vi: "Node.js + Express + MySQL trên Railway", en: "Node.js + Express + MySQL deployed on Railway" } },
    { projectId: "debian-homelab", tag: "SYSTEMS", title: "Debian Home Server", desc: { vi: "Docker + AdGuard Home Local DNS + Tailscale Mesh", en: "Docker + AdGuard Home Local DNS + Tailscale Mesh" } },
    { projectId: "embedded-esp32-arduino", tag: "EMBEDDED", title: "ESP32 / Arduino Lab", desc: { vi: "C/C++ Firmware + SSD1306 OLED + Hologram Rig", en: "C/C++ Firmware + SSD1306 OLED + Hologram Rig" } }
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
          vi: "Kiến trúc luồng kép (Dual-Flow): kiểm tra nhanh đặc trưng URL/QR ngay tại biên kết hợp phân tích sâu với AI / Gemini API & Agent tooling.",
          en: "Dual-flow intelligence: fast edge payload/URL heuristics paired with deep AI model / Gemini API analysis and agent workflows."
        },
        activeNodes: [0, 1, 4, 5]
      },
      {
        id: "systems",
        label: { vi: "Systems & Hardware", en: "Systems & Hardware" },
        summary: {
          vi: "Tự vận hành & nhúng: Debian Linux home server chạy Docker + AdGuard Home DNS, kết nối an toàn qua Tailscale Mesh đến thiết bị di động & vi điều khiển ESP32.",
          en: "Self-hosted & embedded stack: Debian Linux home server running Docker + AdGuard Home DNS, linked securely via Tailscale Mesh to mobile and ESP32 nodes."
        },
        activeNodes: [2, 3, 4, 5]
      }
    ],
    nodes: [
      { code: "01", title: "Client & PWA", sub: "React · Blazor · Flutter · Offline Cache" },
      { code: "02", title: "Edge & Security", sub: "Cloudflare · reCAPTCHA · Dual-Flow Filter" },
      { code: "03", title: "Backend Core", sub: "ASP.NET Core · Laravel · Express" },
      { code: "04", title: "Data & Cache", sub: "PostgreSQL · MySQL · Upstash Redis" },
      { code: "05", title: "AI & Tooling", sub: "Gemini API · MCP · Local LLMs" },
      { code: "06", title: "Infra & Embedded", sub: "Debian · Docker · Tailscale · ESP32" }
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
      id: "dual-flow-qr-antifraud",
      featured: true,
      title: "Dual-Flow QR Phishing & Anti-Fraud AI System",
      subtitle: { vi: "MoMo Tech Contest 2026", en: "MoMo Tech Contest 2026" },
      categories: ["AI & Data"],
      period: { vi: "11/2026 – 12/2026", en: "11/2026 – 12/2026" },
      role: { vi: "Team Leader — Đội BKHAUI", en: "Team Leader — Team BKHAUI" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Giải pháp phát hiện mã QR lừa đảo (QR Phishing) và chống gian lận thanh toán ứng dụng AI theo kiến trúc luồng kép (Dual-Flow) xây dựng cho MoMo Tech Contest 2026.",
        en: "AI-powered QR phishing detection and payment anti-fraud solution built on a Dual-Flow architecture for MoMo Tech Contest 2026."
      },
      highlights: {
        vi: [
          "Thiết kế cơ chế phân tích luồng kép kết hợp kiểm tra nhanh đặc trưng payload/URL với phân tích chuyên sâu bằng mô hình AI để giảm độ trễ cảnh báo.",
          "Điều phối kiến trúc kỹ thuật và phân chia công việc trong đội thi BKHAUI."
        ],
        en: [
          "Designed a Dual-Flow analysis pipeline combining rapid payload/URL heuristic checks with deep AI model inspection to minimize alert latency.",
          "Coordinated technical architecture and task execution across Team BKHAUI."
        ]
      },
      techStack: ["AI / Anti-Fraud Architecture", "QR Payload Analysis", "System Design"]
    },
    {
      id: "vietlance",
      featured: true,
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
      id: "iconnative",
      featured: false,
      title: "IConNative",
      categories: ["Mobile"],
      period: { vi: "09/2026", en: "09/2026" },
      role: { vi: "Mobile Developer", en: "Mobile Developer" },
      liveUrl: null,
      repoUrl: "https://github.com/YIZ006", // TODO: update exact repo URL
      shortDesc: {
        vi: "Ứng dụng di động đa nền tảng phát triển bằng Flutter, tập trung vào trải nghiệm giao diện mượt và quy trình kiểm thử trực tiếp trên thiết bị thật (Wireless ADB).",
        en: "Cross-platform mobile application built with Flutter, focused on smooth UI responsiveness and real-device Wireless ADB testing workflows."
      },
      highlights: {
        vi: [
          "Phát triển giao diện và luồng tương tác mượt mà bằng Flutter / Dart.",
          "Thiết lập quy trình build và kiểm thử trực tiếp trên thiết bị Android thật thông qua Wireless ADB."
        ],
        en: [
          "Built smooth cross-platform UI and interaction flows using Flutter and Dart.",
          "Streamlined real-device debugging and verification over Wireless ADB."
        ]
      },
      techStack: ["Flutter", "Dart", "Android"]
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
        vi: "Dẫn dắt đội thiết kế hệ thống AI chống lừa đảo mã QR theo kiến trúc luồng kép (Dual-Flow).",
        en: "Led the team in architecting a Dual-Flow AI anti-fraud system for QR phishing detection."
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
      id: "frontend-mobile",
      label: { vi: "Frontend & Mobile", en: "Frontend & Mobile" },
      code: "01",
      items: ["React", "Tailwind CSS", "Framer Motion", "Blazor", "Flutter", "Android (Java, Jetpack Compose)"]
    },
    {
      id: "backend",
      label: { vi: "Backend", en: "Backend" },
      code: "02",
      items: ["ASP.NET Core (.NET 8/9/10, C#)", "PHP / Laravel", "Node.js / Express", "Java Web (JSP/Servlet/Hibernate)"]
    },
    {
      id: "database-cloud",
      label: { vi: "Database & Cloud", en: "Database & Cloud" },
      code: "03",
      items: ["PostgreSQL (Supabase)", "MySQL", "SQL Server", "SQLite", "Redis (Upstash)", "Cloudflare (Workers/KV)", "Render", "Railway", "AWS"]
    },
    {
      id: "ai-linux-embedded",
      label: { vi: "AI Workflow, Linux & Embedded", en: "AI Workflow, Linux & Embedded" },
      code: "04",
      items: ["AI Agents / MCP / Local LLMs", "Linux (Arch, Debian, Kali)", "Docker", "Tailscale", "AdGuard Home", "ESP32", "Arduino"]
    }
  ]
};
