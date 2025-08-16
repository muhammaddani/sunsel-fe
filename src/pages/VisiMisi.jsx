import React, { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch'; // 1. Impor useFetch
import Spinner from '../components/Spinner'; //    dan Spinner

const VisiMisi = () => {
  // 2. Ambil data dari API
  const { data, loading, error } = useFetch('/visi-misi');
  
  // State untuk animasi yang sama seperti DeskripsiNagari
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [visiVisible, setVisiVisible] = useState(false);
  const [misiVisible, setMisiVisible] = useState(false);

  // 3. Tambahkan styling dinamis untuk setiap item misi
  const misiColors = [
    { border: 'border-teal-500', bg: 'bg-teal-600' },
    { border: 'border-emerald-500', bg: 'bg-emerald-600' },
    { border: 'border-cyan-500', bg: 'bg-cyan-600' },
    { border: 'border-sky-500', bg: 'bg-sky-600' },
    { border: 'border-indigo-500', bg: 'bg-indigo-600' },
  ];

  // Loading animation yang sama seperti DeskripsiNagari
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

    const visiTimer = setTimeout(() => {
      setVisiVisible(true);
    }, 1000);

    const misiTimer = setTimeout(() => {
      setMisiVisible(true);
    }, 1150);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(visiTimer);
      clearTimeout(misiTimer);
    };
  }, []);

  // 4. Tampilkan Spinner saat loading atau pesan error jika gagal
  if (loading) return <Spinner />;
  if (error) return <p className="text-center text-red-500">Gagal memuat data Visi & Misi.</p>;

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section dengan Background Photo - Mobile Optimized */}
      <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80')`,
          }}
        />
        
        {/* Overlay untuk membuat teks lebih terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-800/60 to-teal-800/70 backdrop-blur-[0.5px]" />
        
        {/* Content di atas background */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Simple title fade in */}
            <div className={`transition-all duration-800 ease-out ${
              heroTextVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
                VISI MISI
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

        {/* Simple floating particles - Mobile Friendly */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white/30 rounded-full transition-opacity duration-1000 ${
                heroTextVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                left: `${25 + i * 15}%`,
                top: `${35 + (i % 2) * 15}%`,
                animationDelay: `${i * 300}ms`,
                animation: heroTextVisible ? `float 4s ease-in-out infinite` : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Section - Mobile Optimized */}
      <div className="px-3 sm:px-6 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto">
          {/* Container utama - 1 kotak putih untuk semua content */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 border border-gray-100 transition-all duration-600 ease-out ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            
            {/* Visi Section - Mobile Optimized */}
            <div className={`mb-4 sm:mb-6 transition-all duration-600 ease-out ${
              visiVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h3 className="text-base sm:text-lg font-bold text-gray-800 text-center mb-3 sm:mb-4">Visi</h3>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-3 sm:p-4 border-l-4 border-teal-500">
                <p className="text-gray-700 leading-relaxed text-xs sm:text-sm text-center font-medium">
                  {/* 5. Tampilkan data Visi dari API */}
                  {data?.visi}
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-4 sm:my-6"></div>

            {/* Misi Section - Mobile Optimized */}
            <div className={`transition-all duration-600 ease-out ${
              misiVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h3 className="text-base sm:text-lg font-bold text-gray-800 text-center mb-3 sm:mb-4">Misi</h3>
              
              <div className="space-y-2 sm:space-y-3">
                {/* 6. Gunakan .map() untuk menampilkan semua Misi dari API */}
                {data?.misi.map((misiItem, index) => {
                  const color = misiColors[index % misiColors.length]; // Pilih warna secara berulang
                  return (
                    <div 
                      key={index} 
                      className={`bg-gray-50 rounded-lg p-2.5 sm:p-3 border-l-4 ${color.border} hover:shadow-md transition-all duration-300 hover:scale-[1.01] ${
                        misiVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                      }`}
                      style={{ 
                        transitionDelay: `${index * 100 + 200}ms` 
                      }}
                    >
                      <div className="flex items-start">
                        <span className={`${color.bg} text-white rounded-full w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center text-xs font-bold mr-2 sm:mr-3 flex-shrink-0 shadow-md transition-transform duration-300 hover:scale-110`}>
                          {index + 1}
                        </span>
                        <p className="text-gray-700 leading-relaxed text-xs sm:text-sm">
                          {misiItem}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple CSS untuk animasi basic */}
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

export default VisiMisi;