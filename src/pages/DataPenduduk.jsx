import React, { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const DataPenduduk = () => {
  // State untuk animasi (sama seperti DeskripsiNagari)
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  const [tableVisible, setTableVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);

  // 1. Ambil data statistik dari API yang sudah kita buat
  const { data: dataPenduduk, loading, error } = useFetch('/statistik/wilayah');

  // Loading animation yang simple dan smooth (sama seperti DeskripsiNagari)
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Trigger loading dengan delay minimal
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 150);

    // Animasi bertahap yang natural
    const heroTextTimer = setTimeout(() => {
      setHeroTextVisible(true);
    }, 350);

    const heroLineTimer = setTimeout(() => {
      setHeroLineVisible(true);
    }, 650);

    const contentTimer = setTimeout(() => {
      setContentVisible(true);
    }, 850);

    const cardsTimer = setTimeout(() => {
      setCardsVisible(true);
    }, 1000);

    const tableTimer = setTimeout(() => {
      setTableVisible(true);
    }, 1200);

    const infoTimer = setTimeout(() => {
      setInfoVisible(true);
    }, 1400);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(cardsTimer);
      clearTimeout(tableTimer);
      clearTimeout(infoTimer);
    };
  }, []);

  // 2. Tampilkan Spinner saat loading atau pesan error jika gagal
  if (loading) return <Spinner />;
  if (error || !dataPenduduk) return <p className="text-center text-red-500 my-10">Gagal memuat data penduduk.</p>;

  // 3. Hitung total keseluruhan secara dinamis dari data API
  const totalKK = dataPenduduk.reduce((sum, item) => sum + parseInt(item.kk), 0);
  const totalLakiLaki = dataPenduduk.reduce((sum, item) => sum + parseInt(item.lakiLaki), 0);
  const totalPerempuan = dataPenduduk.reduce((sum, item) => sum + parseInt(item.perempuan), 0);
  const totalKeseluruhan = totalLakiLaki + totalPerempuan;

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section dengan Background Photo - Mobile Optimized */}
      <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
        {/* Background Image - Mobile optimized */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1477281765962-ef34e8bb0967?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2533&q=80')`,
          }}
        />
        
        {/* Overlay untuk membuat teks lebih terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/75 via-teal-800/65 to-cyan-800/75 backdrop-blur-[0.5px]" />
        
        {/* Content di atas background - Mobile friendly spacing */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Simple title fade in - Better mobile typography */}
            <div className={`transition-all duration-800 ease-out ${
              heroTextVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
                DATA PENDUDUK
              </h1>
            </div>

            {/* Simple line animation */}
            <div className="relative mt-2 sm:mt-4 flex justify-center">
              <div 
                className={`h-0.5 sm:h-1 bg-white transition-all duration-500 ease-out ${
                  heroLineVisible ? 'w-16 sm:w-24 opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Simple floating particles - Reduced for mobile */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-white/30 rounded-full transition-opacity duration-1000 hidden sm:block ${
                heroTextVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 20}%`,
                animationDelay: `${i * 200}ms`,
                animation: heroTextVisible ? `float 3s ease-in-out infinite` : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Section - Mobile optimized spacing */}
      <div className="px-3 sm:px-4 lg:px-6 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto">
          {/* Statistik Cards dengan animasi - Mobile first grid */}
          <div className={`grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 transition-all duration-600 ease-out ${
            cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Total KK - Mobile optimized */}
            <div className={`bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 transition-all duration-500 ease-out hover:shadow-xl hover:scale-105 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '0ms' }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Total KK</p>
                  <p className="text-lg sm:text-2xl font-bold text-purple-600 leading-tight">{totalKK.toLocaleString()}</p>
                </div>
                <div className="bg-purple-100 p-2 sm:p-3 rounded-full self-end sm:self-auto mt-2 sm:mt-0 w-8 h-8 sm:w-auto sm:h-auto flex items-center justify-center">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-purple-600" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
                </div>
              </div>
            </div>
            
            {/* Laki-laki - Mobile optimized */}
            <div className={`bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 transition-all duration-500 ease-out hover:shadow-xl hover:scale-105 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '100ms' }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Laki-laki</p>
                  <p className="text-lg sm:text-2xl font-bold text-blue-600 leading-tight">{totalLakiLaki.toLocaleString()}</p>
                </div>
                <div className="bg-blue-100 p-2 sm:p-3 rounded-full self-end sm:self-auto mt-2 sm:mt-0 w-8 h-8 sm:w-auto sm:h-auto flex items-center justify-center">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M9 9c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zm3 4c2.67 0 8 1.34 8 4v2H4v-2c0-2.66 5.33-4 8-4z"/></svg>
                </div>
              </div>
            </div>
            
            {/* Perempuan - Mobile optimized */}
            <div className={`bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 transition-all duration-500 ease-out hover:shadow-xl hover:scale-105 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '200ms' }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Perempuan</p>
                  <p className="text-lg sm:text-2xl font-bold text-pink-600 leading-tight">{totalPerempuan.toLocaleString()}</p>
                </div>
                <div className="bg-pink-100 p-2 sm:p-3 rounded-full self-end sm:self-auto mt-2 sm:mt-0 w-8 h-8 sm:w-auto sm:h-auto flex items-center justify-center">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-pink-600" fill="currentColor" viewBox="0 0 24 24"><path d="M9 9c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zm3 4c2.67 0 8 1.34 8 4v2H4v-2c0-2.66 5.33-4 8-4z"/></svg>
                </div>
              </div>
            </div>

            {/* Total Penduduk - Mobile optimized */}
            <div className={`bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 transition-all duration-500 ease-out hover:shadow-xl hover:scale-105 ${
              cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '300ms' }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <p className="text-xs sm:text-sm text-gray-600 mb-1 font-medium">Total Penduduk</p>
                  <p className="text-lg sm:text-2xl font-bold text-gray-800 leading-tight">{totalKeseluruhan.toLocaleString()}</p>
                </div>
                <div className="bg-teal-100 p-2 sm:p-3 rounded-full self-end sm:self-auto mt-2 sm:mt-0 w-8 h-8 sm:w-auto sm:h-auto flex items-center justify-center">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-teal-600" fill="currentColor" viewBox="0 0 24 24"><path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zM4 18v-4h3v-3h2l3 3h6v4h-3v3h-2l-3-3H4z"/></svg>
                </div>
              </div>
            </div>
          </div>

          {/* Tabel Data Penduduk per Jorong dengan animasi */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-6 border border-gray-100 transition-all duration-700 ease-out ${
            tableVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 text-center mb-4 sm:mb-6">Data Penduduk per Jorong</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-700">No</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-700">Jorong</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700">KK</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700">Laki Laki</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700">Perempuan</th>
                    <th className="px-3 sm:px-6 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dataPenduduk.map((data, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-700">{index + 1}</td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4">
                        <span className="text-xs sm:text-sm font-medium text-gray-800">{data.jorong}</span>
                      </td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-medium text-gray-700">{data.kk}</span></td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-medium text-blue-600">{data.lakiLaki}</span></td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-medium text-pink-600">{data.perempuan}</span></td>
                      <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-medium text-gray-800">{data.total}</span></td>
                    </tr>
                  ))}
                  
                  {/* Row Total */}
                  <tr className="bg-teal-50 border-t-2 border-teal-200">
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-bold text-gray-800" colSpan="2">TOTAL</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-bold text-gray-800">{totalKK.toLocaleString()}</span></td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-bold text-blue-700">{totalLakiLaki.toLocaleString()}</span></td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-bold text-pink-700">{totalPerempuan.toLocaleString()}</span></td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-center"><span className="text-xs sm:text-sm font-bold text-gray-800">{totalKeseluruhan.toLocaleString()}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Simple CSS untuk animasi basic (sama seperti DeskripsiNagari) */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-8px);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
};

export default DataPenduduk;