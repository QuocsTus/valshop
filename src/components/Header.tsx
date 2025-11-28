'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from '@/app/styles/MenuDetails.module.css';
import { NavLink } from '@/types/header';

// --- DỮ LIỆU CẬP NHẬT ---
const NAV_LINKS: NavLink[] = [
    { name: 'Trang chủ', url: '#home' },
    {
        name: 'Danh mục',
        url: '#menu',
        hasDropdown: true,
        // THÊM CÁC MỤC CON CHO DROPDOWN
        subLinks: [
            { name: 'Set Menu & Delivery', url: '#menuDelivery' },
            { name: 'Gói Teabreak', url: '#packageMenu' },
            { name: 'Menu A La Carte', url: '#alacarte' },
        ],
    },
    { name: 'Hot Deal', url: '#hotdeal' },
    { name: 'Thư viện', url: '#library' },
    { name: 'Blog', url: '#blog' },
    { name: 'Liên hệ', url: '#contact' },
];

const LOGO_TEXT: string = 'VAL Gourmet';
const BOOK_NOW_TEXT: string = 'Đặt tiệc ngay';
const logoSrc: string = '/logo.png';

const HeaderTop: React.FC = () => {
    return (
        <div className="bg-[#213532] text-[#e5e5e5] text-sm py-2">
            {/* max-w-7xl, mx-auto: Giới hạn chiều rộng và căn giữa; px-4: padding ngang */}
            <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
                <div className="flex space-x-4">
                    <span>Hà Nội, Việt Nam</span>
                    <span className="opacity-60">•</span>
                    <span>Hotline: 0123 456 789</span>
                </div>
                <div className="flex items-center">
                    <span>Email: support@valgourmet.vn</span>
                    <span className="opacity-60 mx-4">•</span>
                    {/* text-lg (cho icon) */}
                    {/* <a href="#" className="text-white text-lg">
                        f
                    </a> */}
                </div>
            </div>
        </div>
    );
};

interface DropdownMenuProps {
    links: NavLink[];
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ links }) => (
    <ul className={`absolute left-0 top-full min-w-[200px] bg-white text-[var(--color-white)] shadow-lg rounded-md overflow-hidden z-30 ${styles.dropdownMenu}`}>
        {links.map((link, index) => (
            <li key={index} className="flex">
                <a href={link.url} className="block px-4 py-2 text-sm hover:bg-gray-100 transition duration-200">
                    {link.name}
                </a>
            </li>
        ))}
    </ul>
);

interface NavItemProps {
    link: NavLink;
}

const NavItem: React.FC<NavItemProps> = ({ link }) => {
    const [isHovered, setIsHovered] = useState(false);

    // Kiểm tra nếu có dropdown và có liên kết con
    const showDropdown = link.hasDropdown && link.subLinks && link.subLinks.length > 0;

    return (
        <li className={'flex items-center relative'} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
            <a href={link.url} className="text-white text-xs hover:text-[#D3C49C] transition duration-300">
                {link.name}
            </a>
            {link.hasDropdown && <span className={`text-white text-xs ml-1 transition-transform duration-300 ${isHovered ? 'rotate-180' : ''}`}>▼</span>}

            {isHovered && showDropdown && <DropdownMenu links={link.subLinks || []} />}
        </li>
    );
};

interface HeaderBottomProps {
    links: NavLink[];
    logoText: string;
    bookNowText: string;
}

const HeaderBottom: React.FC<HeaderBottomProps> = ({ links, logoText, bookNowText }) => {
    const glassEffectClasses =
        'top-[32px] w-full z-20 p-4 bg-white/5 backdrop-blur-[3px] before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-gradient-to-r before:from-white before:to-transparent after:absolute after:right-0 after:top-0 after:h-full after:w-px after:bg-gradient-to-l after:from-white after:to-transparent';

    return (
        <div className={`fixed w-full ${glassEffectClasses}`}>
            <div className="max-w-7xl mx-auto flex justify-between items-center px-4 ">
                <div className="flex items-center">
                    <div className="relative w-10 h-10 mr-3">
                        <Image src={logoSrc} alt="VAL Gourmet Logo" fill className="object-contain" priority sizes="(max-width: 768px) 50vw, 10vw" />
                    </div>
                    <span className="text-white text-sm font-playfair">{logoText}</span>
                </div>

                <nav className="hidden lg:block">
                    <ul className="flex space-x-8">
                        {links.map((link, index) => (
                            <NavItem key={index} link={link} /> // SỬ DỤNG NavItem MỚI
                        ))}
                    </ul>
                </nav>

                <a
                    href="#"
                    className="bg-[#D3C49C] text-[#213532] font-bold text-sm py-3 px-5 rounded hover:bg-[#c0b188] transition duration-300 whitespace-nowrap uppercase font-playfair">
                    {bookNowText}
                </a>
            </div>
        </div>
    );
};

const Header: React.FC = () => {
    return (
        <header className="fixed w-full z-50">
            <HeaderTop />
            <HeaderBottom links={NAV_LINKS} logoText={LOGO_TEXT} bookNowText={BOOK_NOW_TEXT} />
        </header>
    );
};

export default Header;
