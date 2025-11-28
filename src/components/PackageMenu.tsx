import React from 'react';
import Image from 'next/image';
import styles from '../app/styles/MenuDetails.module.css';

interface MenuItem {
    label: string;
    value: string;
}

interface PackageItem {
    id: string;
    title: string;
    tag?: string;
    price: string;
    details: MenuItem[];
    service: string;
    imagePath: string;
}

const STRIPIMGSRC: string = '/Strip.png';
const packageData: PackageItem[] = [
    {
        id: 'BASIC',
        title: 'Vienne Basic',
        tag: 'Tiết kiệm nhất',
        price: '150.000 VNĐ/pax',
        details: [
            { label: 'Bánh ngọt', value: 'Chọn 2 món' },
            { label: 'Bánh mặn', value: 'Chọn 2 món' },
            { label: 'Trái cây theo mùa', value: '2 loại trái cây' },
            { label: 'Đồ uống', value: 'Chọn 1 món' },
        ],
        service: 'Decor cơ bản',
        imagePath: '/images/menu-basic.jpg',
    },
    {
        id: 'CLASSIC',
        title: 'Vienne Classic',
        tag: 'Phổ biến nhất',
        price: '250.000 VNĐ/pax',
        details: [
            { label: 'Bánh ngọt', value: 'Chọn 3 món' },
            { label: 'Bánh mặn', value: 'Chọn 3 món' },
            { label: 'Trái cây theo mùa', value: '4 loại trái cây' },
            { label: 'Đồ uống', value: 'Chọn 2 món' },
        ],
        service: 'Bảng tên món chuyên nghiệp theo brand / sự kiện',
        imagePath: '/images/menu-classic.jpg',
    },
    {
        id: 'PREMIUM',
        title: 'Vienne Premium',
        tag: 'Cao cấp',
        price: '300.000 VNĐ/pax',
        details: [
            { label: 'Bánh ngọt', value: 'Chọn 4 món' },
            { label: 'Bánh mặn', value: 'Chọn 4 món' },
            { label: 'Trái cây theo mùa', value: '5 loại trái cây' },
            { label: 'Đồ uống', value: 'Chọn 3 món' },
        ],
        service: 'Trọn gói thiết kế thương hiệu và set up sự kiện',
        imagePath: '/images/menu-premium.jpg',
    },
];

const PackageMenu: React.FC = () => {
    return (
        <div className="bg-[#213532] py-20">
            <div className="text-center mb-8 w-[60%] mx-auto">
                <h1 className="text-5xl font-serif text-white ">Vienne Valse - Teabreak</h1>
                <span className="text-gray-400 block mt-2">
                    Vienne là điệu Valse tươi mới - như khoảng nghỉ giữa ngày. Vienne Valse Menu mang đến không gian thư thái với trà bánh nghệ thuật từ Val Gourmet - cho những
                    cuộc gặp gỡ thêm đáng nhớ.
                </span>
            </div>

            {packageData.map((pkg: PackageItem, index: number) => (
                <div
                    key={pkg.id}
                    className={`flex flex-col w-[68%] mx-auto md:flex-row items-stretch my-16 bg-[#214342] shadow-2xl overflow-hidden ${
                        index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                    }`}>
                    <div className={`w-[5%] h-auto relative hidden md:block `}>
                        <Image src={STRIPIMGSRC} alt="Ảnh viền" fill style={{ objectFit: 'fill' }} />
                    </div>

                    <div className={`flex-1 py-16 text-white flex flex-col justify-between ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                        <div className="px-8">
                            <div className="flex flex-col  mb-4">
                                <h2 className="text-3xl text-white mr-4">{pkg.title}</h2>
                                {pkg.tag && (
                                    <span className="self-start border-2 border-[var(--color-primary)] text-[var(--color-primary)] text-sm px-6 py-1.5 my-6">{pkg.tag}</span>
                                )}
                            </div>

                            {/* done */}

                            <div className="space-y-2">
                                {pkg.details.map((item, i) => (
                                    <div key={i} className={styles.menuLine}>
                                        <span className={styles.menuLabelWrap}>
                                            <span className="text-sm tracking-widest text-white uppercase">{item.label}</span>
                                        </span>
                                        <span className="text-right text-sm text-[var(--color-primary)]">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="py-2">
                                <p className="text-sm text-gray-300 uppercase">Dịch vụ đi kèm</p>
                            </div>

                            <div className="w-full border-b border-dashed border-[var(--color-primary)] mb-2"></div>

                            <span className="px-4 text-sm text-[var(--color-primary)]"> • {pkg.service}</span>

                            <div className="mt-6 flex justify-between items-center">
                                <p className="text-4xl font-extrabold text-orange-400">{pkg.price}</p>
                                <button className="bg-white text-primary-dark-green font-bold py-2 px-6 rounded-lg hover:bg-gray-200 transition">ĐẶT TIỆC</button>
                            </div>
                        </div>
                    </div>

                    {/* Cột 3: Hình ảnh (35%) */}
                    {/* Đã thêm min-h-[300px] để đảm bảo chiều cao cho ảnh fill */}
                    <div className={`relative w-full md:w-[45%] min-h-[300px] ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                        <Image src={pkg.imagePath} alt={pkg.title} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 35vw" />
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PackageMenu;
