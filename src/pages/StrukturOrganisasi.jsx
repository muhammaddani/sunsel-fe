import React, { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const StrukturOrganisasi = () => {
  // State untuk animasi yang diperluas seperti di Berita dan VisiMisi
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [chartVisible, setChartVisible] = useState(false);
  const [staffVisible, setStaffVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);

  // Ambil data bagan organisasi
  const { data: chartData, loading: loadingChart } = useFetch('/struktur-organisasi');
  // Ambil data perangkat nagari (staff)
  const { data: staffData, loading: loadingStaff } = useFetch('/staff');

  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  // Loading animation yang mengikuti pola VisiMisi
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Trigger loading dengan delay minimal
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 150);

    // Animasi bertahap yang natural seperti di VisiMisi
    const heroTextTimer = setTimeout(() => {
      setHeroTextVisible(true);
    }, 350);

    const heroLineTimer = setTimeout(() => {
      setHeroLineVisible(true);
    }, 650);

    const contentTimer = setTimeout(() => {
      setContentVisible(true);
    }, 850);

    const chartTimer = setTimeout(() => {
      setChartVisible(true);
    }, 1000);

    const staffTimer = setTimeout(() => {
      setStaffVisible(true);
    }, 1150);

    const cardsTimer = setTimeout(() => {
      setCardsVisible(true);
    }, 1300);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(chartTimer);
      clearTimeout(staffTimer);
      clearTimeout(cardsTimer);
    };
  }, []);

  if (loadingChart || loadingStaff) return <Spinner />;

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section dengan Background Photo - Mobile Optimized */}
      <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
        {/* Background Image dengan hover effect */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1559223607-b4d0555ae227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        
        {/* Overlay dengan backdrop blur */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-800/60 to-teal-800/70 backdrop-blur-[0.5px]" />
        
        {/* Content di atas background */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Animated title - Mobile Responsive */}
            <div className={`transition-all duration-800 ease-out ${
              heroTextVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
                STRUKTUR ORGANISASI
              </h1>
            </div>

            {/* Animated line - Mobile Responsive */}
            <div className="relative mt-2 sm:mt-4 flex justify-center">
              <div 
                className={`h-0.5 sm:h-1 bg-white transition-all duration-500 ease-out ${
                  heroLineVisible ? 'w-16 sm:w-24 opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Simple floating particles - Mobile Optimized */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Reduced particles for mobile performance */}
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-0.5 h-0.5 sm:w-1 sm:h-1 bg-white/30 rounded-full transition-opacity duration-1000 ${
                heroTextVisible ? 'opacity-100' : 'opacity-0'
              } hidden sm:block`}
              style={{
                left: `${25 + i * 15}%`,
                top: `${35 + (i % 2) * 15}%`,
                animationDelay: `${i * 300}ms`,
                animation: heroTextVisible ? `float 4s ease-in-out infinite` : 'none'
              }}
            />
          ))}
          
          {/* Hide large particles on mobile completely */}
          {[...Array(2)].map((_, i) => (
            <div
              key={`large-${i}`}
              className={`absolute w-1 h-1 sm:w-2 sm:h-2 bg-white/20 rounded-full transition-opacity duration-1000 ${
                heroTextVisible ? 'opacity-100' : 'opacity-0'
              } hidden md:block`}
              style={{
                left: `${30 + i * 25}%`,
                top: `${45 + (i % 2) * 10}%`,
                animationDelay: `${(i + 2) * 400}ms`,
                animation: heroTextVisible ? `float 5s ease-in-out infinite` : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Section - Mobile Optimized */}
      <div className="px-3 sm:px-6 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          {/* Struktur Organisasi Chart Section - Mobile Responsive */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-8 mb-6 sm:mb-8 border border-gray-100 transition-all duration-600 ease-out ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className={`transition-all duration-700 ease-out ${
              chartVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg sm:rounded-xl p-3 sm:p-6 border-l-4 border-teal-500 mb-4 sm:mb-6">
                {/* Judul untuk Bagan Struktur Organisasi - Mobile Responsive */}
                <div className="text-center mb-4 sm:mb-6">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2 sm:mb-4 leading-tight">
                    Bagan Struktur Organisasi
                  </h2>
                </div>

                <div className="flex justify-center">
                  {chartData?.image_path ? (
                    <div className="w-full max-w-6xl">
                      <img 
                        src={`${APP_URL}/storage/${chartData.image_path.replace('public/', '')}`} 
                        alt="Bagan Struktur Organisasi"
                        className="w-full h-auto object-contain border rounded-lg sm:rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] max-h-[300px] sm:max-h-[500px] lg:max-h-[700px]"
                        style={{ 
                          aspectRatio: 'auto',
                          maxWidth: '100%',
                          height: 'auto'
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-full max-w-6xl h-48 sm:h-64 lg:h-96 bg-white rounded-lg sm:rounded-xl border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-gray-400 transition-colors duration-300">
                      <p className="text-gray-500 text-xs sm:text-sm lg:text-base text-center px-4">Gambar bagan belum di-upload.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Perangkat Nagari Section - Mobile Optimized */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-8 border border-gray-100 transition-all duration-600 ease-out ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '200ms' }}>
            <div className={`transition-all duration-700 ease-out ${
              staffVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 text-center mb-6 sm:mb-8 leading-tight">
                Perangkat Nagari Sundata Selatan
              </h2>
              
              {/* Grid Cards - Mobile Optimized dengan ukuran lebih kecil */}
              <div className={`grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-4 lg:gap-6 transition-all duration-700 ease-out ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {staffData?.map((perangkat, index) => (
                  <div 
                    key={perangkat.id} 
                    className={`bg-white rounded-md sm:rounded-lg lg:rounded-xl shadow-sm sm:shadow-md lg:shadow-lg border border-gray-100 overflow-hidden hover:shadow-lg sm:hover:shadow-xl hover:-translate-y-0.5 sm:hover:-translate-y-1 transition-all duration-300 transform ${
                      cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ 
                      animationDelay: `${300 + index * 100}ms`, // Stagger effect untuk setiap card
                      animation: cardsVisible ? `fadeInUp 0.6s ease-out forwards` : 'none'
                    }}
                  >
                    <div className="relative group overflow-hidden rounded-t-md sm:rounded-t-lg lg:rounded-t-xl">
                      <div className="aspect-[3/4] w-full overflow-hidden">
                        <img 
                          src={perangkat.photo ? `${APP_URL}/storage/${perangkat.photo.replace('public/','')}` : `https://via.placeholder.com/120x160/A9A9A9/FFFFFF?text=${perangkat.name.split(' ').map(n => n[0]).join('')}`} 
                          alt={perangkat.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          style={{ aspectRatio: '3/4' }}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-1 xs:p-1.5 sm:p-3 lg:p-4">
                      <h3 className="font-medium sm:font-semibold text-gray-800 text-xs xs:text-xs sm:text-base mb-1 text-center group-hover:text-teal-600 transition-colors duration-300 leading-tight line-clamp-2">
                        {perangkat.name}
                      </h3>
                      <div className="text-center">
                        <span className="inline-block bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-1 xs:px-1 sm:px-2 lg:px-3 py-0.5 sm:py-1 rounded-full text-xs xs:text-xs sm:text-xs lg:text-xs font-medium hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 line-clamp-1">
                          {perangkat.position}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optimized CSS untuk animasi - Mobile Performance Enhanced */}
      <style>{`
        /* Add support for extra small screens */
        @media (min-width: 400px) {
          .xs\\:text-xs {
            font-size: 0.75rem;
            line-height: 1rem;
          }
          .xs\\:p-1\\.5 {
            padding: 0.375rem;
          }
          .xs\\:px-1 {
            padding-left: 0.25rem;
            padding-right: 0.25rem;
          }
        }

        /* Line clamp utilities */
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }
        
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }

        /* Ensure consistent 3:4 aspect ratio for all staff photos */
        .aspect-\\[3\\/4\\] {
          aspect-ratio: 3/4;
        }

        /* Force aspect ratio on all screen sizes */
        .aspect-\\[3\\/4\\] img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          aspect-ratio: 3/4;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-6px);
            opacity: 0.6;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Enhanced mobile performance optimizations */
        @media (max-width: 640px) {
          /* Disable heavy animations on mobile */
          .group:hover img {
            transform: none !important;
          }
          
          /* Reduce animation complexity */
          .hover\\:scale-105:hover {
            transform: scale(1.02) !important;
          }
          
          /* Optimize structure chart image for mobile */
          .hover\\:scale-\\[1\\.02\\]:hover {
            transform: scale(1.01) !important;
          }
          
          /* Ensure 3:4 aspect ratio on mobile */
          .aspect-\\[3\\/4\\] {
            aspect-ratio: 3/4 !important;
          }
          
          /* Force consistent image sizing on mobile */
          .aspect-\\[3\\/4\\] img {
            width: 100% !important;
            height: 100% !important;
            object-fit: cover !important;
            aspect-ratio: 3/4 !important;
          }
          
          /* Disable floating particles completely on small mobile */
          .absolute.w-0\\.5,
          .absolute.w-1 {
            animation: none !important;
            opacity: 0 !important;
          }

          /* Mobile-specific optimizations for cards */
          .grid {
            gap: 0.5rem !important;
          }
          
          /* Optimize card shadows for mobile */
          .shadow-sm {
            box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
          }
          
          .hover\\:shadow-lg:hover {
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
          }

          /* Structure chart image mobile optimization */
          .max-h-\\[300px\\] {
            max-height: 250px !important;
          }
        }

        /* Extra small mobile optimizations */
        @media (max-width: 400px) {
          .grid {
            gap: 0.25rem !important;
          }
          
          .p-1 {
            padding: 0.25rem !important;
          }
          
          .text-xs {
            font-size: 0.625rem !important;
            line-height: 0.875rem !important;
          }
          
          .px-1 {
            padding-left: 0.25rem !important;
            padding-right: 0.25rem !important;
          }
          
          .py-0\\.5 {
            padding-top: 0.125rem !important;
            padding-bottom: 0.125rem !important;
          }

          /* Extra small screen structure chart optimization */
          .max-h-\\[300px\\] {
            max-height: 200px !important;
          }

          /* Make structure chart more readable on very small screens */
          .border.rounded-lg {
            border-radius: 0.5rem !important;
          }

          /* Ensure 3:4 aspect ratio even on very small screens */
          .aspect-\\[3\\/4\\] {
            aspect-ratio: 3/4 !important;
            min-height: 80px;
          }
          
          .aspect-\\[3\\/4\\] img {
            aspect-ratio: 3/4 !important;
            object-fit: cover !important;
          }
        }

        /* Tablet optimizations */
        @media (max-width: 768px) {
          .absolute.w-2.h-2 {
            display: none;
          }
        }

        /* Optimize touch interactions */
        @media (hover: none) {
          .hover\\:shadow-xl:hover {
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
          }
          
          .hover\\:shadow-lg:hover {
            box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
          }
          
          /* Disable hover effects on touch devices */
          .group:hover .group-hover\\:scale-105 {
            transform: none !important;
          }
          
          .hover\\:-translate-y-0\\.5:hover,
          .hover\\:-translate-y-1:hover {
            transform: none !important;
          }

          /* Disable structure chart hover effect on touch devices */
          .hover\\:scale-\\[1\\.02\\]:hover {
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default StrukturOrganisasi;