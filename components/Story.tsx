
import React from 'react';

const Story: React.FC = () => {
  return (
    <section className="py-24 bg-[#8B1E1E] text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-script text-5xl mb-8">Câu Chuyện Của Chúng Mình</h2>
        <p className="leading-relaxed text-lg italic font-light opacity-90">
          Trải qua bao nhiêu giông gió, cuối cùng chúng ta vẫn tìm thấy nhau giữa muôn vàn người. 
          Hy vọng những năm tháng phía trước sẽ luôn đầy ắp yêu thương, chúng ta cùng nắm tay nhau, 
          cùng thấu hiểu và cùng xây dựng một hạnh phúc thật đẹp cho riêng mình.
        </p>
        <div className="mt-12 flex justify-center items-center gap-6">
          <div className="w-24 h-[1px] bg-white/30"></div>
          <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
          <div className="w-24 h-[1px] bg-white/30"></div>
        </div>
      </div>
      
      {/* Background Hanzi for Wedding Hạnh Phúc */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[400px] opacity-10 pointer-events-none select-none font-serif leading-none">
        囍
      </div>
    </section>
  );
};

export default Story;
