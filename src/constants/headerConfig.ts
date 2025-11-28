import { NavLink } from '@/types/header';

export const LOGO_TEXT: string = 'VAL Gourmet';
export const BOOK_NOW_TEXT: string = 'Đặt tiệc ngay';

export const NAV_LINKS: NavLink[] = [
    { name: 'Trang chủ', url: '#home' },
    { name: 'Danh mục', url: '#menu', hasDropdown: true },
    { name: 'Hot Deal', url: '#hotdeal' },
    { name: 'Thư viện', url: '#library' },
    { name: 'Blog', url: '#blog' },
    { name: 'Liên hệ', url: '#contact' },
];

export const CONTACT_INFO = {
    location: 'Hà Nội, Việt Nam',
    hotline: '0123 456 789',
    email: 'support@valgourmet.vn',
};
