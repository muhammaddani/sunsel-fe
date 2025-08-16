import React, { useState, useMemo, useEffect } from 'react';
import { X, MapPin, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const Wisata = () => {
  // --- STATE ---
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhotoIndexes, setActivePhotoIndexes] = useState({});
  const navigate = useNavigate();
  
  // --- DATA FETCHING (DINAMIS) ---
  const { data: wisataData, loading, error } = useFetch('/posts?type=wisata');
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  // Efek untuk scroll ke atas
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Auto-slide effect untuk thumbnail photos (5 detik)
  useEffect(() => {
    if (!wisataData) return;

    const interval = setInterval(() => {
      setActivePhotoIndexes(prev => {
        const newIndexes = { ...prev };
        
        wisataData.forEach(wisata => {
          const photos = getWisataPhotos(wisata);
          if (photos.length > 1) {
            const currentIndex = prev[wisata.id] || 0;
            newIndexes[wisata.id] = (currentIndex + 1) % photos.length;
          }
        });
        
        return newIndexes;
      });
    }, 5000); // Change photo every 5 seconds

    return () => clearInterval(interval);
  }, [wisataData]);

  // --- DATA PROCESSING (DISESUAIKAN UNTUK DATA API) ---
  const filteredWisata = useMemo(() => {
    if (!wisataData) return [];
    if (!searchQuery.trim()) return wisataData;
    
    return wisataData.filter(wisata =>
      wisata.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wisata.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [wisataData, searchQuery]);

  // --- HELPER FUNCTIONS ---
  // Function untuk mendapatkan semua foto wisata (single + multiple)
  const getWisataPhotos = (wisata) => {
    const photos = [];
    
    // Add single image if exists
    if (wisata.image) {
      photos.push({
        photo_path: wisata.image,
        id: 'single-image'
      });
    }
    
    // Add single photo if exists (alternative field)
    if (wisata.photo && wisata.photo !== wisata.image) {
      photos.push({
        photo_path: wisata.photo,
        id: 'single-photo'
      });
    }
    
    // Add multiple photos if exists
    if (wisata.photos && Array.isArray(wisata.photos)) {
      wisata.photos.forEach(photo => {
        if (photo.photo_path || photo.photo || photo.path) {
          photos.push({
            photo_path: photo.photo_path || photo.photo || photo.path,
            id: photo.id || `photo-${Date.now()}-${Math.random()}`
          });
        }
      });
    }
    
    // Remove duplicates based on photo_path
    const uniquePhotos = photos.filter((photo, index, self) => 
      index === self.findIndex((p) => p.photo_path === photo.photo_path)
    );
    
    return uniquePhotos.filter(photo => photo.photo_path && photo.photo_path.trim());
  };

  // Function untuk mendapatkan URL foto
  const getPhotoUrl = (photoPath) => {
    if (!photoPath) return 'https://via.placeholder.com/800x400/EBF4FA/333333?text=Wisata';
    return photoPath.startsWith('http') ? photoPath : `${APP_URL}/storage/${photoPath}`;
  };

  // Function untuk mendapatkan foto aktif untuk wisata tertentu
  const getActivePhoto = (wisata) => {
    const photos = getWisataPhotos(wisata);
    if (photos.length === 0) return 'https://via.placeholder.com/800x400/EBF4FA/333333?text=Wisata';
    
    const activeIndex = activePhotoIndexes[wisata.id] || 0;
    return getPhotoUrl(photos[activeIndex].photo_path);
  };

  // --- HANDLERS ---
  const openDetail = (wisata) => {
    // Navigate to detail page using the wisata slug
    navigate(`/informasi/wisata/${wisata.slug}`);
  };

  const clearSearch = () => setSearchQuery('');

  // Handle manual navigation untuk foto di thumbnail
  const handlePrevPhoto = (e, wisataId, photos) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (photos.length <= 1) return;
    
    setActivePhotoIndexes(prev => ({
      ...prev,
      [wisataId]: prev[wisataId] > 0 ? prev[wisataId] - 1 : photos.length - 1
    }));
  };

  const handleNextPhoto = (e, wisataId, photos) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (photos.length <= 1) return;
    
    setActivePhotoIndexes(prev => ({
      ...prev,
      [wisataId]: (prev[wisataId] || 0) + 1 >= photos.length ? 0 : (prev[wisataId] || 0) + 1
    }));
  };

  // Helper function untuk gradient random
  const getRandomGradient = (id) => {
    const gradients = [
      'from-teal-500 to-cyan-600',
      'from-emerald-500 to-teal-600',
      'from-blue-500 to-teal-600',
      'from-cyan-500 to-blue-600',
      'from-green-500 to-emerald-600'
    ];
    return gradients[id % gradients.length];
  };
  
  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error) return <p className="text-center my-10 text-red-500">Gagal memuat data wisata.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-40 md:h-48 lg:h-56 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-teal-800/70" />
        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
              WISATA NAGARI SUNDATA SELATAN
            </h1>
            <div className="w-24 h-1 bg-white mx-auto mt-4"></div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="px-4 sm:px-6 pt-6 sm:pt-8 pb-3 sm:pb-4">
        <div className="max-w-6xl mx-auto">
          <div className="relative max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Cari destinasi wisata..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-2.5 sm:py-3 bg-white rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm text-sm sm:text-base text-gray-700 placeholder-gray-400 transition-all duration-300 hover:shadow-md focus:shadow-lg"
                style={{ fontSize: '16px' }} // Prevent zoom on iOS
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-300 hover:scale-110 p-1"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cards Section (Dinamis dengan Slideshow) */}
      <div className="px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto">
          {/* Search Results Info */}
          {searchQuery && (
            <div className="text-center mb-6 sm:mb-8">
              <p className="text-gray-600 text-sm sm:text-base px-4">
                {filteredWisata.length > 0 
                  ? `Menampilkan ${filteredWisata.length} hasil untuk "${searchQuery}"`
                  : `Tidak ada hasil ditemukan untuk "${searchQuery}"`
                }
              </p>
            </div>
          )}
          
          {filteredWisata.length > 0 ? (
            <div>
              {/* Mobile Layout - Single Column with Horizontal Cards (Larger) */}
              <div className="flex flex-col gap-4 sm:hidden">
                {filteredWisata.map((wisata) => {
                  const photos = getWisataPhotos(wisata);
                  const activeIndex = activePhotoIndexes[wisata.id] || 0;
                  
                  return (
                    <div
                      key={wisata.id}
                      className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer active:scale-98 transition-all duration-300"
                      onClick={() => openDetail(wisata)}
                    >
                      <div className="flex h-32">
                        {/* Foto di kiri - lebih besar */}
                        <div className="w-32 h-32 flex-shrink-0 relative overflow-hidden rounded-l-xl">
                          <img 
                            src={getActivePhoto(wisata)} 
                            alt={wisata.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            loading="lazy"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/800x400/EBF4FA/333333?text=Wisata';
                            }}
                          />
                          
                          {/* Photo Dots Indicator - Only show if multiple photos */}
                          {photos.length > 1 && (
                            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                              {photos.map((_, index) => (
                                <div
                                  key={index}
                                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                                    index === activeIndex 
                                      ? 'bg-white scale-110' 
                                      : 'bg-white/60 scale-90'
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                        
                        {/* Konten di kanan */}
                        <div className="flex-1 p-4 min-w-0 flex flex-col justify-between">
                          <div>
                            <h3 className="text-base font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-teal-600 transition-colors duration-300 leading-tight">
                              {wisata.title}
                            </h3>
                            <p className="text-xs text-gray-600 mb-2 line-clamp-2 leading-relaxed">
                              {wisata.content.replace(/<[^>]*>/g, '').substring(0, 80)}...
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-xs text-gray-500">
                              <MapPin className="w-3 h-3 flex-shrink-0 mr-1" />
                              <span className="truncate max-w-24">
                                {wisata.wisata_detail && wisata.wisata_detail.alamat 
                                  ? wisata.wisata_detail.alamat.substring(0, 20) + '...'
                                  : 'Sundata Selatan'
                                }
                              </span>
                            </div>
                            <span className="text-teal-600 group-hover:text-teal-800 text-xs font-medium transition-all duration-300 flex items-center">
                              Selengkapnya <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Layout - Grid */}
              <div className="hidden sm:grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredWisata.map((wisata) => {
                  const photos = getWisataPhotos(wisata);
                  const activeIndex = activePhotoIndexes[wisata.id] || 0;
                  
                  return (
                    <div
                      key={wisata.id}
                      className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer group"
                      onClick={() => openDetail(wisata)}
                    >
                      {/* Photo Section with Slideshow */}
                      <div className="relative overflow-hidden h-56">
                        <img 
                          src={getActivePhoto(wisata)} 
                          alt={wisata.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/800x400/EBF4FA/333333?text=Wisata';
                          }}
                        />
                        
                        {/* Gradient Overlay */}
                        <div className={`absolute top-0 left-0 right-0 h-full bg-gradient-to-b ${getRandomGradient(wisata.id)} opacity-0 group-hover:opacity-20 transition-opacity duration-300`} />
                        
                        {/* Photo Navigation - Show only if multiple photos */}
                        {photos.length > 1 && (
                          <>
                            {/* Previous Button */}
                            <button
                              onClick={(e) => handlePrevPhoto(e, wisata.id, photos)}
                              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-200 opacity-0 group-hover:opacity-100 z-10"
                              aria-label="Foto sebelumnya"
                            >
                              <ChevronLeft className="w-5 h-5" />
                            </button>
                            
                            {/* Next Button */}
                            <button
                              onClick={(e) => handleNextPhoto(e, wisata.id, photos)}
                              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-200 opacity-0 group-hover:opacity-100 z-10"
                              aria-label="Foto selanjutnya"
                            >
                              <ChevronRight className="w-5 h-5" />
                            </button>
                            
                            {/* Photo Dots Indicator */}
                            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
                              {photos.map((_, index) => (
                                <button
                                  key={index}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setActivePhotoIndexes(prev => ({
                                      ...prev,
                                      [wisata.id]: index
                                    }));
                                  }}
                                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                                    index === activeIndex 
                                      ? 'bg-white scale-110 shadow-lg' 
                                      : 'bg-white/60 hover:bg-white/80 scale-90'
                                  }`}
                                  aria-label={`Lihat foto ${index + 1}`}
                                />
                              ))}
                            </div>
                            
                            {/* Auto-slide Progress Bar */}
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                              <div 
                                className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-5000 ease-linear"
                                style={{
                                  width: photos.length > 1 ? `${((activeIndex + 1) / photos.length) * 100}%` : '0%'
                                }}
                              />
                            </div>
                          </>
                        )}
                      </div>
                      
                      {/* Content Section */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-teal-600 transition-colors">
                          {wisata.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                          {wisata.content.length > 100 ? wisata.content.substring(0, 100) + '...' : wisata.content}
                        </p>
                        
                        <div className="flex flex-wrap items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-start text-sm text-gray-500 flex-1 mr-4">
                            <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                            <p className="text-sm leading-relaxed line-clamp-2">
                              {wisata.wisata_detail && wisata.wisata_detail.alamat 
                                ? wisata.wisata_detail.alamat 
                                : 'Nagari Sundata Selatan'
                              }
                            </p>
                          </div>
                          <span className="text-teal-600 group-hover:text-teal-800 text-sm font-medium transition-colors duration-300 group-hover:underline flex items-center mt-2 md:mt-0 flex-shrink-0">
                            Baca Selengkapnya <span className="ml-1">→</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            // No results found message
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Tidak Ada Hasil Ditemukan</h3>
              <p className="text-gray-600 mb-4">Coba gunakan kata kunci yang berbeda</p>
              <button
                onClick={clearSearch}
                className="px-6 py-2 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-colors"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      </div>

      {/* CSS Animations - Mobile Optimized */}
      <style>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          word-wrap: break-word;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          word-wrap: break-word;
        }

        /* Mobile touch optimization */
        @media (max-width: 640px) {
          .group {
            -webkit-tap-highlight-color: rgba(0, 0, 0, 0.1);
            touch-action: manipulation;
          }
          
          .active\\:scale-98:active {
            transform: scale(0.98);
          }
          
          /* Improve button touch targets */
          button {
            min-height: 44px;
            min-width: 44px;
          }

          /* Improve link touch targets */
          div[role="button"], .cursor-pointer {
            touch-action: manipulation;
          }

          /* Ensure content doesn't overflow */
          * {
            word-wrap: break-word;
            overflow-wrap: break-word;
          }

          /* Improve text readability on mobile */
          .line-clamp-2 {
            -webkit-line-clamp: 2;
            line-height: 1.4;
          }
          
          .line-clamp-3 {
            -webkit-line-clamp: 2;
            line-height: 1.4;
          }

          /* Disable hover effects on mobile for better performance */
          .group:hover img {
            transform: none;
          }
          
          .transition-transform {
            will-change: transform;
          }
        }
      `}</style>
    </div>
  );
};

export default Wisata;