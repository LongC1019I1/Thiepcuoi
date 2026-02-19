
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Couple from './components/Couple';
import Story from './components/Story';
import Events from './components/Events';
import CalendarSection from './components/CalendarSection';
import Gallery from './components/Gallery';
import Guestbook from './components/Guestbook';
import Countdown from './components/Countdown';
import RSVPModal from './components/RSVPModal';
import GiftModal from './components/GiftModal';
import MusicPlayer from './components/MusicPlayer';
import { Wish } from './types';

const App: React.FC = () => {
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);

  useEffect(() => {
    // Initial wishes mock data
    setWishes([
      { id: '1', name: 'Gia đình Bác Hùng', message: 'Chúc hai cháu trăm năm hạnh phúc, sớm có quý tử nhé!', timestamp: Date.now() - 100000 },
      { id: '2', name: 'Lan Anh', message: 'Tấm thiệp hồng trên tay, chúc mừng đôi bạn trẻ xinh đẹp nhất năm nay!', timestamp: Date.now() - 50000 }
    ]);
  }, []);

  const handleAddWish = (name: string, message: string) => {
    const newWish: Wish = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      message,
      timestamp: Date.now(),
    };
    setWishes([newWish, ...wishes]);
  };

  return (
    <div className="relative min-h-screen">
      {/* Floating Controls */}
      <MusicPlayer />
      
      {/* Sections */}
      <Hero />
      <Couple />
      <Story />
      <Events />
      <CalendarSection />
      <Gallery />
      
      {/* Gift Section */}
      <section className="py-20 bg-stone-50 text-center px-4">
        <div className="max-w-md mx-auto">
          <h2 className="font-script text-4xl text-[#8B1E1E] mb-6">Mừng Đám Cưới</h2>
          <p className="text-sm text-slate-500 mb-8 italic">Cảm ơn tình cảm của mọi người đã dành cho chúng mình!</p>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-red-50/50">
            <div className="w-24 h-24 mx-auto mb-6 bg-red-50 rounded-full flex items-center justify-center">
               <svg className="w-12 h-12 text-[#8B1E1E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
              </svg>
            </div>
            <p className="text-sm text-slate-600 mb-8 leading-relaxed">
              Dành cho những người bạn ở xa muốn gửi lời chúc mừng & quà tặng cho đôi trẻ
            </p>
            <button 
              onClick={() => setIsGiftOpen(true)}
              className="w-full bg-[#8B1E1E] text-white py-3 rounded-full font-semibold hover:bg-red-900 transition-colors shadow-md"
            >
              GỬI QUÀ MỪNG
            </button>
          </div>
        </div>
      </section>

      <Guestbook wishes={wishes} onAddWish={handleAddWish} onOpenRSVP={() => setIsRSVPOpen(true)} />
      
      <Countdown />

      {/* Footer */}
      <footer className="py-20 bg-[#8B1E1E] text-white text-center">
        <h2 className="font-script text-5xl mb-6">Thank You!</h2>
        <p className="text-xs tracking-[0.3em] uppercase opacity-70">See you at the wedding</p>
      </footer>

      {/* Modals */}
      <RSVPModal isOpen={isRSVPOpen} onClose={() => setIsRSVPOpen(false)} />
      <GiftModal isOpen={isGiftOpen} onClose={() => setIsGiftOpen(false)} />
    </div>
  );
};

export default App;
