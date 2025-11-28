import React from "react";
import { FaUtensils, FaPaintBrush, FaServicestack, FaShieldAlt } from "react-icons/fa";

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  align: "left" | "right"; // cột trái hay phải
}

const ServiceItem: React.FC<ServiceItemProps> = ({ icon, title, description, align }) => {
  const isRight = align === "right";

  return (
    <div className="flex flex-col max-w-xs">
      {/* Icon + Title */}
      <div className={`flex items-center gap-2 ${isRight ? "flex-row-reverse" : "flex-row"}`}>
        <div className="text-[#dfd6ad]">{icon}</div>
        <h3 className={`font-serif text-lg text-[#dfd6ad] ${isRight ? "text-right" : "text-left"}`}>
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className={`text-sm text-gray-300 mt-2 ${isRight ? "text-right" : "text-left"}`}>
        {description}
      </p>
    </div>
  );
};

// Dữ liệu Services
const leftServices: Omit<ServiceItemProps, "align">[] = [
  {
    icon: <FaUtensils size={28} />,
    title: "ẨM THỰC ÂU ĐẲNG CẤP",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
  },
  {
    icon: <FaPaintBrush size={28} />,
    title: "TRANG TRÍ ĐẸP",
    description: "Simply dummy text of the printing and typesetting industry lorem ipsum.",
  },
];

const rightServices: Omit<ServiceItemProps, "align">[] = [
  {
    icon: <FaServicestack size={28} />,
    title: "PHỤC VỤ TẬN NƠI",
    description: "Lorem ipsum is dummy text of the printing industry lorem ipsum.",
  },
  {
    icon: <FaShieldAlt size={28} />,
    title: "AN TOÀN – CHẤT LƯỢNG – TẬN TÂM",
    description: "Printing and typeset industry lorem ipsum is simply dummy text.",
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section className="bg-[#0D2C28] py-20 px-6 text-[#dfd6ad]">
      <div className="max-w-7xl mx-auto text-center">

        {/* Header */}
        <p className="text-sm tracking-[3px] uppercase text-[#dfd6ad]">
          •  Our Services  •
        </p>

        <h2 className="mt-3 font-serif text-4xl md:text-5xl text-white leading-tight">
          Perfect Spaces for <br /> Every Occasion
        </h2>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 mt-16 items-center">

          {/* Left Column */}
          <div className="space-y-14 md:pr-10">
            {leftServices.map((item, i) => (
              <ServiceItem key={i} {...item} align="right" />
            ))}
          </div>

          {/* Center Image */}
          <div className="flex justify-center">
            <div className="rounded-full overflow-hidden w-80 h-80 border border-[#dfd6ad]/40 shadow-lg">
              <img
                src="/images/service-center.jpg"
                alt="service"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-14 md:pl-10">
            {rightServices.map((item, i) => (
              <ServiceItem key={i} {...item} align="left" />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
