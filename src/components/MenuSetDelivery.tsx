import React from 'react';
import Image from 'next/image';

interface MenuItem {
    name: string;
    imageSrc: string;
    tag?: string; // Tùy chọn
}

interface MenuCardProps {
    item: MenuItem;
}

const MENU_SETS: MenuItem[] = [
    { name: 'TAPAS SET', imageSrc: '/delivery1.png' },
    { name: 'VIENNE SET', imageSrc: '/delivery2.png' },
    { name: 'SUMMER SET', imageSrc: '/delivery3.png' },
    { name: 'OCEAN SET', imageSrc: '/delivery4.png' },
];

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
    return (
        <div className="w-full">
            <div className="relative w-full aspect-square overflow-hidden shadow-xl">
                <Image src={item.imageSrc} alt={item.name} fill className="object-cover" sizes="(max-width: 1200px) 50vw, 25vw" />
            </div>
        </div>
    );
};

// --- Component Chính (Giữ nguyên) ---
const MenuDeliverySection: React.FC = () => {
    return (
        <section className="bg-[#213532] py-20">
            <div className="max-w-5xl mx-auto px-4">
                <h2 className="font-playfair text-5xl font-normal text-white text-center mb-16">Menu Set Delivery</h2>

                <div className="flex justify-center flex-wrap lg:flex-nowrap gap-8 mb-16">
                    {MENU_SETS.map((item, index) => (
                        <div key={index} className="w-full sm:w-1/2 lg:w-1/4">
                            <MenuCard item={item} />
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <button
                        className={`border border-white text-white hover:bg-white hover:text-[#213532] font-semibold py-3 px-8 transition duration-300 rounded uppercase text-sm`}>
                        XEM TẤT CẢ
                    </button>
                </div>
            </div>
        </section>
    );
};

export default MenuDeliverySection;
