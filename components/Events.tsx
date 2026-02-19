
import React from 'react';
import { EVENTS } from '../constants';

const Events: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-50 text-[#8B1E1E] mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="font-display text-4xl uppercase tracking-[0.2em] mb-3 text-slate-800">Sự Kiện Trọng Đại</h2>
          <p className="text-slate-500 italic">Trân trọng kính mời quý khách đến chung vui</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {EVENTS.map((event, idx) => (
            <div key={idx} className="wedding-border bg-white shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="text-center py-10 px-6">
                <span className="bg-[#8B1E1E] text-white px-6 py-1 text-xs rounded-full mb-8 inline-block tracking-[0.2em]">
                  {event.title}
                </span>
                <h3 className="text-2xl font-display font-bold mb-4 text-slate-800">Tổ chức vào lúc {event.time}</h3>
                <p className="text-[#8B1E1E] font-bold text-lg mb-2 tracking-widest">{event.day}</p>
                
                <div className="flex items-center justify-center gap-4 my-6 border-y border-stone-100 py-6">
                  <div className="text-5xl font-display font-bold text-[#8B1E1E]">{event.date.split(' ')[0]}</div>
                  <div className="text-left">
                    <div className="text-xs uppercase tracking-widest text-slate-400">THÁNG 01</div>
                    <div className="text-xs uppercase tracking-widest text-slate-400">NĂM 2026</div>
                  </div>
                </div>
                
                <p className="text-xs italic text-slate-400 mb-8">(Tức {event.lunarDate})</p>
                
                <div className="space-y-4">
                  <p className="font-bold text-slate-800 tracking-wide uppercase">{event.location}</p>
                  <p className="text-sm text-slate-600 leading-relaxed px-4">{event.address}</p>
                  <a 
                    href={event.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#8B1E1E] font-semibold hover:text-red-900 transition-colors mt-6 text-sm tracking-widest"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    CHỈ ĐƯỜNG
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
