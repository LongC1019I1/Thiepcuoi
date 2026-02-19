
import React from 'react';
import { BANK_INFO, BRIDE_NAME } from '../constants';

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GiftModal: React.FC<GiftModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(BANK_INFO.accountNumber.replace(/\s/g, ''));
    alert("Đã sao chép số tài khoản!");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-fade-up">
        <div className="p-4 border-b flex justify-between items-center bg-stone-50">
          <h3 className="font-display font-bold text-slate-800">Quà cưới</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 text-center">
          <p className="text-sm text-slate-500 mb-4 font-display italic">Cô dâu {BRIDE_NAME}</p>
          
          <div className="mb-6">
            <p className="text-sm text-slate-600 mb-1">Quét mã để chuyển tiền đến</p>
            <p className="font-bold text-lg text-[#8B1E1E] mb-2">{BANK_INFO.accountName}</p>
            <button 
              onClick={handleCopy}
              className="inline-flex items-center text-sm font-semibold bg-stone-100 px-4 py-2 rounded-full hover:bg-stone-200 transition"
            >
              {BANK_INFO.accountNumber}
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </button>
          </div>

          <div className="relative bg-white p-4 rounded-3xl shadow-inner border border-stone-100 max-w-[240px] mx-auto group">
            <img 
              src={BANK_INFO.qrUrl} 
              alt="Bank QR" 
              className="w-full aspect-square object-contain"
            />
            <div className="mt-4 flex justify-between items-center opacity-70">
               <img src="https://vietqr.net/portal-v2/images/img/vietqr-logo-blue.png" alt="VietQR" className="h-4" />
               <img src="https://napas.com.vn/static/eb3b1d7d0865c6978161f52d0a0711cc/67389/napas-logo.png" alt="Napas" className="h-4" />
            </div>
          </div>
          
          <p className="text-[10px] text-slate-400 mt-8 uppercase tracking-widest font-medium">
            Mừng đám cưới: [Tên của bạn]
          </p>
        </div>
      </div>
    </div>
  );
};

export default GiftModal;
