
import React, { useState, useRef } from 'react';
import { submitRSVP } from '../api';

interface RSVPModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RSVPModal: React.FC<RSVPModalProps> = ({ isOpen, onClose }) => {
  const [attending, setAttending] = useState<boolean | null>(null);
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = async () => {
    if (!name.trim() || attending === null) return;
    
    setIsSubmitting(true);
    try {
      // Dynamic import to avoid SSR issues if used with Next.js later or circular deps
      const success = await submitRSVP({
        name,
        attending,
        message: messageRef.current?.value || '',
      });
      
      if (success) {
        alert("Cảm ơn bạn đã xác nhận tham dự! Lời nhắn đã được lưu.");
        onClose();
        setName('');
        setAttending(null);
        if (messageRef.current) messageRef.current.value = '';
      } else {
        alert("Có lỗi xảy ra khi gửi xác nhận. Vui lòng thử lại sau.");
      }
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra. Vui lòng kiểm tra kết nối mạng.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-fade-up">
        <div className="p-6 border-b flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-[#8B1E1E]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                </svg>
             </div>
             <h3 className="font-display text-xl text-[#8B1E1E] font-bold">Xác nhận tham dự</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 space-y-8">
          <div>
            <label className="block text-sm font-medium text-slate-500 mb-2 italic">Khách mời / Guest:</label>
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập tên của bạn..."
              className="w-full border-b border-slate-200 py-2 focus:border-[#8B1E1E] outline-none text-[#8B1E1E] font-semibold"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-500 mb-6 italic">Bạn sẽ tham dự chứ? *</label>
            <div className="space-y-4">
              <button 
                onClick={() => setAttending(true)}
                className={`w-full flex items-center p-4 rounded-xl border transition-all ${attending === true ? 'border-[#8B1E1E] bg-red-50' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${attending === true ? 'border-[#8B1E1E]' : 'border-slate-300'}`}>
                  {attending === true && <div className="w-2.5 h-2.5 bg-[#8B1E1E] rounded-full"></div>}
                </div>
                <span className={attending === true ? 'text-[#8B1E1E] font-bold' : 'text-slate-600'}>Có, tôi sẽ tham dự</span>
              </button>
              
              <button 
                onClick={() => setAttending(false)}
                className={`w-full flex items-center p-4 rounded-xl border transition-all ${attending === false ? 'border-slate-600 bg-slate-50' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <div className={`w-5 h-5 rounded-full border-2 mr-4 flex items-center justify-center ${attending === false ? 'border-slate-600' : 'border-slate-300'}`}>
                  {attending === false && <div className="w-2.5 h-2.5 bg-slate-600 rounded-full"></div>}
                </div>
                <span className={attending === false ? 'text-slate-900 font-bold' : 'text-slate-600'}>Không, tôi không tham dự được</span>
              </button>
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-500 mb-2 italic">Lời nhắn gửi đến cô dâu chú rể:</label>
             <textarea
               ref={messageRef}
               placeholder="Nhập lời nhắn..."
               className="w-full border border-slate-100 p-4 rounded-xl focus:ring-1 focus:ring-[#8B1E1E] outline-none text-sm min-h-[100px]"
             />
             <p className="text-[10px] text-slate-400 mt-2 italic text-center uppercase tracking-tight">
               Lời nhắn này sẽ được gửi RIÊNG đến cô dâu và chú rể
             </p>
          </div>

            <button 
              disabled={attending === null || !name.trim() || isSubmitting}
              onClick={handleSubmit}
              className="w-full bg-[#E05A3E] text-white py-4 rounded-xl font-bold shadow-lg shadow-orange-200/50 disabled:opacity-50 disabled:shadow-none hover:bg-orange-700 transition flex justify-center items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Đang gửi...</span>
                </>
              ) : (
                <span>Gửi xác nhận</span>
              )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default RSVPModal;
