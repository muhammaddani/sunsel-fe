import React, { useState, useEffect, useRef } from 'react';

const PetaLokasi = () => {
  // State untuk animasi
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [mapCardVisible, setMapCardVisible] = useState(false);
  const [boundaryInfoVisible, setBoundaryInfoVisible] = useState(false);
  
  // State untuk zoom interaktif
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  
  const mapContainerRef = useRef(null);
  
  // Detect mobile device
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  // Zoom functions
  const zoomIn = () => {
    setZoomLevel(prev => Math.min(prev + (isMobile ? 0.25 : 0.5), isMobile ? 2 : 3));
  };
  
  const zoomOut = () => {
    setZoomLevel(prev => Math.max(prev - (isMobile ? 0.25 : 0.5), 1));
  };
  
  const resetZoom = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };
  
  // Touch handlers for mobile
  const handleTouchStart = (e) => {
    if (e.touches.length === 1 && zoomLevel > 1) {
      setIsPanning(true);
      const touch = e.touches[0];
      setPanStart({
        x: touch.clientX - panOffset.x,
        y: touch.clientY - panOffset.y
      });
    }
  };
  
  const handleTouchMove = (e) => {
    e.preventDefault();
    if (e.touches.length === 1 && isPanning && zoomLevel > 1) {
      const touch = e.touches[0];
      setPanOffset({
        x: touch.clientX - panStart.x,
        y: touch.clientY - panStart.y
      });
    }
  };
  
  const handleTouchEnd = () => {
    setIsPanning(false);
  };
  
  // Mouse handlers for desktop
  const handleMouseDown = (e) => {
    if (zoomLevel > 1 && !isMobile) {
      setIsPanning(true);
      setPanStart({
        x: e.clientX - panOffset.x,
        y: e.clientY - panOffset.y
      });
    }
  };
  
  const handleMouseMove = (e) => {
    if (!isPanning || zoomLevel <= 1 || isMobile) return;
    
    setPanOffset({
      x: e.clientX - panStart.x,
      y: e.clientY - panStart.y
    });
  };
  
  const handleMouseUp = () => {
    setIsPanning(false);
  };

  // Loading animation yang simple dan smooth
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

    const mapCardTimer = setTimeout(() => {
      setMapCardVisible(true);
    }, 1050);

    const boundaryInfoTimer = setTimeout(() => {
      setBoundaryInfoVisible(true);
    }, 1250);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(mapCardTimer);
      clearTimeout(boundaryInfoTimer);
    };
  }, []);

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section dengan Background Photo - Responsif */}
      <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 xl:h-64 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80')"
          }}
        />
        
        {/* Overlay untuk membuat teks lebih terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-teal-800/70" />
        
        {/* Content di atas background - Responsif */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            <h1 className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 transition-all duration-700 ease-out ${
              heroTextVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              PETA NAGARI
            </h1>
            <div className={`h-0.5 sm:h-1 w-16 sm:w-20 md:w-24 bg-white mx-auto transition-all duration-700 ease-out ${
              heroLineVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
            }`} />
          </div>
        </div>
      </div>

      {/* Content Section - dengan spacing yang tepat dan responsif */}
      <div className="px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
        <div className="max-w-7xl mx-auto">
          <div className={`transition-all duration-700 ease-out ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Peta Administratif Nagari */}
            <div className={`bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 md:p-8 border border-gray-100 transition-all duration-700 ease-out ${
              mapCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-6 border-l-4 border-teal-500">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800">
                  Peta Administratif Nagari
                </h2>
                
                {/* Layout Grid untuk Peta dan Batas Wilayah - Responsif */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
                  {/* Peta Administratif */}
                  <div className="xl:col-span-2">
                    <div className="w-full bg-gray-100 rounded-lg overflow-hidden border-2 border-gray-200 transition-all duration-300 hover:border-teal-300 hover:shadow-xl group relative">
                      
                      {/* Zoom Controls - Responsif */}
                      <div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-20 flex flex-col gap-1 sm:gap-2 bg-white/90 backdrop-blur-sm rounded-lg p-1 sm:p-2 shadow-lg">
                        <button
                          onClick={zoomIn}
                          disabled={zoomLevel >= (isMobile ? 2 : 3)}
                          className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-teal-600 text-white rounded-md hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 text-xs sm:text-sm"
                          title="Zoom In"
                        >
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                        <button
                          onClick={zoomOut}
                          disabled={zoomLevel <= 1}
                          className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-teal-600 text-white rounded-md hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 text-xs sm:text-sm"
                          title="Zoom Out"
                        >
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <button
                          onClick={resetZoom}
                          className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors duration-200 text-xs sm:text-sm"
                          title="Reset Zoom"
                        >
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </button>
                      </div>

                      {/* Zoom Level Indicator - Responsif */}
                      <div className="absolute top-2 sm:top-4 right-2 sm:right-4 z-20 bg-black/70 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                          {Math.round(zoomLevel * 100)}%
                        </div>
                      </div>
                      
                      {/* Container untuk peta yang bisa di-zoom dan pan */}
                      <div 
                        ref={mapContainerRef}
                        className={`relative w-full h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] overflow-hidden bg-white ${
                          zoomLevel > 1 ? 'cursor-move' : 'cursor-default'
                        } touch-pan-x touch-pan-y`}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        style={{ touchAction: zoomLevel > 1 ? 'none' : 'auto' }}
                      >
                        <img 
                          src="peta.jpg" 
                          alt="Peta Administratif Nagari Sundata Selatan" 
                          className="w-full h-full object-contain object-center transition-all duration-300 hover:brightness-105 select-none"
                          style={{ 
                            transform: `scale(${zoomLevel}) translate(${panOffset.x / zoomLevel}px, ${panOffset.y / zoomLevel}px)`,
                            transformOrigin: 'center center',
                            userSelect: 'none',
                            pointerEvents: 'none'
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.nextElementSibling.style.display = 'flex';
                          }}
                          draggable={false}
                        />
                        
                        {/* Pan instruction overlay - Responsif */}
                        {zoomLevel > 1 && (
                          <div className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium z-10">
                            <div className="flex items-center gap-1 sm:gap-2">
                              <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l4-4 4 4m-4-4v12m-4-8l4-4 4 4" />
                              </svg>
                              <span className="hidden xs:inline">
                                {isMobile ? 'Geser untuk menggeser peta' : 'Drag untuk menggeser peta'}
                              </span>
                              <span className="xs:hidden">Geser peta</span>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      {/* Fallback content jika gambar gagal load - Responsif */}
                      <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] bg-gray-200 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center transition-all duration-300 hover:border-teal-300 hover:bg-gray-100 group" style={{display: 'none'}}>
                        <div className="text-center transition-all duration-300 group-hover:scale-105 px-4">
                          <svg className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-teal-400 mx-auto mb-2 sm:mb-3 transition-all duration-300 group-hover:text-teal-500 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m-6 3l6-3" />
                          </svg>
                          <p className="text-gray-600 font-medium transition-colors duration-300 group-hover:text-gray-700 text-sm sm:text-base">
                            Peta Administratif Nagari Sundata Selatan
                          </p>
                          <p className="text-gray-400 text-xs sm:text-sm transition-colors duration-300 group-hover:text-gray-500">
                            Gambar peta tidak dapat dimuat
                          </p>
                        </div>
                      </div>
                      
                      {/* Map info overlay - Responsif */}
                      <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 sm:px-4 py-1 sm:py-2 shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100">
                        <p className="text-xs sm:text-sm font-semibold text-gray-800">Peta Administratif</p>
                        <p className="text-xs text-gray-600 hidden sm:block">Nagari Sundata Selatan</p>
                      </div>
                    </div>
                  </div>

                  {/* Informasi Batas Wilayah - Responsif */}
                  <div className={`bg-white rounded-xl p-3 sm:p-4 shadow-lg transition-all duration-700 ease-out transform hover:shadow-xl ${
                    boundaryInfoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}>
                    <h3 className="font-bold text-center mb-3 sm:mb-4 text-gray-800 text-sm sm:text-base transition-colors duration-300 hover:text-teal-600">
                      Batas Wilayah
                    </h3>
                    <div className="text-gray-700 space-y-2">
                      {[
                        { direction: 'Utara', neighbor: 'Nagari Sundata Utara' },
                        { direction: 'Selatan', neighbor: 'Nagari Jambak & Nagari Aia Manggih Selatan' },
                        { direction: 'Timur', neighbor: 'Nagari Aia Manggih Utara & Nagari Aia Mangghi' },
                        { direction: 'Barat', neighbor: 'Nagari Aia Mangghi Barat' }
                      ].map((boundary, index) => (
                        <div 
                          key={boundary.direction}
                          className={`py-1.5 sm:py-2 border-b border-gray-100 transition-all duration-500 ease-out hover:bg-teal-50 hover:px-1 sm:hover:px-2 hover:rounded-lg ${
                            boundaryInfoVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                          }`}
                          style={{ 
                            transitionDelay: `${index * 100 + 200}ms` 
                          }}
                        >
                          <div className="text-xs sm:text-sm font-semibold text-teal-600 transition-colors duration-300 hover:text-teal-700 mb-1">
                            {boundary.direction}:
                          </div>
                          <div className="text-xs text-gray-600 transition-colors duration-300 hover:text-gray-800 leading-relaxed">
                            {boundary.neighbor}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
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

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Custom breakpoint untuk extra small screens */
        @media (min-width: 475px) {
          .xs\:inline {
            display: inline;
          }
          .xs\:hidden {
            display: none;
          }
        }

        /* Optimisasi untuk very small screens */
        @media (max-width: 320px) {
          .text-xs {
            font-size: 0.6875rem;
          }
        }

        /* Touch-friendly improvements untuk mobile */
        @media (hover: none) and (pointer: coarse) {
          .hover\:shadow-xl:hover {
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          }
        }
      `}</style>
    </div>
  );
};

export default PetaLokasi;