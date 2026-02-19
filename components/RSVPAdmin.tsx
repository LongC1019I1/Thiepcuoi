
import React, { useState, useEffect } from 'react';
import { fetchRSVPs, clearRSVPs } from '../api';

interface RSVPEntry {
  id: string;
  name: string;
  attending: boolean;
  message: string;
  timestamp: number;
}

interface RSVPAdminProps {
  isOpen: boolean;
  onClose: () => void;
}

const RSVPAdmin: React.FC<RSVPAdminProps> = ({ isOpen, onClose }) => {
  const [entries, setEntries] = useState<RSVPEntry[]>([]);
  const [filter, setFilter] = useState<'all' | 'yes' | 'no'>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetchRSVPs().then(data => {
        setEntries(data);
        setLoading(false);
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = entries.filter(e => {
    if (filter === 'yes' && !e.attending) return false;
    if (filter === 'no' && e.attending) return false;
    if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const total = entries.length;
  const attending = entries.filter(e => e.attending).length;
  const notAttending = entries.filter(e => !e.attending).length;

  const handleExportCSV = () => {
    const header = 'Thời gian,Tên khách,Tham dự,Lời nhắn\n';
    const rows = entries.map(e => {
      const date = new Date(e.timestamp).toLocaleString('vi-VN');
      const msg = (e.message || '').replace(/,/g, ';').replace(/\n/g, ' ');
      return `"${date}","${e.name}","${e.attending ? 'Có' : 'Không'}","${msg}"`;
    }).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rsvp-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rsvp-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClear = async () => {
    if (window.confirm('Xóa tất cả dữ liệu trong file rsvp-data.json?')) {
      const ok = await clearRSVPs();
      if (ok) setEntries([]);
    }
  };

  const handleDeleteOne = async (id: string) => {
    // Remove from view — file delete requires dedicated endpoint, for now remove from display
    setEntries(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="bg-gradient-to-r from-[#8B1E1E] to-[#C0392B] p-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-1">📋 Danh sách Xác Nhận</h2>
              <p className="text-red-100 text-sm">Dữ liệu lưu tại <code className="bg-white/20 px-1 rounded">rsvp-data.json</code></p>
            </div>
            <button onClick={onClose} className="text-white/70 hover:text-white p-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-5">
            <div className="bg-white/20 rounded-2xl p-3 text-center">
              <div className="text-3xl font-bold">{total}</div>
              <div className="text-xs text-red-100">Tổng phản hồi</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3 text-center">
              <div className="text-3xl font-bold text-green-200">{attending}</div>
              <div className="text-xs text-red-100">Sẽ tham dự</div>
            </div>
            <div className="bg-white/20 rounded-2xl p-3 text-center">
              <div className="text-3xl font-bold text-red-200">{notAttending}</div>
              <div className="text-xs text-red-100">Không tham dự</div>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="p-4 border-b flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Tìm theo tên..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E1E]/30"
          />
          <div className="flex gap-2">
            {(['all', 'yes', 'no'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${filter === f ? 'bg-[#8B1E1E] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                {f === 'all' ? 'Tất cả' : f === 'yes' ? '✓ Có' : '✗ Không'}
              </button>
            ))}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {loading ? (
            <div className="text-center py-16 text-slate-400">
              <div className="animate-spin text-5xl mb-3">⏳</div>
              <p>Đang tải dữ liệu...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <div className="text-5xl mb-3">📭</div>
              <p className="font-medium">Chưa có dữ liệu nào</p>
              <p className="text-sm mt-1">Khách mời chưa xác nhận tham dự</p>
            </div>
          ) : (
            filtered.map(entry => (
              <div key={entry.id} className="bg-slate-50 rounded-2xl p-4 flex gap-4 items-start group">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-sm ${entry.attending ? 'bg-green-500' : 'bg-slate-400'}`}>
                  {entry.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-slate-800">{entry.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${entry.attending ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-600'}`}>
                      {entry.attending ? '✓ Sẽ tham dự' : '✗ Không tham dự'}
                    </span>
                  </div>
                  {entry.message && <p className="text-sm text-slate-500 mt-1 italic">"{entry.message}"</p>}
                  <p className="text-xs text-slate-400 mt-1">{new Date(entry.timestamp).toLocaleString('vi-VN')}</p>
                </div>
                <button onClick={() => handleDeleteOne(entry.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition p-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t bg-stone-50 flex gap-2 flex-wrap">
          <button onClick={handleExportCSV} className="flex-1 bg-green-600 text-white py-2 px-4 rounded-xl text-sm font-semibold hover:bg-green-700 transition">
            📊 Xuất CSV
          </button>
          <button onClick={handleExportJSON} className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-xl text-sm font-semibold hover:bg-blue-700 transition">
            📄 Xuất JSON
          </button>
          <button onClick={handleClear} className="flex-1 bg-red-100 text-red-600 py-2 px-4 rounded-xl text-sm font-semibold hover:bg-red-200 transition">
            🗑️ Xóa tất cả
          </button>
        </div>
      </div>
    </div>
  );
};

export default RSVPAdmin;
