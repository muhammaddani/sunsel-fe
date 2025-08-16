import React, { useState, useMemo, useEffect } from 'react';
import { X, Search, ArrowLeft, Share2, Calendar, Clock, Download, Paperclip } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';

const Berita = () => {
  // --- STATE ---
  const [currentView, setCurrentView] = useState('list');
  const [selectedBerita, setSelectedBerita] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // State untuk animasi
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);
  const [cardsVisible, setCardsVisible] = useState(false);
  
  // State untuk mobile touch optimization
  const [isMobile, setIsMobile] = useState(false);

  // --- DATA FETCHING (DINAMIS) ---
  const { data: beritaData, loading, error } = useFetch('/posts?type=berita');
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  // Loading animation yang simple dan smooth
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Detect mobile device
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Trigger loading dengan delay minimal
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 150);

    // Animasi bertahap yang natural - mobile optimized
    const heroTextTimer = setTimeout(() => {
      setHeroTextVisible(true);
    }, isMobile ? 250 : 350);

    const heroLineTimer = setTimeout(() => {
      setHeroLineVisible(true);
    }, isMobile ? 450 : 650);

    const contentTimer = setTimeout(() => {
      setContentVisible(true);
    }, isMobile ? 650 : 850);

    const searchTimer = setTimeout(() => {
      setSearchVisible(true);
    }, isMobile ? 850 : 1050);

    const cardsTimer = setTimeout(() => {
      setCardsVisible(true);
    }, isMobile ? 1050 : 1250);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(searchTimer);
      clearTimeout(cardsTimer);
      window.removeEventListener('resize', checkMobile);
    };
  }, [isMobile]);

  // Efek untuk scroll ke atas
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedBerita]);

  // --- DATA PROCESSING (DISESUAIKAN UNTUK DATA API) ---
  const filteredBerita = useMemo(() => {
    if (!beritaData) return [];
    if (!searchQuery.trim()) return beritaData;
    
    return beritaData.filter(berita =>
      berita.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      berita.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [beritaData, searchQuery]);

  // --- HANDLERS ---
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  const formatTime = (dateString) => new Date(dateString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  const handleBeritaClick = (berita) => {
    setSelectedBerita(berita);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedBerita(null);
  };

  const clearSearch = () => setSearchQuery('');

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: selectedBerita.title,
        text: selectedBerita.content.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link berhasil disalin!');
    }
  };

  // Mobile-specific handlers
  const handleTouchStart = (e) => {
    // Prevent double-tap zoom on mobile
    if (isMobile) {
      e.currentTarget.style.transform = 'scale(0.98)';
    }
  };

  const handleTouchEnd = (e) => {
    if (isMobile) {
      setTimeout(() => {
        e.currentTarget.style.transform = '';
      }, 150);
    }
  };

  // Helper functions untuk file
  const getFileExtension = (filename) => filename.split('.').pop().toLowerCase();
  const getFileIcon = (extension) => {
      const iconClass = "w-5 h-5";
      switch (extension) {
          case 'pdf': return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M8.267 14.68c-.184 0-.308.018-.372.036v1.178c.076.018.171.023.302.023.479 0 .774-.242.774-.651 0-.366-.254-.586-.704-.586zm3.487.012c-.2 0-.33.018-.407.036v2.61c.077.018.201.018.313.018.817.006 1.349-.444 1.349-1.396.006-.83-.479-1.268-1.255-1.268z"/><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM9.498 16.19c-.309.29-.765.42-1.296.42a2.23 2.23 0 0 1-.308-.018v1.426H7v-3.936A7.558 7.558 0 0 1 8.219 14c.557 0 .953.106 1.22.319.254.202.426.533.426.923-.001.392-.131.723-.367.948zm3.807 1.355c-.42.349-1.059.515-1.84.515-.468 0-.799-.03-1.024-.06v-3.917A7.947 7.947 0 0 1 11.66 14c.757 0 1.249.136 1.633.426.415.308.675.799.675 1.504 0 .763-.279 1.29-.663 1.615zM17 14.77h-1.532v.911H16.9v.734h-1.432v1.604h-.906V14.03H17v.74zM14 9h-1V4l5 5h-4z"/></svg>;
          case 'doc': case 'docx': return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM16.5 18L15 15h-2l-1.5 3H10l3-6h2l3 6h-1.5zM14 9h-1V4l5 5h-4z"/></svg>;
          case 'xls': case 'xlsx': return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM15.5 16L13 18.5L10.5 16L13 13.5L15.5 16zM14 9h-1V4l5 5h-4z"/></svg>;
          case 'zip': case 'rar': return <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM10 17H8v-2h2v2zm0-3H8v-2h2v2zm0-3H8V9h2v2zm0-3H8V6h2v2zm2 9h-2v-2h2v2zm0-3h-2v-2h2v2zm0-3h-2V9h2v2zm0-3h-2V6h2v2zM14 9h-1V4l5 5h-4z"/></svg>;
          default: return <Paperclip className="w-4 h-4" />;
      }
  };
  const formatFileSize = (bytes) => {
      if (!bytes) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error) return <p className="text-center my-10 text-red-500">Gagal memuat data berita.</p>;

  // Render List View
  if (currentView === 'list') {
    return (
      <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out touch-action-manipulation ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}>
        {/* Hero Section - Mobile Optimized */}
        <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105" 
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=2070&q=80')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-teal-800/70 backdrop-blur-[0.5px]" />
          
          <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
            <div className="text-center text-white max-w-4xl mx-auto">
              {/* Simple title fade in */}
              <div className={`transition-all duration-800 ease-out ${
                heroTextVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3">
                  BERITA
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
        
        {/* Search Section - Mobile Optimized */}
        <div className="px-4 sm:px-6 pt-6 sm:pt-8 pb-3 sm:pb-4">
          <div className="max-w-6xl mx-auto">
            <div className={`relative max-w-md mx-auto transition-all duration-700 ease-out ${
              searchVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <div className="relative">
                <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input 
                  type="text" 
                  placeholder="Cari berita..." 
                  value={searchQuery} 
                  onChange={(e) => setSearchQuery(e.target.value)} 
                  className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-2.5 sm:py-3 bg-white rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent shadow-sm text-sm sm:text-base text-gray-700 placeholder-gray-400 transition-all duration-300 hover:shadow-md focus:shadow-lg"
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
        
        {/* Content Section - Mobile Optimized */}
        <div className="px-4 sm:px-6 py-6 sm:py-8">
          <div className="max-w-6xl mx-auto">
            {/* Search Results Info */}
            {searchQuery && (
              <div className={`text-center mb-6 sm:mb-8 transition-all duration-600 ease-out ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <p className="text-gray-600 text-sm sm:text-base px-4">
                  {filteredBerita.length > 0 
                    ? `Menampilkan ${filteredBerita.length} hasil untuk "${searchQuery}"` 
                    : `Tidak ada hasil ditemukan untuk "${searchQuery}"`
                  }
                </p>
              </div>
            )}
            
            {/* Cards Grid - Mobile Optimized */}
            {filteredBerita.length > 0 ? (
              <div className={`transition-all duration-700 ease-out ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {/* Mobile Layout - Single Column with Horizontal Cards */}
                <div className="flex flex-col gap-4 sm:hidden">
                  {filteredBerita.map((berita, index) => (
                    <Link 
                      key={berita.id} 
                      to={`/informasi/berita/${berita.slug}`} 
                      className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-all duration-300 cursor-pointer active:scale-98"
                      style={{
                        animationDelay: `${index * 100}ms`,
                        animation: cardsVisible ? `fadeInUp 0.6s ease-out forwards` : 'none'
                      }}
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                    >
                      <div className="flex h-24">
                        {/* Foto kecil di kiri */}
                        <div className="w-24 h-24 flex-shrink-0 relative overflow-hidden rounded-l-lg">
                          <img 
                            src={berita.image ? `${APP_URL}/storage/${berita.image}` : 'https://via.placeholder.com/400x300?text=No+Image'} 
                            alt={berita.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            loading="lazy"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                            }}
                          />
                        </div>
                        
                        {/* Konten di kanan */}
                        <div className="flex-1 p-3 min-w-0 flex flex-col justify-between">
                          <div>
                            <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2 group-hover:text-teal-600 transition-colors duration-300 leading-tight">
                              {berita.title}
                            </h3>
                            <p className="text-xs text-gray-600 mb-2 line-clamp-1 leading-relaxed">
                              {berita.content.replace(/<[^>]*>/g, '').substring(0, 70)}...
                            </p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar className="w-3 h-3 flex-shrink-0 mr-1" />
                              <span className="truncate">{formatDate(berita.created_at)}</span>
                            </div>
                            <span className="text-teal-600 group-hover:text-teal-800 text-xs font-medium transition-all duration-300 flex items-center">
                              Selengkapnya <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Desktop Layout - Grid */}
                <div className="hidden sm:grid gap-6 grid-cols-2 lg:grid-cols-3">
                  {filteredBerita.map((berita, index) => (
                    <Link 
                      key={berita.id} 
                      to={`/informasi/berita/${berita.slug}`} 
                      className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                      style={{
                        animationDelay: `${index * 100}ms`,
                        animation: cardsVisible ? `fadeInUp 0.6s ease-out forwards` : 'none'
                      }}
                    >
                      <div className="relative overflow-hidden">
                        <img 
                          src={berita.image ? `${APP_URL}/storage/${berita.image}` : 'https://via.placeholder.com/400x300?text=No+Image'} 
                          alt={berita.title} 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                          }}
                        />
                        {/* Hover overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-3 line-clamp-2 group-hover:text-teal-600 transition-colors duration-300 leading-tight">
                          {berita.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                          {berita.content.replace(/<[^>]*>/g, '').substring(0, 120)}...
                        </p>
                        <div className="flex items-center justify-between w-full gap-2 text-sm text-gray-500 mb-4">
                          <div className="flex items-center gap-1 min-w-0 flex-[1.2]">
                            <Calendar className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate text-sm">{formatDate(berita.created_at)}</span>
                          </div>
                          <div className="flex items-center gap-1 flex-[0.8]">
                            <Clock className="w-4 h-4 flex-shrink-0" />
                            <span className="text-sm">{formatTime(berita.created_at)} WIB</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-end">
                          <span className="text-teal-600 group-hover:text-teal-800 text-sm font-medium transition-all duration-300 group-hover:underline flex items-center group-hover:translate-x-1">
                            Baca Selengkapnya <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              // Empty State - Mobile Optimized
              <div className={`text-center py-12 sm:py-16 transition-all duration-700 ease-out ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-gray-100 rounded-full flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <Search className="w-8 h-8 sm:w-12 sm:h-12 text-gray-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 px-4">Tidak Ada Hasil Ditemukan</h3>
                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base px-4">Coba gunakan kata kunci yang berbeda</p>
                <button 
                  onClick={clearSearch} 
                  className="px-5 py-2 sm:px-6 sm:py-2.5 bg-teal-500 text-white rounded-full hover:bg-teal-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg text-sm sm:text-base font-medium active:scale-95"
                >
                  Reset Pencarian
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CSS Animations - Mobile Optimized */}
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
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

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
            
            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(15px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            /* Improve button touch targets */
            button {
              min-height: 44px;
              min-width: 44px;
            }

            /* Optimize input for mobile */
            input[type="text"] {
              font-size: 16px; /* Prevent zoom on iOS */
              -webkit-appearance: none;
              border-radius: 25px;
            }

            /* Improve link touch targets */
            a {
              touch-action: manipulation;
            }
          }

          /* Improve text readability on mobile */
          @media (max-width: 640px) {
            .line-clamp-2 {
              -webkit-line-clamp: 2;
              line-height: 1.4;
            }
            
            .line-clamp-3 {
              -webkit-line-clamp: 2;
              line-height: 1.4;
            }

            /* Ensure content doesn't overflow */
            * {
              word-wrap: break-word;
              overflow-wrap: break-word;
            }
          }

          /* Improve performance on mobile */
          @media (max-width: 640px) {
            .group:hover img {
              transform: none; /* Disable hover effects on mobile for better performance */
            }
            
            .transition-transform {
              will-change: transform;
            }
          }
        `}</style>
      </div>
    );
  }
};

export default Berita;