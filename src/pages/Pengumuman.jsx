import React, { useState, useMemo, useEffect } from 'react';
import { X, Search, Calendar, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const Pengumuman = () => {
  // --- STATE ---
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // --- DATA FETCHING (DINAMIS) ---
  const { data: pengumumanData, loading, error } = useFetch('/posts?type=pengumuman');

  // Efek untuk scroll ke atas
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // --- DATA PROCESSING (DISESUAIKAN UNTUK DATA API) ---
  const filteredPengumuman = useMemo(() => {
    if (!pengumumanData) return [];
    if (!searchQuery.trim()) return pengumumanData;
    
    return pengumumanData.filter(pengumuman =>
      pengumuman.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pengumuman.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [pengumumanData, searchQuery]);

  // --- HANDLERS ---
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  const formatTime = (dateString) => new Date(dateString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  const handlePengumumanClick = (pengumuman) => {
    // Navigate to detail page using the pengumuman slug
    navigate(`/informasi/pengumuman/${pengumuman.slug}`);
  };

  const clearSearch = () => setSearchQuery('');

  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error) return <p className="text-center my-10 text-red-500">Gagal memuat data pengumuman.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-40 md:h-48 lg:h-56 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2084&q=80')` }}/>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-indigo-800/70" />
        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">PENGUMUMAN</h1>
            <div className="w-24 h-1 bg-white mx-auto mt-4"></div>
          </div>
        </div>
      </div>
      <div className="px-6 pt-8 pb-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Cari pengumuman..." 
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="w-full pl-12 pr-12 py-3 bg-white rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm text-gray-700 placeholder-gray-400"
              />
              {searchQuery && (
                <button onClick={clearSearch} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="px-6 py-8">
        <div className="max-w-5xl mx-auto">
          {searchQuery && (
            <div className="text-center mb-8">
              <p className="text-gray-600">
                {filteredPengumuman.length > 0 
                  ? `Menampilkan ${filteredPengumuman.length} hasil untuk "${searchQuery}"`
                  : `Tidak ada hasil ditemukan untuk "${searchQuery}"`
                }
              </p>
            </div>
          )}
          {filteredPengumuman.length > 0 ? (
            <div className="space-y-6">
              {filteredPengumuman.map((pengumuman) => (
                <div 
                  key={pengumuman.id} 
                  className="bg-white rounded-2xl shadow-xl p-6 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group" 
                  onClick={() => handlePengumumanClick(pengumuman)}
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg md:text-xl font-semibold text-gray-800 mb-2 group-hover:text-teal-600 transition-colors">
                        {pengumuman.title}
                      </h3>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-gray-700 leading-relaxed text-sm md:text-base line-clamp-2 md:line-clamp-3">
                      {pengumuman.content}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(pengumuman.created_at)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatTime(pengumuman.created_at)} WIB</span>
                      </div>
                    </div>
                    <span className="text-teal-600 group-hover:text-teal-800 text-sm font-medium transition-colors duration-300 md:group-hover:underline flex items-center mt-2 md:mt-0">
                      <span className="hidden md:inline">Baca Selengkapnya</span>
                      <span className="ml-1 text-lg md:text-base font-bold">→</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tidak Ada Hasil Ditemukan</h3>
              <p className="text-gray-600 mb-4">Coba gunakan kata kunci yang berbeda</p>
              <button onClick={clearSearch} className="px-6 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-colors">
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pengumuman;