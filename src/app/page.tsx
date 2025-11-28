import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MenuSetDelivery from '@/components/MenuSetDelivery';
import PackageMenu from '@/components/PackageMenu';
import MoreService from  '@/components/MoreService'
import Footer from '../components/Footer';
// import ChatApp from '../components/ChatApp';
// import { ChatProvider } from '../contexts/ChatContext';

export default function Home() {
    return (
        <div className="min-h-screen">
            <Header />
            <main>
                <section id="home">
                    <Hero />
                </section>
                <section id="menuDelivery">
                    <MenuSetDelivery />
                </section>
                <section id="packageMenu">
                    <PackageMenu />
                </section>
                <section id="packageMenu">
                    <MoreService />
                </section>
            </main>
            <Footer />
        </div>
    );
}
