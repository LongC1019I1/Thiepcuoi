
import React, { useState } from 'react';
import { Wish } from '../types';

interface GuestbookProps {
  wishes: Wish[];
  onAddWish: (name: string, message: string) => void;
  onOpenRSVP: () => void;
}

const Guestbook: React.FC<GuestbookProps> = ({ wishes, onAddWish, onOpenRSVP }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    onAddWish(name, message);
    setName('');
    setMessage('');
  };

  return (
    <section className="py-24 bg-white px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-script text-5xl text-[#8B1E1E] mb-4">Sổ Lưu Bút</h2>
          <p className="text-slate-500 italic">Hãy gửi đến chúng mình những lời chúc tốt đẹp nhất!</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-16">
          <input 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 border border-slate-100 bg-slate-50 rounded-lg focus:ring-2 focus:ring-[#8B1E1E] focus:outline-none transition"
            placeholder="Họ và Tên của bạn"
            type="text"
          />
          <textarea 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-4 border border-slate-100 bg-slate-50 rounded-lg focus:ring-2 focus:ring-[#8B1E1E] focus:outline-none transition"
            placeholder="Lời chúc chân thành nhất..."
            rows={4}
          />
          <button 
            type="submit"
            className="w-full bg-[#8B1E1E] text-white py-4 rounded-lg font-bold hover:bg-red-900 transition-all shadow-md tracking-widest"
          >
            GỬI LỜI CHÚC
          </button>
          
        </form>
        
          <div className="mt-20 mb-20 text-center p-8 bg-red-50/50 rounded-3xl border border-dashed border-[#8B1E1E]/20">
          <p className="text-sm text-slate-600 mb-6 italic">Bạn sẽ tham gia buổi tiệc của chúng mình chứ?</p>
          <button 
            onClick={onOpenRSVP}
            className="text-[#8B1E1E] font-bold flex items-center justify-center mx-auto hover:scale-105 transition-transform group"
          >
            <svg className="w-5 h-5 mr-3 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            XÁC NHẬN THAM DỰ
          </button>
        </div>

        <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {wishes.map((wish) => (
            <div key={wish.id} className="bg-slate-50 p-6 rounded-2xl border-l-4 border-[#8B1E1E] shadow-sm animate-fade-up">
              <h4 className="font-bold text-slate-800 mb-2">{wish.name}</h4>
              <p className="text-slate-600 italic text-sm leading-relaxed">"{wish.message}"</p>
              <span className="text-[10px] text-slate-400 mt-4 block uppercase tracking-tighter">
                {new Date(wish.timestamp).toLocaleDateString('vi-VN')}
              </span>
            </div>
          ))}
        </div>

      
      </div>
    </section>
  );
};

export default Guestbook;
