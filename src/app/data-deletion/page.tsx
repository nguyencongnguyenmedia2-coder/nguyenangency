import type { Metadata } from "next";
import Link from "next/link";
import {
  SITE_URL,
  BRAND_INFO,
  getWebPageSchema,
  getBreadcrumbSchema,
  getFAQSchema,
} from "@/lib/seo-schemas";

export const metadata: Metadata = {
  title: "Hướng Dẫn Xóa Dữ Liệu Người Dùng – NGUYÊN AGENCY",
  description:
    "Quy trình và hướng dẫn chính thức để yêu cầu xóa dữ liệu cá nhân, lịch sử liên hệ và quyền truy cập ứng dụng tại Nguyen Agency (Nguyễn Công Nguyên Media).",
  alternates: {
    canonical: `${SITE_URL}/data-deletion`,
  },
  openGraph: {
    title: "Hướng Dẫn Xóa Dữ Liệu Người Dùng – NGUYÊN AGENCY",
    description:
      "Quy trình và hướng dẫn chính thức để yêu cầu xóa dữ liệu cá nhân và quyền truy cập ứng dụng tại Nguyen Agency.",
    url: `${SITE_URL}/data-deletion`,
    siteName: "NGUYÊN AGENCY",
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hướng Dẫn Xóa Dữ Liệu Người Dùng – NGUYÊN AGENCY",
    description:
      "Quy trình và hướng dẫn chính thức để yêu cầu xóa dữ liệu cá nhân và quyền truy cập ứng dụng tại Nguyen Agency.",
  },
};

const DATA_DELETION_FAQS = [
  {
    question: "Tôi có thể yêu cầu xóa những dữ liệu nào tại Nguyen Agency?",
    answer:
      "Bạn có thể yêu cầu xóa thông tin liên hệ (họ tên, email, số điện thoại), nội dung yêu cầu tư vấn/báo giá, tài khoản cổng khách hàng và dữ liệu liên kết từ ứng dụng bên thứ ba (như Facebook hoặc Google) nếu đã từng kết nối.",
  },
  {
    question: "Thời gian xử lý yêu cầu xóa dữ liệu mất bao lâu?",
    answer:
      "Nguyen Agency tiếp nhận và xác minh yêu cầu trong vòng 24–48 giờ làm việc, và hoàn tất xóa dữ liệu khỏi hệ thống chính trong tối đa 7 ngày làm việc (tối đa 15 ngày đối với bản sao lưu kỹ thuật).",
  },
  {
    question: "Cách xóa quyền truy cập ứng dụng Facebook đã kết nối với Nguyen Agency?",
    answer:
      "Bạn vào Facebook → Cài đặt & quyền riêng tư → Cài đặt → Ứng dụng và trang web (Apps and Websites), tìm ứng dụng liên quan đến Nguyen Agency và chọn Gỡ (Remove), sau đó gửi email về contact@nguyenagency.vn nếu muốn xóa thêm dữ liệu lưu trữ trên hệ thống.",
  },
];

export default function DataDeletionPage() {
  const webPageSchema = getWebPageSchema({
    name: "Hướng Dẫn Xóa Dữ Liệu Người Dùng – NGUYÊN AGENCY",
    description:
      "Quy trình và hướng dẫn chính thức để yêu cầu xóa dữ liệu cá nhân, lịch sử liên hệ và quyền truy cập ứng dụng tại Nguyen Agency.",
    url: `${SITE_URL}/data-deletion`,
  });
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: "Chính sách bảo mật", path: "/privacy" },
    { name: "Xóa dữ liệu người dùng", path: "/data-deletion" },
  ]);
  const faqSchema = getFAQSchema(DATA_DELETION_FAQS);

  return (
    <div className="pt-32 pb-24 px-6 bg-[#0A0A0A] text-white min-h-screen">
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

      <div className="max-w-4xl mx-auto space-y-12">
        <header className="space-y-4 border-b border-[#292929] pb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#00E5FF]">
            QUYỀN RIÊNG TƯ &amp; DỮ LIỆU CÁ NHÂN (USER DATA DELETION)
          </span>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.1]">
            Hướng Dẫn Xóa Dữ Liệu Người Dùng
          </h1>
          <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Trang này cung cấp quy trình chính thức giúp khách hàng và người dùng yêu cầu xóa dữ liệu cá nhân khỏi hệ thống của{" "}
            <strong className="text-white">{BRAND_INFO.name}</strong> ({SITE_URL}), phù hợp với chính sách bảo vệ dữ liệu cá nhân và tiêu chuẩn của các nền tảng đối tác (Meta / Facebook, Google).
          </p>
        </header>

        <section className="space-y-8 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              1. Phạm vi dữ liệu có thể yêu cầu xóa
            </h2>
            <p>
              Bạn có quyền yêu cầu xóa toàn bộ hoặc một phần dữ liệu cá nhân mà bạn đã cung cấp khi sử dụng website hoặc dịch vụ của Nguyen Agency, bao gồm:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-[#A1A1AA]">
              <li>Thông tin liên hệ: họ tên, số điện thoại, địa chỉ email, tên doanh nghiệp.</li>
              <li>Nội dung yêu cầu tư vấn, đặt lịch họp hoặc thông tin báo giá đã gửi qua biểu mẫu.</li>
              <li>Thông tin tài khoản truy cập cổng khách hàng (Client Portal) nếu có.</li>
              <li>Dữ liệu định danh hoặc mã truy cập từ dịch vụ bên thứ ba (như Facebook Login / Meta App hoặc Google) nếu bạn đã từng kết nối.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white">
              2. Các bước gửi yêu cầu xóa dữ liệu
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#121212] border border-[#292929] space-y-2">
                <span className="text-xs font-mono text-[#00E5FF] font-bold">
                  BƯỚC 1 • GỬI YÊU CẦU
                </span>
                <p className="text-sm text-[#D4D4D8]">
                  Gửi email tới{" "}
                  <a
                    href={`mailto:${BRAND_INFO.email}?subject=Yeu%20cau%20xoa%20du%20lieu%20ca%20nhan`}
                    className="text-[#00E5FF] underline font-mono break-all"
                  >
                    {BRAND_INFO.email}
                  </a>{" "}
                  với tiêu đề <strong className="text-white">&quot;Yêu cầu xóa dữ liệu cá nhân&quot;</strong>, nêu rõ họ tên và email/SĐT đã đăng ký.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-[#292929] space-y-2">
                <span className="text-xs font-mono text-[#FF2D95] font-bold">
                  BƯỚC 2 • XÁC MINH DANH TÍNH
                </span>
                <p className="text-sm text-[#D4D4D8]">
                  Bộ phận kỹ thuật sẽ phản hồi trong <strong className="text-white">24–48 giờ làm việc</strong> để xác minh bạn là chủ sở hữu hợp pháp của dữ liệu cần xóa.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#121212] border border-[#292929] space-y-2">
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  BƯỚC 3 • XÓA &amp; XÁC NHẬN
                </span>
                <p className="text-sm text-[#D4D4D8]">
                  Dữ liệu được xóa khỏi cơ sở dữ liệu trong tối đa <strong className="text-white">7 ngày làm việc</strong> và gửi email thông báo hoàn tất cho bạn.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#121212] border border-[#292929] space-y-2">
              <h3 className="text-base font-bold text-white">
                Kênh tiếp nhận nhanh khác
              </h3>
              <ul className="list-disc pl-6 space-y-1.5 text-sm text-[#A1A1AA]">
                <li>
                  Gửi yêu cầu trực tuyến qua{" "}
                  <Link href="/contact" className="text-[#00E5FF] underline">
                    Trang Liên Hệ
                  </Link>{" "}
                  (chọn mục hỗ trợ dữ liệu cá nhân).
                </li>
                <li>
                  Hotline / Zalo hỗ trợ trực tiếp:{" "}
                  <a href="tel:+84344979307" className="text-white font-mono underline">
                    0344 979 307
                  </a>
                  .
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              3. Hướng dẫn gỡ quyền ứng dụng qua Facebook / Meta
            </h2>
            <p>
              Nếu bạn đã từng tương tác hoặc cấp quyền cho ứng dụng/tích hợp của Nguyen Agency thông qua tài khoản Facebook, bạn có thể chủ động thu hồi quyền truy cập ngay lập tức bằng các bước sau:
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-[#A1A1AA]">
              <li>Đăng nhập vào tài khoản Facebook của bạn.</li>
              <li>
                Đi tới <strong className="text-white">Cài đặt &amp; quyền riêng tư</strong> →{" "}
                <strong className="text-white">Cài đặt</strong> →{" "}
                <strong className="text-white">Ứng dụng và trang web (Apps and Websites)</strong>.
              </li>
              <li>Tìm tên ứng dụng liên kết với Nguyen Agency và nhấn nút <strong className="text-white">Gỡ (Remove)</strong>.</li>
              <li>
                Nếu cần xóa thêm dữ liệu đã đồng bộ trước đó trên máy chủ của chúng tôi, vui lòng gửi yêu cầu tới{" "}
                <span className="font-mono text-white">{BRAND_INFO.email}</span> để được xử lý triệt để.
              </li>
            </ol>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white">
              4. Trường hợp ngoại lệ theo quy định pháp luật
            </h2>
            <p className="text-[#A1A1AA]">
              Sau khi xóa dữ liệu theo yêu cầu, một số thông tin liên quan đến hóa đơn tài chính, chứng từ thanh toán hoặc hợp đồng dịch vụ đã ký kết có thể được giữ lại trong thời hạn bắt buộc theo quy định của pháp luật Việt Nam về kế toán, thuế và lưu trữ chứng từ, và sẽ không được sử dụng cho mục đích tiếp thị.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#292929]">
            <h2 className="text-xl font-bold text-white">
              5. Câu hỏi thường gặp (FAQ)
            </h2>
            <div className="space-y-4">
              {DATA_DELETION_FAQS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#121212] border border-[#292929] space-y-2"
                >
                  <h3 className="text-base font-bold text-white">
                    {item.question}
                  </h3>
                  <p className="text-sm text-[#A1A1AA]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#292929] flex flex-wrap gap-4 text-xs font-mono">
            <Link href="/privacy" className="text-[#00E5FF] underline">
              Chính sách bảo mật
            </Link>
            <Link href="/terms" className="text-[#00E5FF] underline">
              Điều khoản sử dụng
            </Link>
            <Link href="/contact" className="text-[#FF2D95] underline">
              Liên hệ bộ phận hỗ trợ
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
