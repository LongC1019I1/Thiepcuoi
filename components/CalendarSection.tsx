
import React from 'react';

const CalendarSection: React.FC = () => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const startDay = 3; // Thu 1 is Thursday for Jan 2026 (Mon=0, Tue=1, Wed=2, Thu=3)

  return (
    <section className="py-24 bg-[#8B1E1E] text-white">
      <div className="max-w-md mx-auto px-6">
        <h3 className="font-script text-4xl text-center mb-10">Save the Date</h3>
        <p className="text-center mb-8 uppercase tracking-[0.3em] text-sm opacity-80">Tháng 01 / 2026</p>
        
        <div className="grid grid-cols-7 gap-2 text-center text-sm font-light">
          {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => (
            <div key={d} className="font-bold opacity-50 mb-2">{d}</div>
          ))}
          
          {/* Empty slots for start of month */}
          {Array.from({ length: startDay }).map((_, i) => (
            <div key={`empty-${i}`} className="h-10"></div>
          ))}
          
          {days.map(day => {
            const isSpecial = day === 24 || day === 25;
            return (
              <div 
                key={day} 
                className={`h-10 w-10 flex items-center justify-center mx-auto rounded-full transition-all
                  ${day === 24 ? 'bg-white text-[#8B1E1E] font-bold shadow-lg scale-110' : ''}
                  ${day === 25 ? 'border border-white/50 text-white font-semibold' : ''}
                  ${!isSpecial ? 'opacity-70' : ''}
                `}
              >
                {day}
              </div>
            );
          })}
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-4 text-xs tracking-widest opacity-60">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-white rounded-full"></div> Lễ Vu Quy
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 border border-white rounded-full"></div> Tiệc Cưới
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalendarSection;
