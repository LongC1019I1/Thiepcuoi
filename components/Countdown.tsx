
import React, { useState, useEffect } from 'react';
import { WEDDING_DATE } from '../constants';

const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-cover bg-center relative" style={{backgroundImage: `url('https://picsum.photos/1920/600?nature')`}}>
      <div className="absolute inset-0 bg-[#8B1E1E]/90 backdrop-blur-sm"></div>
      <div className="relative z-10 max-w-4xl mx-auto text-white text-center px-6">
        <h3 className="font-display text-2xl uppercase tracking-[0.4em] mb-12 opacity-90">Thời Gian Đếm Ngược</h3>
        
        <div className="flex justify-center gap-4 md:gap-12">
          {[
            { label: 'Ngày', value: timeLeft.days },
            { label: 'Giờ', value: timeLeft.hours },
            { label: 'Phút', value: timeLeft.minutes },
            { label: 'Giây', value: timeLeft.seconds },
          ].map((item, idx) => (
            <React.Fragment key={item.label}>
              <div className="w-20 md:w-32">
                <div className="text-4xl md:text-6xl font-display font-bold mb-2">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] opacity-60 font-medium">
                  {item.label}
                </div>
              </div>
              {idx < 3 && <div className="text-3xl md:text-5xl font-display opacity-30 mt-1 md:mt-3">:</div>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Countdown;
