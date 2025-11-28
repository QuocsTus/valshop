import React from "react";

const footerData = {
  logo: {
    src: "/Logo.png",
    alt: "VAL Gourmet",
    title: "VAL Gourmet",
    description: "VAL Gourmet không chỉ đơn thuần là ẩm thực Âu, mà còn là trải nghiệm tuyệt vời cho bữa tiệc của mọi nhà!",
  },
  about: {
    title: "Về VAL Gourmet",
    items: [
      "Ẩm thực Âu đẳng cấp, giá Việt Nam",
      "Tiệc cưới, sinh nhật, họp mặt gia đình",
      "Phục vụ tận nơi & tổ chức sự kiện",
      "Cam kết an toàn - chất lượng - tận tâm",
    ],
  },
  links: {
    title: "Liên kết",
    items: [
      { label: "Trang chủ", href: "/" },
      { label: "Danh mục", href: "/category", hasDropdown: true },
      { label: "Hot Deal", href: "/hot-deal" },
      { label: "Thư viện", href: "/library" },
      { label: "Blog", href: "/blog" },
      { label: "Liên hệ", href: "/contact" },
    ],
  },
  contact: {
    title: "Liên hệ",
    items: [
      "Hà Nội, Việt Nam",
      "0123 456 789",
      "support@valgourmet.vn",
    ],
  },
  copyright: "© 2025 VAL Gourmet | All Rights Reserved",
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0D2C28] text-[#dfd6ad] py-16 px-6 relative overflow-hidden">
      <div className="max-w-7xl pb-8 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-sm border-b border-[#dfd6ad]/30">

        {/* Logo + Description */}
        <div className="flex flex-col items-start space-y-3">
            <div className="flex items-center gap-3">

          <img
            src={footerData.logo.src}
            alt={footerData.logo.alt}
            className="w-12 h-12 rounded-full bg-[#dfd6ad] p-2"
            />
          <h3 className="font-serif text-base text-white">{footerData.logo.title}</h3>
            </div>
          <p className="max-w-xs leading-relaxed">{footerData.logo.description}</p>
        </div>

        {/* About */}
        <div>
          <h4 className="font-serif text-base text-white mb-3">{footerData.about.title}</h4>
          <ul className="list-disc list-inside space-y-1 max-w-xs">
            {footerData.about.items.map((item, idx) => (
              <li className="pl-2" key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-serif text-base text-white mb-3">{footerData.links.title}</h4>
          <ul className="space-y-1 max-w-xs">
            {footerData.links.items.map(({ label, href, hasDropdown }, idx) => (
              <li key={idx} className="cursor-pointer hover:underline flex items-center justify-between">
                <a href={href}>{label}

                {hasDropdown && <span className="text-sm select-none">▼</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-serif text-base text-white mb-3">{footerData.contact.title}</h4>
          <ul className="space-y-1 max-w-xs">
            {footerData.contact.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12  pt-6 text-center text-xs text-[#dfd6ad]/70 select-none">
        {footerData.copyright}
      </div>
    </footer>
  );
};

export default Footer;
