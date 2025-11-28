import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
    variable: '--font-inter',
    subsets: ['latin'],
});

const playfair = Playfair_Display({
    variable: '--font-playfair',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Val Gourmet Restaurant - Ẩm thực đỉnh cao',
    description: 'Trải nghiệm ẩm thực đỉnh cao với những món ăn tinh tế, được chế biến từ nguyên liệu tươi ngon nhất tại Val Gourmet Restaurant.',
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon.ico',
        apple: '/favicon.ico',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="vi">
            <body className={`${inter.variable} ${playfair.variable} antialiased`}>
                <div className="tailwind-scope font-serif">{children}</div>
            </body>
        </html>
    );
}
