import type { Metadata } from "next";
import {
  SITE_URL,
  getWebPageSchema,
  getBreadcrumbSchema,
  getFAQSchema,
} from "@/lib/seo-schemas";

export const metadata: Metadata = {
  title: "NguyenFlow v1.0.2 — Phần Mềm Tự Động Hóa Fanpage & AI Viết Bài | NGUYÊN AGENCY",
  description:
    "Tải xuống NguyenFlow-Setup.exe (Windows 10/11 64-bit). Phần mềm tự động tải ảnh/video TikTok, AI Gemini & ChatGPT chạy ẩn viết bài độc bản, tự chuyển AI khi hết lượt và lên lịch Giờ Vàng Fanpage Facebook.",
  alternates: {
    canonical: `${SITE_URL}/nguyenflow`,
  },
  openGraph: {
    title: "NguyenFlow — Facebook Publishing & Automation Studio",
    description:
      "Tải ngay NguyenFlow v1.0.2: Quản lý Fanpage Token Vĩnh Viễn, tải ảnh TikTok chống trùng SHA-256, AI Gemini & ChatGPT chạy ẩn và Lịch Giờ Vàng 10–14 bài/ngày.",
    url: `${SITE_URL}/nguyenflow`,
    siteName: "NGUYÊN AGENCY",
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: `${SITE_URL}/images/nguyenflow/01-dang-bai.jpg`,
        width: 1280,
        height: 720,
        alt: "Giao diện phần mềm NguyenFlow",
      },
    ],
  },
};

const FEATURES = [
  {
    badge: "01 • ĐĂNG BÀI & TOKEN VĨNH VIỄN",
    title: "Kết Nối Fanpage OAuth & Token Vĩnh Viễn",
    desc: "Đăng nhập Facebook trực tiếp trên trình duyệt, tự động nạp danh sách Fanpage quản lý và khóa Token Vĩnh Viễn không bao giờ hết hạn. Theo dõi tiến trình xuất bản 7 bước trực quan.",
    img: "/images/nguyenflow/01-dang-bai.jpg",
  },
  {
    badge: "02 • TẢI ẢNH TIKTOK & CHỐNG TRÙNG",
    title: "Tải Ảnh Cuộn Đánh Số 1, 2, 3... & Kiểm Xác SHA-256",
    desc: "Quét toàn bộ kênh TikTok hoặc dán từng link bài đăng để tải ảnh cuộn sạch logo vào thư mục đánh số thứ tự. Tự động kiểm xác từng bức ảnh bằng mã SHA-256, khóa vĩnh viễn ảnh đã đăng và chia gọn ≤ 5 ảnh/bài.",
    img: "/images/nguyenflow/02-tai-anh-tiktok.jpg",
  },
  {
    badge: "03 • QUẢN LÝ THƯ MỤC ẢNH GỐC",
    title: "Theo Dõi Từng Thư Mục Ảnh Ngay Trên Ổ Cứng",
    desc: "Hiển thị trực tiếp từng thư mục ảnh kèm trạng thái ảnh sạch chưa đăng và ảnh đã khóa chống trùng, mở nhanh thư mục Windows chỉ với 1 bấm.",
    img: "/images/nguyenflow/03-thu-muc-anh.jpg",
  },
  {
    badge: "04 • AI CHẠY ẨN & TỰ CHUYỂN KHI HẾT LƯỢT",
    title: "Google Gemini + OpenAI ChatGPT Chạy Ẩn (Auto-Failover)",
    desc: "Đăng nhập tài khoản Gemini hoặc ChatGPT bằng Chrome để chạy ngầm hoàn toàn không cần tốn tiền API Key. Đặc biệt: khi một AI tạm hết lượt hoặc lỗi, hệ thống tự động chuyển sang AI còn lại để viết tiếp không gián đoạn.",
    img: "/images/nguyenflow/04-tai-khoan-ai.jpg",
  },
  {
    badge: "05 • KHO DỰ ÁN TRỰC QUAN",
    title: "Quản Lý Hàng Trăm Bộ Ảnh & Video Trong Một Màn Hình",
    desc: "Lưu trữ và phân loại rõ trạng thái PENDING, CAPTIONED, SCHEDULED, POSTED cho từng gói ảnh/video. Bấm 1 chạm để đưa vào Studio chỉnh sửa hoặc xem trước.",
    img: "/images/nguyenflow/05-kho-du-an.jpg",
  },
  {
    badge: "06 • LỊCH GIỜ VÀNG 10–14 BÀI/NGÀY",
    title: "Lên Lịch Hàng Loạt & Hẹn Giờ Tự Động Lên Meta",
    desc: "Phân tích sẵn 14 khung Giờ Vàng tương tác cao, hỗ trợ lệch giờ tự nhiên (±5–15 phút), chọn thứ trong tuần, chia đều bài, sửa nhanh từng dòng lộ trình và hẹn giờ sẵn trên Fanpage (tắt máy vẫn tự đăng).",
    img: "/images/nguyenflow/06-lich-tuan.jpg",
  },
];

const PLANS = [
  {
    code: "TRIAL3",
    name: "Miễn Phí Trải Nghiệm",
    price: "0đ",
    duration: "Dùng thử 3 ngày",
    highlight: false,
    items: [
      "Tự động kích hoạt khi cài lần đầu",
      "Đầy đủ tính năng tải ảnh, AI & lịch",
      "1 máy PC = 1 mã định danh riêng",
    ],
  },
  {
    code: "M1",
    name: "Gói 1 Tháng",
    price: "99.000đ",
    duration: "30 ngày • 1 máy PC",
    highlight: false,
    items: [
      "Mở khóa toàn bộ tính năng Studio",
      "AI Gemini & ChatGPT chạy ẩn + Auto-Failover",
      "Cập nhật bản mới tự động miễn phí",
    ],
  },
  {
    code: "M3",
    name: "Gói 3 Tháng",
    price: "299.000đ",
    duration: "90 ngày • 1 máy PC",
    highlight: true,
    badge: "Phổ biến",
    items: [
      "Tất cả quyền lợi Gói 1 Tháng",
      "Ổn định lâu dài cho hệ thống Fanpage",
      "Hỗ trợ cài đặt & cấu hình 1-1 qua Zalo",
    ],
  },
  {
    code: "LIFE",
    name: "Gói Vĩnh Viễn",
    price: "999.000đ",
    duration: "Trọn đời • 1 máy PC",
    highlight: false,
    vip: true,
    badge: "Tiết kiệm nhất",
    items: [
      "Sử dụng trọn đời không cần gia hạn",
      "Nhận toàn bộ bản Auto-Update tính năng mới",
      "Ưu tiên hỗ trợ kỹ thuật trực tiếp 24/7",
    ],
  },
];

const FAQS = [
  {
    question: "Khi nâng cấp lên phiên bản mới có bị mất dữ liệu Fanpage và kho ảnh không?",
    answer:
      "Không. Toàn bộ dữ liệu người dùng (cấu hình Fanpage, kho ảnh, cơ sở dữ liệu bài đã đăng, phiên Chrome AI) được lưu tách riêng tại %LocalAppData%\\NguyenFlow, nên khi bạn cập nhật qua Auto-Update hoặc cài đè NguyenFlow-Setup.exe sẽ giữ nguyên 100% dữ liệu.",
  },
  {
    question: "Tôi không có API Key trả phí thì có dùng được AI viết bài không?",
    answer:
      "Có. Bạn chỉ cần đăng nhập tài khoản Google Gemini hoặc OpenAI ChatGPT bằng Google Chrome ngay trong tab Tài Khoản AI, phần mềm sẽ chạy ngầm ẩn hoàn toàn để đọc ảnh và viết bài độc bản miễn phí.",
  },
  {
    question: "Khi một tài khoản AI hết lượt miễn phí trong ngày thì sao?",
    answer:
      "Nếu bạn kết nối cả 2 tài khoản (ví dụ ChatGPT + Gemini), khi tài khoản đang dùng chạm giới hạn hoặc lỗi, NguyenFlow tự động chuyển sang tài khoản AI còn lại để tiếp tục viết bài và lên lịch không bị gián đoạn.",
  },
  {
    question: "Làm sao để mua Key kích hoạt cho máy tính của tôi?",
    answer:
      "Sau khi cài NguyenFlow, bạn bấm vào nút Bản quyền ở góc trên bên phải để xem Mã Máy PC (dạng NF-XXXX-XXXX-XXXX) hoặc mở Cổng Thanh Toán VietQR ngay trong app, chuyển khoản theo gói bạn chọn rồi gửi Mã Máy qua Zalo 0344979307 để nhận Key kích hoạt.",
  },
];

export default function NguyenFlowLandingPage() {
  const webPageSchema = getWebPageSchema({
    name: "NguyenFlow v1.0.2 — Phần Mềm Tự Động Hóa Fanpage & AI",
    description:
      "Tải xuống bộ cài NguyenFlow-Setup.exe cho Windows 10/11 64-bit. Quản lý Fanpage, tải ảnh TikTok chống trùng SHA-256, AI Gemini & ChatGPT chạy ẩn, lên lịch Giờ Vàng.",
    url: `${SITE_URL}/nguyenflow`,
  });
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "NguyenFlow Studio", path: "/nguyenflow" },
  ]);
  const faqSchema = getFAQSchema(FAQS);

  return (
    <div className="min-h-screen bg-[#070B14] text-[#F1F5F9] pt-28 pb-24 px-4 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-6xl mx-auto space-y-20">
        {/* ==================== HERO SECTION ==================== */}
        <section className="relative rounded-3xl border border-[#D4A853]/30 bg-gradient-to-br from-[#0F172A] via-[#0B111E] to-[#111827] p-6 sm:p-12 overflow-hidden shadow-2xl">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4A853]/40 bg-[#D4A853]/10 text-[#F3D280] text-xs font-bold tracking-wider uppercase">
              <span>👑 NGUYENFLOW v1.0.2</span>
              <span>•</span>
              <span>WINDOWS 10 / 11 (64-BIT)</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] text-white">
              Phần Mềm Tự Động Hóa{" "}
              <span className="text-[#F3D280]">Fanpage Facebook</span> &amp;{" "}
              <span className="text-[#60A5FA]">AI Viết Bài Độc Bản</span>
            </h1>

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Giải pháp trọn gói dành cho cá nhân xây kênh và Agency: Kết nối Fanpage bằng{" "}
              <strong className="text-white">Token Vĩnh Viễn</strong>, tự động quét tải ảnh cuộn &amp;
              video TikTok, kiểm xác chống trùng ảnh bằng <strong className="text-white">SHA-256</strong>,
              dùng <strong className="text-white">Gemini &amp; ChatGPT chạy ẩn</strong> tự đọc ảnh viết
              nội dung (tự chuyển AI khi hết lượt) và hẹn lịch{" "}
              <strong className="text-[#F3D280]">10–14 bài/ngày</strong> lên Meta Business Suite.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="/updates/NguyenFlow-Setup.exe"
                download="NguyenFlow-Setup.exe"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4A853] to-[#B4822C] text-[#0B111E] font-extrabold text-sm sm:text-base shadow-lg hover:brightness-110 transition"
              >
                <span>⬇️ TẢI XUỐNG NGUYENFLOW-SETUP.EXE</span>
                <span className="text-xs font-bold opacity-80">(v1.0.2 • ~29.9 MB)</span>
              </a>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-[#3B82F6]/50 bg-[#2563EB]/15 text-[#93C5FD] font-bold text-sm hover:bg-[#2563EB]/25 transition"
              >
                <span>💎 Xem Bảng Giá &amp; Mua Key</span>
              </a>

              <a
                href="https://zalo.me/0344979307"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 bg-white/5 text-white font-semibold text-sm hover:bg-white/10 transition"
              >
                <span>💬 Zalo Hỗ Trợ: 0344979307</span>
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {[
                { k: "Dùng thử", v: "Miễn phí 3 ngày" },
                { k: "AI Chạy Ẩn", v: "Gemini + ChatGPT" },
                { k: "Chống trùng", v: "Khóa ảnh SHA-256" },
                { k: "Cập nhật", v: "Auto-Update Online" },
              ].map((st) => (
                <div
                  key={st.k}
                  className="rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5"
                >
                  <div className="text-[11px] text-[#94A3B8] uppercase tracking-wider">
                    {st.k}
                  </div>
                  <div className="text-sm font-bold text-[#F3D280] mt-0.5">{st.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#D4A853]/30 overflow-hidden shadow-2xl bg-[#05080F]">
            <img
              src="/images/nguyenflow/01-dang-bai.jpg"
              alt="Giao diện chính phần mềm NguyenFlow"
              className="w-full h-auto block"
            />
          </div>
        </section>

        {/* ==================== 6 TÍNH NĂNG THỰC TẾ ==================== */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4A853]">
              TÍNH NĂNG NỔI BẬT TRÊN PHIÊN BẢN v1.0.2
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Toàn Bộ Quy Trình Tự Động Hóa Trong 1 Ứng Dụng
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Ảnh chụp thực tế từ phần mềm NguyenFlow đang vận hành trực tiếp trên Windows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.badge}
                className="rounded-2xl border border-white/10 bg-[#0F172A]/75 overflow-hidden flex flex-col justify-between hover:border-[#D4A853]/45 transition"
              >
                <div className="p-6 space-y-2.5">
                  <span className="text-[11px] font-bold tracking-wider text-[#60A5FA]">
                    {f.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-white">{f.title}</h3>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{f.desc}</p>
                </div>
                <div className="border-t border-white/10 bg-black/40">
                  <img
                    src={f.img}
                    alt={f.title}
                    className="w-full h-auto block object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== HƯỚNG DẪN CÀI ĐẶT 3 BƯỚC ==================== */}
        <section className="rounded-3xl border border-white/10 bg-[#0F172A]/60 p-6 sm:p-10 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-[#60A5FA]">
              CÀI ĐẶT NHANH TRONG 1 PHÚT
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Hướng Dẫn Tải Xuống &amp; Kích Hoạt Bản Quyền
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 space-y-2">
              <div className="text-sm font-extrabold text-[#F3D280]">
                Bước 1: Tải &amp; Cài Đặt
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Tải file <strong>NguyenFlow-Setup.exe</strong> ở nút phía trên và chạy cài đặt
                trên Windows 10/11 64-bit. Hệ thống tự tạo lối tắt trên Desktop &amp; Start Menu.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 space-y-2">
              <div className="text-sm font-extrabold text-[#F3D280]">
                Bước 2: Trải Nghiệm 3 Ngày
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Mở ứng dụng để tự nhận <strong>3 ngày dùng thử miễn phí</strong>. Kết nối Fanpage
                Facebook và đăng nhập Gemini / ChatGPT qua Chrome để sử dụng ngay.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-5 space-y-2">
              <div className="text-sm font-extrabold text-[#F3D280]">
                Bước 3: Nhận Key Vĩnh Viễn / Theo Gói
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Bấm nút Bản quyền trong app để quét <strong>VietQR</strong> theo gói chọn, sau đó
                gửi Mã Máy PC (<code>NF-XXXX-...</code>) qua Zalo{" "}
                <strong>0344979307</strong> để nhận Key kích hoạt cho máy của bạn.
              </p>
            </div>
          </div>
        </section>

        {/* ==================== BẢNG GIÁ & THANH TOÁN ==================== */}
        <section id="pricing" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4A853]">
              BẢN QUYỀN 1 MÁY = 1 KEY ĐỘC LẬP
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Bảng Giá Gói Dịch Vụ NguyenFlow
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Mỗi máy tính sử dụng 1 Key riêng gắn với mã phần cứng, bảo mật và ổn định lâu dài.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLANS.map((p) => (
              <div
                key={p.code}
                className={`rounded-2xl p-6 flex flex-col justify-between border ${
                  p.vip
                    ? "border-[#D4A853] bg-gradient-to-b from-[#D4A853]/15 to-[#0F172A]"
                    : p.highlight
                    ? "border-[#3B82F6] bg-gradient-to-b from-[#2563EB]/15 to-[#0F172A]"
                    : "border-white/10 bg-[#0F172A]/80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">{p.name}</span>
                    {p.badge && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#D4A853]/20 text-[#F3D280] border border-[#D4A853]/40">
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-3xl font-black text-[#F3D280] mt-3">{p.price}</div>
                  <div className="text-xs text-[#94A3B8] mt-1">{p.duration}</div>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#CBD5E1]">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2">
                        <span className="text-[#34D399] font-bold">✓</span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={p.code === "TRIAL3" ? "/updates/NguyenFlow-Setup.exe" : "https://zalo.me/0344979307"}
                  target={p.code === "TRIAL3" ? undefined : "_blank"}
                  rel={p.code === "TRIAL3" ? undefined : "noopener noreferrer"}
                  className={`mt-6 block text-center py-2.5 px-4 rounded-xl text-xs font-extrabold transition ${
                    p.vip || p.highlight
                      ? "bg-[#D4A853] text-[#0B111E] hover:brightness-110"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  {p.code === "TRIAL3" ? "⬇️ Tải Dùng Thử Ngay" : "💬 Mua Key Qua Zalo"}
                </a>
              </div>
            ))}
          </div>

          {/* Thông tin thanh toán & liên hệ */}
          <div className="grid md:grid-cols-2 gap-6 rounded-2xl border border-[#D4A853]/35 bg-[#0F172A]/90 p-6 sm:p-8">
            <div className="space-y-2">
              <div className="text-sm font-extrabold text-[#F3D280]">
                💳 THÔNG TIN CHUYỂN KHOẢN CHÍNH THỨC
              </div>
              <p className="text-sm text-[#E2E8F0]">
                • Ngân hàng: <strong>MB Bank (Ngân hàng Quân Đội)</strong>
              </p>
              <p className="text-sm text-[#E2E8F0]">
                • Số tài khoản:{" "}
                <strong className="text-[#F3D280] font-mono text-base">6807 0466 88</strong>
              </p>
              <p className="text-sm text-[#E2E8F0]">
                • Chủ tài khoản: <strong>NGUYỄN CÔNG NGUYÊN</strong>
              </p>
              <p className="text-xs text-[#94A3B8] pt-1">
                (Hỗ trợ quét mã VietQR tự động điền sẵn số tiền &amp; Mã Máy ngay trong ứng dụng).
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-extrabold text-[#60A5FA]">
                📞 LIÊN HỆ NHẬN KEY &amp; HỖ TRỢ 24/7
              </div>
              <p className="text-sm text-[#E2E8F0]">
                • Zalo Inbox: <strong className="text-[#F3D280] text-base">0344979307</strong>
              </p>
              <p className="text-sm text-[#E2E8F0]">
                • Nhà phát triển: <strong>Nguyễn Công Nguyên — NGUYEN AGENCY</strong>
              </p>
              <p className="text-sm text-[#E2E8F0]">
                • Website: <strong>https://nguyenagency.online</strong>
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="https://zalo.me/0344979307"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-bold hover:brightness-110"
                >
                  💬 Nhắn Zalo Lấy Key Ngay
                </a>
                <a
                  href="/updates/NguyenFlow-Setup.exe"
                  download="NguyenFlow-Setup.exe"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4A853]/50 text-[#F3D280] text-xs font-bold hover:bg-[#D4A853]/15"
                >
                  ⬇️ Tải NguyenFlow-Setup.exe
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Câu Hỏi Thường Gặp (FAQ)
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {FAQS.map((q) => (
              <div
                key={q.question}
                className="rounded-2xl border border-white/10 bg-[#0F172A]/70 p-5 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#F3D280]">{q.question}</h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{q.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== FOOTER CTA ==================== */}
        <section className="text-center rounded-3xl border border-[#D4A853]/30 bg-gradient-to-r from-[#0F172A] via-[#131C33] to-[#0F172A] p-8 sm:p-12 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Sẵn Sàng Tự Động Hóa Fanpage Với NguyenFlow?
          </h2>
          <p className="text-sm text-[#CBD5E1] max-w-xl mx-auto">
            Tải xuống bộ cài chính thức NguyenFlow v1.0.2 cho Windows 10/11 64-bit và trải nghiệm
            miễn phí 3 ngày ngay hôm nay.
          </p>
          <div className="pt-2">
            <a
              href="/updates/NguyenFlow-Setup.exe"
              download="NguyenFlow-Setup.exe"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#D4A853] to-[#B4822C] text-[#0B111E] font-extrabold text-sm sm:text-base shadow-lg hover:brightness-110 transition"
            >
              ⬇️ TẢI NGAY NGUYENFLOW-SETUP.EXE (v1.0.2)
            </a>
          </div>
          <p className="text-xs text-[#64748B] pt-2">
            © 2026 Nguyen Agency. All Rights Reserved. • Designed &amp; Developed by Nguyễn Công Nguyên.
          </p>
        </section>
      </div>
    </div>
  );
}
