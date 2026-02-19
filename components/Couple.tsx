
import React from 'react';
import { BRIDE_NAME, GROOM_NAME } from '../constants';

const Couple: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24">
        {/* Bride */}
        <div className="flex flex-col items-center text-center group">
          <div className="relative mb-10">
            <div className="absolute -inset-4 border border-red-100 rounded-full scale-110 group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-full shadow-2xl ring-4 ring-white">
              <img 
                src="https://picsum.photos/600/600?woman" 
                alt="The Bride" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#8B1E1E] text-white px-8 py-2 font-script text-2xl rounded-full shadow-lg">
              Cô Dâu
            </div>
          </div>
          <h2 className="font-script text-4xl text-[#8B1E1E] mb-4">{BRIDE_NAME}</h2>
          <p className="text-sm text-slate-500 italic max-w-xs leading-relaxed">
            "Cô gái dịu dàng, chân thành và giàu yêu thương. Hôm nay, cô bước vào một chương mới của cuộc đời với niềm hạnh phúc trọn vẹn."
          </p>
        </div>

        {/* Groom */}
        <div className="flex flex-col items-center text-center group">
          <div className="relative mb-10">
            <div className="absolute -inset-4 border border-red-100 rounded-full scale-110 group-hover:scale-125 transition-transform duration-700"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-full shadow-2xl ring-4 ring-white">
              <img 
                src="https://picsum.photos/600/600?man" 
                alt="The Groom" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#8B1E1E] text-white px-8 py-2 font-script text-2xl rounded-full shadow-lg">
              Chú Rể
            </div>
          </div>
          <h2 className="font-script text-4xl text-[#8B1E1E] mb-4">{GROOM_NAME}</h2>
          <p className="text-sm text-slate-500 italic max-w-xs leading-relaxed">
            "Người đàn ông chín chắn, chân thành và trách nhiệm. Hôm nay, anh bước vào một chặng đường mới với tình yêu và sự cam kết trọn đời."
          </p>
        </div>
      </div>
    </section>
  );
};

export default Couple;
