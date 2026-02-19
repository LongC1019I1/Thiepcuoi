
import React from 'react';
import { BRIDE_NAME, GROOM_NAME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?wedding" 
          alt="Wedding Cover" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 animate-fade-up">
        <p className="font-display italic text-lg md:text-2xl mb-4 tracking-[0.2em] uppercase opacity-90">Save the Date</p>
        <h1 className="font-script text-6xl md:text-9xl mb-6 drop-shadow-xl">
          {BRIDE_NAME} & {GROOM_NAME}
        </h1>
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-[1px] w-12 bg-white/60"></div>
          <p className="text-xl md:text-2xl tracking-[0.3em] font-light">24 . 01 . 2026</p>
          <div className="h-[1px] w-12 bg-white/60"></div>
        </div>
        <p className="max-w-xl mx-auto italic opacity-90 text-sm md:text-base leading-relaxed px-6">
          "Nhân danh tình yêu, hãy cùng đi hết quãng đời còn lại.<br className="hidden md:block"/>
          Từ nay trở đi, không có nắng ấm, còn mình có nhau!"
        </p>
      </div>
    </section>
  );
};

export default Hero;
