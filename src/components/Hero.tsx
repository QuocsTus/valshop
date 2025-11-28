'use client';

import React from 'react';
import Image from 'next/image';
// import { useChatContext } from '../contexts/ChatContext';

const BACKGROUND_IMAGE_SRC: string = '/background.png';
const CATERING_THUMBNAILS: { src: string; alt: string; overlayText?: string }[] = [
    { src: '/catering-thumb-1.png', alt: 'Tiệc ngoài trời' },
    { src: '/catering-thumb-2.png', alt: 'Khách hàng thưởng thức tiệc' },
    { src: '/catering-thumb-3.png', alt: 'Khám phá Catering Menu', overlayText: 'Khám phá\nCatering Menu' },
    { src: '/catering-thumb-4.png', alt: 'Món tráng miệng' },
    { src: '/catering-thumb-5.png', alt: 'Khách hàng lấy đồ ăn' },
    { src: '/catering-thumb-6.png', alt: 'Đầu bếp phục vụ' },
];

const Hero: React.FC = () => {
    // const { openChat } = useChatContext();

    const scrollToMenu = () => {
        const menuSection = document.getElementById('menu');
        if (menuSection) {
            menuSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }
    };

    return (
        <>
            <section className="relative bg-gradient-to-r from-[#f0f9f7] via-[#e6f7f1] to-[#d1f2e6] min-h-screen flex items-center pt-32">
                <Image src={BACKGROUND_IMAGE_SRC} alt="Nội thất nhà hàng sang trọng Val Gourmet" fill className="object-cover" priority quality={75} sizes="100vw" />
                <div className="absolute inset-0 bg-black opacity-10 z-10"></div>

                {/* *** KHỐI NỘI DUNG CHÍNH (Bao gồm Tiêu đề, Nút và Gallery) *** */}
                <div className="relative flex flex-col items-center w-full  mx-auto z-20">
                    <div className="relative z-20 flex flex-col items-center text-center text-white w-full max-w-7xl mx-auto px-4 py-16">
                        {/* 1. Phần Tiêu đề chính và Nút (Lớp đầu tiên) */}
                        <div className="text-content mb-16">
                            <h1 className="font-playfair text-3xl md:text-5xl  mb-3 leading-tight">VAL Gourmet</h1>
                            <p className="text-sm md:text-base font-light mb-4 max-w-2xl mx-auto">Trải nghiệm tiệc của mọi nhà</p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={scrollToMenu}
                                    className={`bg-[#D3C49C] hover:bg-white font-bold text-[#333] px-8 py-4 rounded text-sm  transition-all hover:scale-105 shadow-xl whitespace-nowrap uppercase`}>
                                    Đặt tiệc ngay
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className=" bottom-0 w-full z-20">
                        <div className="flex justify-between max-w-full overflow-x-auto pb-12">
                            <div className="flex space-x-2 md:space-x-6 lg:space-x-8 w-full">
                                {CATERING_THUMBNAILS.map((thumb, index) => (
                                    <div
                                        key={index}
                                        className="relative flex-shrink-0 w-48 h-64 md:w-52 md:h-68 rounded-lg rounded-t-full shadow-2xl overflow-hidden group cursor-pointer">
                                        <Image src={thumb.src} alt={thumb.alt} fill className="object-cover" sizes="(max-width: 768px) 120px, 180px" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Hero;
