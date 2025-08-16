import React, { useState, useMemo, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const Galeri = () => {
  // --- STATE ---
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [animatedItems, setAnimatedItems] = useState(new Set());
  const [modalAnimation, setModalAnimation] = useState('');

  // State untuk animasi load halaman (mengikuti pola VisiMisi)
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [galleryContentVisible, setGalleryContentVisible] = useState(false);

  // --- DATA FETCHING (DINAMIS) ---
  const { data: galleries, loading, error } = useFetch('/galleries');
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';
  
  // Efek untuk animasi load halaman (mengikuti pattern VisiMisi)
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Trigger loading dengan delay minimal
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 150);

    // Animasi bertahap yang natural seperti VisiMisi
    const heroTextTimer = setTimeout(() => {
      setHeroTextVisible(true);
    }, 350);

    const heroLineTimer = setTimeout(() => {
      setHeroLineVisible(true);
    }, 650);

    const searchTimer = setTimeout(() => {
      setSearchVisible(true);
    }, 850);

    const galleryTimer = setTimeout(() => {
      setGalleryContentVisible(true);
      // Trigger animasi untuk isVisible (animasi lama)
      setIsVisible(true);
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(searchTimer);
      clearTimeout(galleryTimer);
    };
  }, []);

  // Intersection Observer untuk animasi scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const itemId = entry.target.getAttribute('data-item-id');
            if (itemId) {
              setAnimatedItems(prev => new Set(prev).add(itemId));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const items = document.querySelectorAll('[data-item-id]');
    items.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, [galleries]);

  // --- DATA PROCESSING ---
  const filteredGalleries = useMemo(() => {
    if (!galleries) return [];
    if (!searchTerm) return galleries;
    
    return galleries.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [galleries, searchTerm]);

  // --- HANDLERS ---
  const handleImageClick = (item) => {
    setSelectedImage(item);
    setModalAnimation('animate-in');
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalAnimation('animate-out');
    setTimeout(() => {
      setSelectedImage(null);
      setModalAnimation('');
      // Restore body scroll
      document.body.style.overflow = 'unset';
    }, 300);
  };

  const clearSearch = () => {
    setSearchTerm('');
    // Re-trigger animation for items
    setAnimatedItems(new Set());
    setTimeout(() => {
      const items = document.querySelectorAll('[data-item-id]');
      items.forEach((item, index) => {
        setTimeout(() => {
          const itemId = item.getAttribute('data-item-id');
          setAnimatedItems(prev => new Set(prev).add(itemId));
        }, index * 50);
      });
    }, 100);
  };

  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error) return <p className="text-center my-10 text-red-500">Gagal memuat data galeri.</p>;

  return (
    <>
      <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* Hero Section dengan Background Photo dan Animasi Load (mengikuti pola VisiMisi) */}
        <div className="relative h-40 md:h-48 lg:h-56 overflow-hidden">
          {/* Background Image dengan Scale Animation */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1452587925148-ce544e77e70d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
            }}
          />
          
          {/* Overlay dengan Fade Animation */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-800/60 to-teal-800/70 backdrop-blur-[0.5px]" />
          
          {/* Content dengan Slide Up Animation */}
          <div className="relative z-10 flex items-center justify-center h-full px-6">
            <div className="text-center text-white max-w-4xl mx-auto">
              {/* Title dengan animasi fade in (mengikuti VisiMisi) */}
              <div className={`transition-all duration-800 ease-out ${
                heroTextVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
                  GALERI NAGARI
                </h1>
              </div>

              {/* Line animation (mengikuti VisiMisi) */}
              <div className="relative mt-4 flex justify-center">
                <div 
                  className={`h-1 bg-white transition-all duration-500 ease-out ${
                    heroLineVisible ? 'w-24 opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Simple floating particles (mengikuti pola VisiMisi) */}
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

        {/* Search Section dengan Animasi Load */}
        <div className="px-6 pt-8 pb-4">
          <div className="max-w-7xl mx-auto">
            <div className={`relative max-w-md mx-auto transition-all duration-600 ease-out ${
              searchVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Cari berdasarkan judul atau deskripsi..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 bg-white rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm text-gray-700 placeholder-gray-400 transition-all duration-300 hover:shadow-md focus:shadow-lg"
                />
                {searchTerm && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-all duration-300 hover:rotate-90"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Content dengan Animasi Load */}
        <div className={`px-4 sm:px-6 py-8 sm:py-12 transition-all duration-600 ease-out ${
          galleryContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="max-w-7xl mx-auto">
            {filteredGalleries.length === 0 ? (
              /* No Results State dengan Bounce Animation */
              <div className="text-center py-16">
                <div className="mx-auto h-24 w-24 text-gray-400 mb-6 transform hover:scale-110 transition-transform duration-300">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-full h-full animate-pulse">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Tidak ada galeri yang ditemukan
                </h3>
                <p className="text-gray-500 mb-6">
                  Coba gunakan kata kunci yang berbeda atau hapus filter pencarian
                </p>
                <button
                  onClick={clearSearch}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all duration-300 hover:scale-105 transform active:scale-95"
                >
                  Hapus Pencarian
                </button>
              </div>
            ) : (
              /* Gallery Grid dengan Staggered Animation */
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                {filteredGalleries.map((item, index) => {
                  const isAnimated = animatedItems.has(item.id.toString());
                  
                  return (
                    <div 
                      key={item.id}
                      data-item-id={item.id}
                      className={`bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer transform hover:-translate-y-3 hover:scale-105 ${
                        isAnimated 
                          ? 'translate-y-0 opacity-100 scale-100' 
                          : 'translate-y-8 opacity-0 scale-95'
                      }`}
                      style={{
                        transitionDelay: `${index * 100}ms`
                      }}
                      onClick={() => handleImageClick(item)}
                    >
                      {/* Image Container dengan Advanced Hover Effects */}
                      <div className="relative overflow-hidden h-44 sm:h-48 md:h-52 lg:h-48">
                        <img 
                          src={`${APP_URL}/storage/${item.image_path.replace('public/', '')}`} 
                          alt={item.title} 
                          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-125 group-hover:rotate-2"
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x300?text=Gambar+Tidak+Tersedia';
                          }}
                        />
                        
                        {/* Gradient Overlay dengan Smooth Animation */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                        
                        {/* Hover Content dengan Slide Up Animation */}
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center">
                          <div className="text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                            <div className="text-center">
                              <svg className="w-8 h-8 mx-auto mb-2 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                              </svg>
                              <span className="text-sm font-medium">Lihat Detail</span>
                            </div>
                          </div>
                        </div>

                        {/* Corner Decoration */}
                        <div className="absolute top-2 right-2 w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-0 group-hover:scale-100">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </div>
                      </div>

                      {/* Content dengan Staggered Animation */}
                      <div className="p-4 sm:p-5">
                        <h3 className={`font-bold text-base sm:text-lg text-gray-800 mb-2 line-clamp-2 group-hover:text-teal-600 transition-all duration-300 ${
                          isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                        }`}
                        style={{ transitionDelay: `${index * 100 + 100}ms` }}>
                          {item.title}
                        </h3>
                        
                        <div className={`flex items-center text-xs sm:text-sm text-gray-500 sm:mb-3 transition-all duration-300 ${
                          isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                        }`}
                        style={{ transitionDelay: `${index * 100 + 200}ms` }}>
                          <svg className="w-4 h-4 mr-1 flex-shrink-0 group-hover:text-teal-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z" />
                          </svg>
                          <span className="truncate">
                            {new Date(item.created_at).toLocaleDateString('id-ID', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </span>
                        </div>
                        
                        {/* Deskripsi - hidden di mobile, visible di tablet+ */}
                        <div className="hidden sm:block">
                          <p className={`text-gray-600 text-xs sm:text-sm line-clamp-3 leading-relaxed transition-all duration-300 ${
                            isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                          }`}
                          style={{ transitionDelay: `${index * 100 + 300}ms` }}>
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Accent Line */}
                      <div className="h-1 bg-gradient-to-r from-teal-400 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal dengan Advanced Animations */}
      {selectedImage && (
        <div className={`fixed inset-0 bg-black z-50 flex items-center justify-center p-4 overflow-y-auto transition-all duration-300 ${
          modalAnimation === 'animate-in' ? 'bg-opacity-80' :
          modalAnimation === 'animate-out' ? 'bg-opacity-0' : 'bg-opacity-75'
        }`}>
          <div className={`relative w-full max-w-6xl max-h-full bg-white rounded-lg overflow-hidden my-8 transition-all duration-500 transform ${
            modalAnimation === 'animate-in' ? 'scale-100 opacity-100 translate-y-0' :
            modalAnimation === 'animate-out' ? 'scale-95 opacity-0 translate-y-4' :
            'scale-100 opacity-100 translate-y-0'
          }`}>
            {/* Close Button dengan Hover Animation */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all duration-300 shadow-lg hover:scale-110 hover:rotate-90 transform"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="flex flex-col lg:flex-row">
              {/* Image Section dengan Ken Burns Effect */}
              <div className="lg:w-2/3 relative overflow-hidden">
                <img
                  src={`${APP_URL}/storage/${selectedImage.image_path.replace('public/', '')}`}
                  alt={selectedImage.title}
                  className="w-full h-64 sm:h-80 lg:h-auto lg:max-h-screen object-contain bg-gray-100 transition-transform duration-1000 hover:scale-105"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/800x600?text=Gambar+Tidak+Tersedia';
                  }}
                />
                {/* Image Loading Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer"></div>
              </div>
              
              {/* Content Section dengan Slide Animation */}
              <div className={`lg:w-1/3 p-6 bg-gray-50 lg:max-h-screen lg:overflow-y-auto transition-all duration-700 delay-200 ${
                modalAnimation === 'animate-in' ? 'translate-x-0 opacity-100' :
                modalAnimation === 'animate-out' ? 'translate-x-4 opacity-0' :
                'translate-x-0 opacity-100'
              }`}>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 animate-fade-in">
                  {selectedImage.title}
                </h2>
                <div className="flex items-center text-sm text-gray-600 mb-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
                  <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2z" />
                  </svg>
                  {new Date(selectedImage.published_at).toLocaleDateString('id-ID', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </div>
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base animate-fade-in" style={{ animationDelay: '200ms' }}>
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Elements untuk Visual Appeal */}
      <div className="fixed top-20 left-4 w-2 h-2 bg-teal-400 rounded-full opacity-20 animate-pulse pointer-events-none" />
      <div className="fixed top-40 right-8 w-3 h-3 bg-cyan-400 rounded-full opacity-30 animate-bounce pointer-events-none" style={{ animationDelay: '1s' }} />
      <div className="fixed bottom-20 left-8 w-2 h-2 bg-blue-400 rounded-full opacity-25 animate-ping pointer-events-none" style={{ animationDelay: '2s' }} />

      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        /* Custom Animations */
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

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
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
        
        /* Scrollbar styling for modal */
        .lg\\:overflow-y-auto::-webkit-scrollbar {
          width: 6px;
        }
        .lg\\:overflow-y-auto::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        .lg\\:overflow-y-auto::-webkit-scrollbar-thumb {
          background: #14b8a6;
          border-radius: 3px;
        }
        .lg\\:overflow-y-auto::-webkit-scrollbar-thumb:hover {
          background: #0f766e;
        }
      `}</style>
    </>
  );
};

export default Galeri;