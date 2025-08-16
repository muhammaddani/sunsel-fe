import React, { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import useFetch from '../hooks/useFetch'; // Import hook untuk mengambil data
import Spinner from '../components/Spinner'; // Import komponen Spinner

const DeskripsiNagari = () => {
  // State untuk slideshow dan animasi
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  
  // State baru untuk animasi konten
  const [contentVisible, setContentVisible] = useState(false);
  const [imageVisible, setImageVisible] = useState(false);
  const [textContentVisible, setTextContentVisible] = useState(false);
  
  // Mobile touch gesture states
  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);
  const [isSlideTransitioning, setIsSlideTransitioning] = useState(false);
  
  // 1. Ganti useState dengan useFetch untuk mengambil data dari API
  const { data: sejarahData, loading, error } = useFetch('/pages/sejarah-nagari');
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';
  
  // Loading animation yang simple dan smooth dengan mobile optimization
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Add viewport meta for better mobile experience
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes');
    }
    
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

    const imageTimer = setTimeout(() => {
      setImageVisible(true);
    }, 1000);

    const textTimer = setTimeout(() => {
      setTextContentVisible(true);
    }, 1150);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(imageTimer);
      clearTimeout(textTimer);
    };
  }, []);

  // Auto-slide effect untuk photos (6 detik untuk memberikan waktu lebih)
  useEffect(() => {
    if (!sejarahData?.images || sejarahData.images.length <= 1) return;

    const interval = setInterval(() => {
      setActivePhotoIndex(prev => 
        (prev + 1) % sejarahData.images.length
      );
    }, 6000); // 6 detik untuk pengalaman yang lebih nyaman

    return () => clearInterval(interval);
  }, [sejarahData?.images]);

  // Function untuk mendapatkan URL foto aktif
  const getActivePhoto = () => {
    if (!sejarahData?.images || sejarahData.images.length === 0) {
      return 'https://via.placeholder.com/600x400/EBF4FA/333333?text=Foto+Nagari';
    }
    
    const activeImage = sejarahData.images[activePhotoIndex];
    return `${APP_URL}/storage/${activeImage.image_path.replace('public/', '')}`;
  };

  // Mobile touch gesture handlers
  const handleTouchStart = (e) => {
    if (!sejarahData?.images || sejarahData.images.length <= 1) return;
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!sejarahData?.images || sejarahData.images.length <= 1) return;
    setTouchEndX(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!sejarahData?.images || sejarahData.images.length <= 1 || isSlideTransitioning) return;
    
    const minSwipeDistance = 50;
    const swipeDistance = touchStartX - touchEndX;
    
    if (Math.abs(swipeDistance) > minSwipeDistance) {
      setIsSlideTransitioning(true);
      
      if (swipeDistance > 0) {
        // Swipe left - next image
        setActivePhotoIndex(prev => (prev + 1) % sejarahData.images.length);
      } else {
        // Swipe right - previous image
        setActivePhotoIndex(prev => 
          prev === 0 ? sejarahData.images.length - 1 : prev - 1
        );
      }
      
      // Reset transition state after animation
      setTimeout(() => setIsSlideTransitioning(false), 300);
    }
  };

  // 2. Tampilkan Spinner saat loading atau pesan error jika gagal dengan Mobile-Friendly Design
  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <Spinner />
        <p className="mt-4 text-sm sm:text-base text-gray-600">Memuat deskripsi nagari...</p>
      </div>
    </div>
  );
  
  if (error || !sejarahData) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <Camera className="w-8 h-8 sm:w-10 sm:h-10 text-red-500" />
          </div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Gagal Memuat Data</h2>
          <p className="text-sm sm:text-base text-red-600 mb-4">Tidak dapat memuat data deskripsi nagari saat ini.</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg text-sm font-medium transition-colors duration-200"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section - Enhanced for Mobile */}
      <div className="relative h-48 sm:h-52 md:h-56 lg:h-64 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2070&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/75 via-blue-800/65 to-teal-800/75 backdrop-blur-[0.5px]" />
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Simple title fade in - Optimized for Mobile */}
            <div className={`transition-all duration-800 ease-out ${
              heroTextVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
                DESKRIPSI NAGARI
              </h1>
            </div>

            {/* Simple line animation - Better spacing for mobile */}
            <div className="relative mt-3 sm:mt-4 flex justify-center">
              <div 
                className={`h-1 bg-white transition-all duration-500 ease-out ${
                  heroLineVisible ? 'w-20 sm:w-24 opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Simple floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-white/30 rounded-full transition-opacity duration-1000 ${
                heroTextVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                left: `${20 + i * 10}%`,
                top: `${30 + (i % 2) * 20}%`,
                animationDelay: `${i * 200}ms`,
                animation: heroTextVisible ? `float 3s ease-in-out infinite` : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Section dengan Mobile-First Design */}
      <div className="px-3 sm:px-4 md:px-6 py-8 sm:py-10 md:py-12">
        <div className="max-w-7xl mx-auto">
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-600 ease-out ${
            contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            
            {/* Layout Grid dengan Mobile Responsive Design */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              
              {/* Mobile-Optimized Image Section */}
              <div className={`relative order-1 lg:order-1 transition-all duration-700 ease-out ${
                imageVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
              }`}>
                {sejarahData.images && sejarahData.images.length > 0 ? (
                  <div 
                    className="relative overflow-hidden h-56 sm:h-64 md:h-80 lg:h-full lg:min-h-[450px] group"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                  >
                    <img 
                      src={getActivePhoto()}
                      alt={sejarahData.images[activePhotoIndex]?.caption || sejarahData.title || 'Deskripsi Nagari - Foto'}
                      className={`w-full h-full object-cover group-hover:scale-105 transition-all duration-500 select-none ${
                        isSlideTransitioning ? 'scale-105' : ''
                      }`}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/600x400/EBF4FA/333333?text=Foto+Nagari';
                      }}
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                    />
                    
                    {/* Simple overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-cyan-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    
                    
                    {/* Mobile-Friendly Controls */}
                    {sejarahData.images.length > 1 && (
                      <>
                        {/* Mobile Navigation Arrows */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (!isSlideTransitioning) {
                              setIsSlideTransitioning(true);
                              setActivePhotoIndex(prev => 
                                prev === 0 ? sejarahData.images.length - 1 : prev - 1
                              );
                              setTimeout(() => setIsSlideTransitioning(false), 300);
                            }
                          }}
                          className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full p-2 sm:p-3 text-white transition-all duration-300 touch-manipulation active:scale-95"
                          style={{ minWidth: '44px', minHeight: '44px' }}
                          aria-label="Foto sebelumnya"
                        >
                          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                        
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            if (!isSlideTransitioning) {
                              setIsSlideTransitioning(true);
                              setActivePhotoIndex(prev => (prev + 1) % sejarahData.images.length);
                              setTimeout(() => setIsSlideTransitioning(false), 300);
                            }
                          }}
                          className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-full p-2 sm:p-3 text-white transition-all duration-300 touch-manipulation active:scale-95"
                          style={{ minWidth: '44px', minHeight: '44px' }}
                          aria-label="Foto selanjutnya"
                        >
                          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                        
                        {/* Enhanced Mobile Photo Dots dengan Touch-Friendly Size */}
                        <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3 p-2 sm:p-3 rounded-full bg-black/30 backdrop-blur-md">
                          {sejarahData.images.map((_, index) => (
                            <button
                              key={index}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setActivePhotoIndex(index);
                              }}
                              className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-125 touch-manipulation ${
                                index === activePhotoIndex 
                                  ? 'bg-white scale-110 shadow-lg shadow-white/50' 
                                  : 'bg-white/50 hover:bg-white/80 scale-90'
                              }`}
                              style={{ minWidth: '12px', minHeight: '12px' }} // Ensure minimum touch target
                              aria-label={`Lihat foto ${index + 1}`}
                            />
                          ))}
                        </div>
                        
                        {/* Mobile-Optimized Progress Bar */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 sm:h-1.5 bg-black/10 backdrop-blur-sm">
                          <div 
                            className="h-full bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 transition-all duration-[6000ms] ease-linear relative overflow-hidden"
                            style={{
                              width: `${((activePhotoIndex + 1) / sejarahData.images.length) * 100}%`
                            }}
                          >
                            {/* Glow effect pada progress bar */}
                            <div className="absolute inset-0 bg-gradient-to-r from-teal-300 to-cyan-300 opacity-50 blur-sm" />
                          </div>
                        </div>
                        
                        {/* Mobile Swipe Indicators */}
                        <div className="absolute top-4 right-4 text-white/70 text-xs sm:text-sm bg-black/20 backdrop-blur-sm rounded-full px-2 py-1">
                          {activePhotoIndex + 1}/{sejarahData.images.length}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  /* Enhanced Mobile Placeholder */
                  <div className="h-56 sm:h-64 md:h-80 lg:h-full lg:min-h-[450px] bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 flex items-center justify-center">
                    <div className="text-center text-gray-400 transform hover:scale-105 transition-transform duration-300 px-4">
                      <Camera className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4 opacity-50" />
                      <p className="text-sm sm:text-base font-medium">Foto tidak tersedia</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile-First Text Content */}
              <div className="p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-2">
                {/* Mobile-Optimized Title */}
                <div className={`mb-4 sm:mb-6 transition-all duration-600 ease-out ${
                  textContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-2 leading-tight">
                    {sejarahData.title || 'DPMPTSP Kota Padang'}
                  </h2>
                  <div className={`h-1 bg-red-500 mb-4 sm:mb-6 transition-all duration-500 ease-out ${
                    textContentVisible ? 'w-10 sm:w-12 opacity-100' : 'w-0 opacity-0'
                  }`}></div>
                </div>

                {/* Mobile-Friendly Content */}
                <div className={`prose prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-700 leading-relaxed mb-4 sm:mb-6 transition-all duration-700 ease-out ${
                  textContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`} style={{ transitionDelay: '200ms' }}>
                  <div className="whitespace-pre-wrap text-justify break-words hyphens-auto" style={{ wordBreak: 'break-word' }}>
                    {sejarahData.content}
                  </div>
                </div>

                {/* Mobile Gallery Info */}
                {sejarahData.images && sejarahData.images.length > 0 && (
                  <div className={`pt-4 sm:pt-6 border-t border-gray-200 transition-all duration-600 ease-out ${
                    textContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`} style={{ transitionDelay: '400ms' }}>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
                      <Camera className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span>Galeri dengan {sejarahData.images.length} foto</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced CSS untuk Mobile Experience */}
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
        
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateX(-50%) translateY(-50%) scale(0.9); }
          20% { opacity: 1; transform: translateX(-50%) translateY(-50%) scale(1); }
          80% { opacity: 1; transform: translateX(-50%) translateY(-50%) scale(1); }
          100% { opacity: 0; transform: translateX(-50%) translateY(-50%) scale(0.9); }
        }
        
        /* Mobile-specific optimizations */
        @media (max-width: 640px) {
          .prose {
            font-size: 14px;
            line-height: 1.6;
          }
          
          .prose p {
            margin-bottom: 0.75rem;
          }
        }
        
        /* Improve touch targets for mobile */
        @media (pointer: coarse) {
          button {
            min-height: 44px;
            min-width: 44px;
          }
        }
        
        /* Smooth scrolling for mobile */
        html {
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
        }
        
        /* Prevent zoom on input focus (mobile) */
        @media screen and (max-width: 767px) {
          input, select, textarea {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default DeskripsiNagari;