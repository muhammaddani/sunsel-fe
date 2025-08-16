import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react'; 
import { useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const useOnScreen = (options = {}) => {
  const ref = useRef(null);
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIntersecting(true);
        // once visible, we can stop observing for this element
        obs.unobserve(entry.target);
      }
    }, { rootMargin: '200px 0px', threshold: 0.01, ...options });
    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return [ref, isIntersecting];
};

const LazyImg = ({ src, alt = '', className = '', ...rest }) => {
  const [ref, visible] = useOnScreen();
  return (
    <div ref={ref} className={className} {...rest}>
      {visible && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
};

const SectionLazy = ({ children, as: Tag = 'div', className = '' }) => {
  const [ref, visible] = useOnScreen();
  return (
    <Tag ref={ref} className={className}>
      {visible ? children : (
        <div className="flex justify-center items-center py-8">
          <Spinner />
        </div>
      )}
    </Tag>
  );
};

const Beranda = () => {
  const navigate = useNavigate();
  const [currentGallerySlide, setCurrentGallerySlide] = useState(0);
  const [galleryImages, setGalleryImages] = useState([]);
  const [informasiTerkini, setInformasiTerkini] = useState([]);
  const [expandedLembaga, setExpandedLembaga] = useState(null);
  const [galleryIntervalId, setGalleryIntervalId] = useState(null);

  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';
  
  const { data: allGalleries, loading: loadingGallery, error: errorGallery } = useFetch('/galleries');
  const { data: beritaData, loading: loadingBerita, error: errorBerita } = useFetch('/posts?type=berita');
  const { data: pengumumanData, loading: loadingPengumuman, error: errorPengumuman } = useFetch('/posts?type=pengumuman');
  const { data: deskripsiData, loading: loadingDeskripsi, error: errorDeskripsi } = useFetch('/pages/sejarah-nagari');

  useEffect(() => {
    if (allGalleries) {
      const sortedGalleries = [...allGalleries].sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
      const latestSix = sortedGalleries.slice(0, 6);
      const formattedGalleries = latestSix.map(item => ({
        title: item.title,
        description: item.description,
        image: `${APP_URL}/storage/${item.image_path.replace('public/', '')}`,
        alt: item.title,
      }));
      setGalleryImages(formattedGalleries);
    }
  }, [allGalleries, APP_URL]);

  useEffect(() => {
    if (beritaData && pengumumanData) {
      const formattedBerita = beritaData.map(item => ({ ...item, category: 'Berita' }));
      const formattedPengumuman = pengumumanData.map(item => ({ ...item, category: 'Pengumuman' }));
      const combinedData = [...formattedBerita, ...formattedPengumuman];
      const sortedData = combinedData.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setInformasiTerkini(sortedData.slice(0, 6));
    }
  }, [beritaData, pengumumanData]);

  const lembagaNagari = useMemo(() => ([
    { name: 'BAMUS', fullName: 'Badan Permusyawaratan Nagari', description: 'Lembaga legislatif nagari yang menjalankan fungsi pengawasan dan permusyawaratan', isActive: true },
    { name: 'TP-PKK', fullName: 'Tim Penggerak Pemberdayaan Kesejahteraan Keluarga', description: 'Organisasi perempuan untuk pemberdayaan kesejahteraan keluarga dan masyarakat', isActive: true },
    { name: 'LPMN', fullName: 'Lembaga Pemberdayaan Masyarakat Nagari', description: 'Lembaga yang menyelenggarakan pemberdayaan masyarakat di tingkat nagari', isActive: true },
    { name: 'LPHN', fullName: 'Lembaga Perhutanan Nagari', description: 'Lembaga pengelola dan pelestari hutan serta sumber daya alam nagari', isActive: true },
    { name: 'Karang Taruna', fullName: 'Karang Taruna Nagari', description: 'Organisasi kepemudaan untuk pembangunan nagari (sedang kurang aktif)', isActive: true }
  ]), []);

  useEffect(() => {
    return () => {
      if (galleryIntervalId) clearInterval(galleryIntervalId);
    };
  }, [galleryIntervalId]);

  // Auto-slide + prefetch next/prev images
  useEffect(() => {
    if (galleryImages.length > 0) {
      if (galleryIntervalId) clearInterval(galleryIntervalId);
      const id = setInterval(() => {
        setCurrentGallerySlide(prev => (prev + 1) % galleryImages.length);
      }, 5000);
      setGalleryIntervalId(id);

      // prefetch neighbors
      const nextIdx = (currentGallerySlide + 1) % galleryImages.length;
      const prevIdx = (currentGallerySlide - 1 + galleryImages.length) % galleryImages.length;
      [galleryImages[nextIdx]?.image, galleryImages[prevIdx]?.image].forEach((src) => {
        if (!src) return;
        const img = new Image();
        img.src = src;
      });

      return () => clearInterval(id);
    }
  }, [galleryImages, currentGallerySlide]); // keep slide index to prefetch neighbors

  const resetGalleryTimer = useCallback(() => {
    if (galleryIntervalId) clearInterval(galleryIntervalId);
    if (galleryImages.length > 0) {
      const id = setInterval(() => {
        setCurrentGallerySlide(prev => (prev + 1) % galleryImages.length);
      }, 5000);
      setGalleryIntervalId(id);
    }
  }, [galleryImages.length, galleryIntervalId]);

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Pengumuman': return 'bg-orange-100 text-orange-800';
      case 'Berita': return 'bg-teal-100 text-teal-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const stripHtml = (html) => html ? html.replace(/<[^>]*>?/gm, '') : '';
  const truncateText = (text, maxLength) => !text || text.length <= maxLength ? text : (text.substring(0, text.lastIndexOf(' ', maxLength)) + '...');

  const handleInfoClick = (item) => {
    const path = item.category === 'Berita' ? `/informasi/berita/${item.slug}` : `/informasi/pengumuman/${item.slug}`;
    navigate(path);
  };
  const nextGallerySlide = () => {
    if (!galleryImages.length) return;
    setCurrentGallerySlide(prev => (prev + 1) % galleryImages.length);
    resetGalleryTimer();
  };
  const prevGallerySlide = () => {
    if (!galleryImages.length) return;
    setCurrentGallerySlide(prev => (prev - 1 + galleryImages.length) % galleryImages.length);
    resetGalleryTimer();
  };
  const goToSlide = (index) => { setCurrentGallerySlide(index); resetGalleryTimer(); };
  const getGallerySlideIndex = (offset) => (!galleryImages.length ? 0 : (currentGallerySlide + offset + galleryImages.length) % galleryImages.length);
  const handleSelengkapnyaClick = () => navigate('/profil/deskripsi-nagari');
  const toggleLembagaExpansion = (index) => setExpandedLembaga(expandedLembaga === index ? null : index);

  return (
    <div className="min-h-screen bg-white w-full relative overflow-hidden">
      {/* Gallery Slider Section */}
      <div className="relative w-full mb-6 md:mb-8 overflow-hidden bg-white">
        {loadingGallery && (
          <div className="flex justify-center items-center h-80">
            <Spinner />
          </div>
        )}
        {errorGallery && (
          <div className="text-center my-10 text-red-500 bg-red-50 p-4 rounded-lg">
            Gagal memuat data galeri. Silakan coba lagi nanti.
          </div>
        )}
        {!loadingGallery && !errorGallery && galleryImages.length > 0 && (
          <>
            {/* Mobile (xs-sm) */}
            <div className="block sm:hidden">
              <div className="relative h-64 mx-2 rounded-xl overflow-hidden">
                <LazyImg
                  src={galleryImages[currentGallerySlide]?.image}
                  alt={galleryImages[currentGallerySlide]?.title}
                  className="absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-base font-semibold mb-2 leading-tight">{galleryImages[currentGallerySlide]?.title}</h3>
                  <p className="text-xs opacity-90 leading-relaxed line-clamp-2">{galleryImages[currentGallerySlide]?.description}</p>
                </div>

                <button onClick={prevGallerySlide} className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/40 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/60 transition z-30 shadow-lg" aria-label="Previous slide">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextGallerySlide} className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/40 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/60 transition z-30 shadow-lg" aria-label="Next slide">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>

                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentGallerySlide ? 'bg-white w-6' : 'bg-white/50'}`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Small Mobile to Tablet (sm-md) */}
            <div className="hidden sm:block md:hidden">
              <div className="relative h-72 mx-4 rounded-xl overflow-hidden">
                <LazyImg
                  src={galleryImages[currentGallerySlide]?.image}
                  alt={galleryImages[currentGallerySlide]?.title}
                  className="absolute inset-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-lg font-semibold mb-2">{galleryImages[currentGallerySlide]?.title}</h3>
                  <p className="text-sm opacity-90 leading-relaxed line-clamp-2">{galleryImages[currentGallerySlide]?.description}</p>
                </div>
                <button onClick={prevGallerySlide} className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/40 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-black/60 transition z-30 shadow-lg" aria-label="Previous slide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextGallerySlide} className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/40 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-black/60 transition z-30 shadow-lg" aria-label="Next slide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentGallerySlide ? 'bg-white w-8' : 'bg-white/50'}`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Tablet (md-lg) */}
            <div className="hidden md:block lg:hidden">
              <div className="relative h-80 flex items-center justify-center overflow-hidden">
                <div className="flex items-center justify-center w-full">
                  {/* Far Left */}
                  <div className="w-40 h-48 rounded-xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden"
                       style={{ transform: 'scale(0.6)', filter: 'blur(3px)', opacity: 0.7 }}
                       onClick={() => { goToSlide(getGallerySlideIndex(-2)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(-2)]?.image} alt={galleryImages[getGallerySlideIndex(-2)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/40 rounded-xl"></div>
                  </div>

                  {/* Left */}
                  <div className="w-52 h-60 rounded-xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden mx-2"
                       style={{ transform: 'scale(0.8)', filter: 'blur(2px)' }}
                       onClick={() => { goToSlide(getGallerySlideIndex(-1)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(-1)]?.image} alt={galleryImages[getGallerySlideIndex(-1)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/30 rounded-xl"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 rounded-xl"></div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="text-xs font-medium opacity-80 line-clamp-2">{galleryImages[getGallerySlideIndex(-1)]?.title}</h3>
                    </div>
                  </div>

                  {/* Center */}
                  <div className="w-80 h-72 rounded-xl transition-all duration-700 ease-in-out flex-shrink-0 relative overflow-hidden mx-4 z-10"
                       style={{ boxShadow: '0 8px 20px -4px rgba(0, 0, 0, 0.3)' }}>
                    <LazyImg src={galleryImages[currentGallerySlide]?.image} alt={galleryImages[currentGallerySlide]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50 rounded-xl"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-lg font-semibold mb-2">{galleryImages[currentGallerySlide]?.title}</h3>
                      <p className="text-sm opacity-90 leading-relaxed line-clamp-3">{galleryImages[currentGallerySlide]?.description}</p>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="w-52 h-60 rounded-xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden mx-2"
                       style={{ transform: 'scale(0.8)', filter: 'blur(2px)' }}
                       onClick={() => { goToSlide(getGallerySlideIndex(1)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(1)]?.image} alt={galleryImages[getGallerySlideIndex(1)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/30 rounded-xl"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 rounded-xl"></div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <h3 className="text-xs font-medium opacity-80 line-clamp-2">{galleryImages[getGallerySlideIndex(1)]?.title}</h3>
                    </div>
                  </div>

                  {/* Far Right */}
                  <div className="w-40 h-48 rounded-xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden"
                       style={{ transform: 'scale(0.6)', filter: 'blur(3px)', opacity: 0.7 }}
                       onClick={() => { goToSlide(getGallerySlideIndex(2)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(2)]?.image} alt={galleryImages[getGallerySlideIndex(2)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/40 rounded-xl"></div>
                  </div>
                </div>

                <button onClick={prevGallerySlide} className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-black/50 transition z-30 shadow-lg" aria-label="Previous slide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextGallerySlide} className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-2.5 rounded-full hover:bg-black/50 transition z-30 shadow-lg" aria-label="Next slide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>

            {/* Desktop (lg+) */}
            <div className="hidden lg:block">
              <div className="relative w-full h-[450px] xl:h-[500px] flex items-center justify-center overflow-hidden">
                <div className="flex items-center justify-center w-full h-full">
                  {/* Far Far Left */}
                  <div className="w-48 xl:w-56 h-56 xl:h-64 rounded-2xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden"
                       style={{ transform: 'scale(0.5)', filter: 'blur(4px)', opacity: 0.5 }}
                       onClick={() => { goToSlide(getGallerySlideIndex(-3)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(-3)]?.image} alt={galleryImages[getGallerySlideIndex(-3)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/50 rounded-2xl"></div>
                  </div>

                  {/* Far Left */}
                  <div className="w-64 xl:w-72 h-64 xl:h-72 rounded-2xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden mx-2"
                       style={{ transform: 'scale(0.65)', filter: 'blur(3px)', opacity: 0.7 }}
                       onClick={() => { goToSlide(getGallerySlideIndex(-2)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(-2)]?.image} alt={galleryImages[getGallerySlideIndex(-2)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/40 rounded-2xl"></div>
                  </div>

                  {/* Left */}
                  <div className="w-80 xl:w-96 2xl:w-[400px] h-72 xl:h-80 rounded-2xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden mx-2"
                       style={{ transform: 'scale(0.75)', filter: 'blur(2px)' }}
                       onClick={() => { goToSlide(getGallerySlideIndex(-1)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(-1)]?.image} alt={galleryImages[getGallerySlideIndex(-1)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/30 rounded-2xl"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 rounded-2xl"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-sm font-medium mb-1 opacity-80">{galleryImages[getGallerySlideIndex(-1)]?.title}</h3>
                    </div>
                  </div>

                  {/* Center */}
                  <div className="w-96 lg:w-[500px] xl:w-[600px] 2xl:w-[700px] h-80 lg:h-96 rounded-2xl transition-all duration-700 ease-in-out flex-shrink-0 relative overflow-hidden mx-4 lg:mx-6 z-10"
                       style={{ transform: 'scale(1)', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)' }}>
                    <LazyImg src={galleryImages[currentGallerySlide]?.image} alt={galleryImages[currentGallerySlide]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50 rounded-2xl"></div>
                    <div className="absolute bottom-6 lg:bottom-8 left-6 lg:left-8 text-white">
                      <h3 className="text-xl lg:text-2xl font-semibold mb-2 lg:mb-3">{galleryImages[currentGallerySlide]?.title}</h3>
                      <p className="text-sm lg:text-base opacity-90 max-w-md leading-relaxed">{galleryImages[currentGallerySlide]?.description}</p>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="w-80 xl:w-96 2xl:w-[400px] h-72 xl:h-80 rounded-2xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden mx-2"
                       style={{ transform: 'scale(0.75)', filter: 'blur(2px)' }}
                       onClick={() => { goToSlide(getGallerySlideIndex(1)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(1)]?.image} alt={galleryImages[getGallerySlideIndex(1)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/30 rounded-2xl"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-40 rounded-2xl"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-sm font-medium mb-1 opacity-80">{galleryImages[getGallerySlideIndex(1)]?.title}</h3>
                    </div>
                  </div>

                  {/* Far Right */}
                  <div className="w-64 xl:w-72 h-64 xl:h-72 rounded-2xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden mx-2"
                       style={{ transform: 'scale(0.65)', filter: 'blur(3px)', opacity: 0.7 }}
                       onClick={() => { goToSlide(getGallerySlideIndex(2)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(2)]?.image} alt={galleryImages[getGallerySlideIndex(2)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/40 rounded-2xl"></div>
                  </div>

                  {/* Far Far Right */}
                  <div className="w-48 xl:w-56 h-56 xl:h-64 rounded-2xl shadow-lg transition-all duration-700 ease-in-out cursor-pointer flex-shrink-0 relative overflow-hidden"
                       style={{ transform: 'scale(0.5)', filter: 'blur(4px)', opacity: 0.5 }}
                       onClick={() => { goToSlide(getGallerySlideIndex(3)); resetGalleryTimer(); }}>
                    <LazyImg src={galleryImages[getGallerySlideIndex(3)]?.image} alt={galleryImages[getGallerySlideIndex(3)]?.title} className="absolute inset-0" />
                    <div className="absolute inset-0 bg-white/50 rounded-2xl"></div>
                  </div>
                </div>

                <button onClick={prevGallerySlide} className="absolute top-1/2 left-8 -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/50 transition z-30 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50" aria-label="Previous slide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button onClick={nextGallerySlide} className="absolute top-1/2 right-8 -translate-y-1/2 bg-black/30 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/50 transition z-30 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50" aria-label="Next slide">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </>
        )}
        {!loadingGallery && !errorGallery && galleryImages.length === 0 && (
          <div className="text-center my-10 text-gray-500 bg-gray-50 p-4 rounded-lg">
            Belum ada data galeri yang tersedia.
          </div>
        )}
      </div>

      {/* Lembaga Nagari Section (lazy render) */}
      <SectionLazy className="w-full mb-8 md:mb-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Lembaga Nagari</h2>
            <div className="w-12 h-0.5 bg-teal-600 mx-auto mt-3"></div>
          </div>
          
          {/* Mobile: First Row - 2 items */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
            {lembagaNagari.slice(0, 2).map((lembaga, index) => (
              <div 
                key={index} 
                className={`bg-white border rounded-lg p-3 md:p-4 hover:shadow-lg transition-all duration-300 group cursor-pointer lg:cursor-default ${lembaga.isActive ? 'border-gray-2 00 hover:border-teal-300' : 'border-gray-300 bg-gray-50'}`}
                onClick={() => window.innerWidth < 1024 ? toggleLembagaExpansion(index) : undefined}
              >
                <div className="text-center">
                  <div className="mb-2">
                    <h3 className={`text-sm md:text-lg font-semibold mb-1 transition-colors duration-300 ${lembaga.isActive ? 'text-gray-800 group-hover:text-teal-600' : 'text-gray-500'}`}>{lembaga.name}</h3>
                    {lembaga.fullName && (
                      <p className={`text-[10px] md:text-xs font-medium ${lembaga.isActive ? 'text-teal-600' : 'text-gray-400'}`}>{lembaga.fullName}</p>
                    )}
                  </div>
                  <div className={`lg:block ${expandedLembaga === index ? 'block' : 'hidden lg:block'}`}>
                    <p className={`text-[10px] md:text-sm leading-relaxed ${lembaga.isActive ? 'text-gray-600' : 'text-gray-500'}`}>{lembaga.description}</p>
                    {!lembaga.isActive && (
                      <div className="mt-2">
                        <span className="inline-block px-2 py-1 text-[10px] bg-yellow-100 text-yellow-700 rounded-full">Kurang Aktif</span>
                      </div>
                    )}
                  </div>
                  <div className="lg:hidden mt-2">
                    <span className="text-[10px] text-gray-400">
                      {expandedLembaga === index ? 'Tutup' : 'Ketuk untuk detail'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            {/* item ke-3 desktop only */}
            <div className="hidden lg:block">
              {lembagaNagari.slice(2, 3).map((lembaga, index) => (
                <div key={index + 2} className={`bg-white border rounded-lg p-3 md:p-4 hover:shadow-lg transition-all duration-300 group ${lembaga.isActive ? 'border-gray-200 hover:border-teal-300' : 'border-gray-300 bg-gray-50'}`}>
                  <div className="text-center">
                    <div className="mb-2">
                      <h3 className={`text-base md:text-lg font-semibold mb-1 transition-colors duration-300 ${lembaga.isActive ? 'text-gray-800 group-hover:text-teal-600' : 'text-gray-500'}`}>{lembaga.name}</h3>
                      {lembaga.fullName && (
                        <p className={`text-xs md:text-xs font-medium ${lembaga.isActive ? 'text-teal-600' : 'text-gray-400'}`}>{lembaga.fullName}</p>
                      )}
                    </div>
                    <p className={`text-xs md:text-sm leading-relaxed ${lembaga.isActive ? 'text-gray-600' : 'text-gray-500'}`}>{lembaga.description}</p>
                    {!lembaga.isActive && (
                      <div className="mt-2">
                        <span className="inline-block px-2 py-1 text-xs bg-yellow-100 text-yellow-700 rounded-full">Kurang Aktif</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: Second Row / Desktop Centered */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:flex lg:justify-center gap-4 md:gap-6 mb-4 lg:mb-0">
            <div className="contents lg:grid lg:grid-cols-2 lg:gap-4 lg:max-w-2xl">
              {lembagaNagari.slice(2, 4).map((lembaga, index) => (
                <div 
                  key={index + 2} 
                  className={`bg-white border rounded-lg p-3 md:p-4 hover:shadow-lg transition-all duration-300 group lg:hidden cursor-pointer lg:cursor-default ${lembaga.isActive ? 'border-gray-200 hover:border-teal-300' : 'border-gray-300 bg-gray-50'}`}
                  onClick={() => window.innerWidth < 1024 ? toggleLembagaExpansion(index + 2) : undefined}
                >
                  <div className="text-center">
                    <div className="mb-2">
                      <h3 className={`text-sm md:text-lg font-semibold mb-1 transition-colors duration-300 ${lembaga.isActive ? 'text-gray-800 group-hover:text-teal-600' : 'text-gray-500'}`}>{lembaga.name}</h3>
                      {lembaga.fullName && (
                        <p className={`text-[10px] md:text-xs font-medium ${lembaga.isActive ? 'text-teal-600' : 'text-gray-400'}`}>{lembaga.fullName}</p>
                      )}
                    </div>
                    <div className={`lg:block ${expandedLembaga === index + 2 ? 'block' : 'hidden lg:block'}`}>
                      <p className={`text-[10px] md:text-sm leading-relaxed ${lembaga.isActive ? 'text-gray-600' : 'text-gray-500'}`}>{lembaga.description}</p>
                      {!lembaga.isActive && (
                        <div className="mt-2"><span className="inline-block px-2 py-1 text-[10px] bg-yellow-100 text-yellow-700 rounded-full">Kurang Aktif</span></div>
                      )}
                    </div>
                    <div className="lg:hidden mt-2">
                      <span className="text-[10px] text-gray-400">
                        {expandedLembaga === index + 2 ? 'Tutup' : 'Ketuk untuk detail'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {lembagaNagari.slice(3, 5).map((lembaga, index) => (
                <div key={index + 3} className={`bg-white border rounded-lg p-3 md:p-4 hover:shadow-lg transition-all duration-300 group hidden lg:block ${lembaga.isActive ? 'border-gray-200 hover:border-teal-300' : 'border-gray-300 bg-gray-50'}`}>
                  <div className="text-center">
                    <div className="mb-2">
                      <h3 className={`text-sm md:text-lg font-semibold mb-1 transition-colors duration-300 ${lembaga.isActive ? 'text-gray-800 group-hover:text-teal-600' : 'text-gray-500'}`}>{lembaga.name}</h3>
                      {lembaga.fullName && (
                        <p className={`text-[10px] md:text-xs font-medium ${lembaga.isActive ? 'text-teal-600' : 'text-gray-400'}`}>{lembaga.fullName}</p>
                      )}
                    </div>
                    <p className={`text-[10px] md:text-sm leading-relaxed ${lembaga.isActive ? 'text-gray-600' : 'text-gray-500'}`}>{lembaga.description}</p>
                    {!lembaga.isActive && (
                      <div className="mt-2"><span className="inline-block px-2 py-1 text-[10px] bg-yellow-100 text-yellow-700 rounded-full">Kurang Aktif</span></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile: Third Row */}
          <div className="flex justify-center lg:hidden">
            <div className="w-1/2 max-w-xs">
              {lembagaNagari.slice(4, 5).map((lembaga, index) => (
                <div 
                  key={index + 4} 
                  className={`bg-white border rounded-lg p-3 md:p-4 hover:shadow-lg transition-all duration-300 group cursor-pointer ${lembaga.isActive ? 'border-gray-200 hover:border-teal-300' : 'border-gray-300 bg-gray-50'}`}
                  onClick={() => toggleLembagaExpansion(index + 4)}
                >
                  <div className="text-center">
                    <div className="mb-2">
                      <h3 className={`text-sm md:text-lg font-semibold mb-1 transition-colors duration-300 ${lembaga.isActive ? 'text-gray-800 group-hover:text-teal-600' : 'text-gray-500'}`}>{lembaga.name}</h3>
                      {lembaga.fullName && (
                        <p className={`text-[10px] md:text-xs font-medium ${lembaga.isActive ? 'text-teal-600' : 'text-gray-400'}`}>{lembaga.fullName}</p>
                      )}
                    </div>
                    <div className={expandedLembaga === index + 4 ? 'block' : 'hidden'}>
                      <p className={`text-[10px] md:text-sm leading-relaxed ${lembaga.isActive ? 'text-gray-600' : 'text-gray-500'}`}>{lembaga.description}</p>
                      {!lembaga.isActive && (
                        <div className="mt-2"><span className="inline-block px-2 py-1 text-[10px] bg-yellow-100 text-yellow-700 rounded-full">Kurang Aktif</span></div>
                      )}
                    </div>
                    <div className="mt-2">
                      <span className="text-[10px] text-gray-400">
                        {expandedLembaga === index + 4 ? 'Tutup' : 'Ketuk untuk detail'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionLazy>
      
      {/* DESKRIPSI NAGARI (lazy render) */}
      
{/* DESKRIPSI NAGARI Section with 16:9 Image Ratio */}
<SectionLazy className="w-full mb-8 md:mb-12 px-4 md:px-6 lg:px-8">
  <div className="max-w-6xl mx-auto">
    {loadingDeskripsi && (
      <div className="flex justify-center items-center py-8"><Spinner /></div>
    )}
    {errorDeskripsi && (
      <div className="text-center my-10 text-red-500 bg-red-50 p-4 rounded-lg">
        Gagal memuat deskripsi nagari. Silakan coba lagi nanti.
      </div>
    )}
    {!loadingDeskripsi && !errorDeskripsi && deskripsiData && (
      <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image with 16:9 aspect ratio */}
          <div className="relative w-full aspect-video">
            <LazyImg
              src={
                deskripsiData.images && deskripsiData.images.length > 0
                  ? `${APP_URL}/storage/${deskripsiData.images[0].image_path.replace('public/', '')}`
                  : "https://images.pexels.com/photos/273230/pexels-photo-273230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              }
              alt={deskripsiData.title || "Kantor Nagari Sundata Selatan"}
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/20 to-transparent"></div>
          </div>

          <div className="p-4 md:p-6 lg:p-8 flex flex-col justify-center">
            <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 mb-3">
              {deskripsiData.title || "Nagari Sundata Selatan"}
              <div className="w-12 h-0.5 bg-teal-600 mt-2"></div>
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4 text-xs md:text-sm">
              {truncateText(stripHtml(deskripsiData.content), 400)}
            </p>
            <button 
              onClick={handleSelengkapnyaClick}
              className="bg-teal-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full hover:bg-teal-700 transition-colors duration-300 text-xs font-medium self-start"
            >
              Selengkapnya →
            </button>
          </div>
        </div>
      </div>
    )}

    {!loadingDeskripsi && !errorDeskripsi && !deskripsiData && (
      <div className="bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Default image with 16:9 aspect ratio */}
          <div className="relative w-full aspect-video">
            <LazyImg
              src="https://images.pexels.com/photos/273230/pexels-photo-273230.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Gedung Kantor Nagari Sundata Selatan"
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/20 to-transparent"></div>
          </div>
          
          <div className="p-4 md:p-6 lg:p-8 flex flex-col justify-center">
            <h2 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-800 mb-3">
              Nagari Sundata Selatan
              <div className="w-12 h-0.5 bg-teal-600 mt-2"></div>
            </h2>
            <p className="text-gray-700 leading-relaxed mb-3 text-xs md:text-sm">
              Nagari Sundata Selatan berkomitmen untuk meningkatkan pelayanan publik yang prima melalui 
              inovasi teknologi digital. Masyarakat dapat menikmati layanan dengan kepastian persyaratan, 
              biaya, dan waktu penyelesaian yang transparan.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 text-xs md:text-sm">
              Dengan standar pelayanan yang transparan, mudah, dan akuntabel, Nagari Sundata Selatan menjadi 
              ujung tombak peningkatan kualitas pelayanan di bidang pemerintahan dan pembangunan nagari.
            </p>
            <button 
              onClick={handleSelengkapnyaClick}
              className="bg-teal-600 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full hover:bg-teal-700 transition-colors duration-300 text-xs font-medium self-start"
            >
              Selengkapnya →
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
</SectionLazy>

      {/* INFORMASI TERKINI (lazy render) */}
      <SectionLazy className="w-full px-4 md:px-6 lg:px-8 py-4 md:py-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-2">Informasi Terkini</h2>
            <div className="w-12 h-0.5 bg-teal-600 mx-auto mt-3"></div>
          </div>

          {(loadingBerita || loadingPengumuman) && (
            <div className="flex justify-center items-center py-8"><Spinner /></div>
          )}
          {(errorBerita || errorPengumuman) && (
            <div className="text-center my-10 text-red-500 bg-red-50 p-4 rounded-lg">
              Gagal memuat informasi terkini. Silakan coba lagi nanti.
            </div>
          )}

          {!loadingBerita && !loadingPengumuman && informasiTerkini.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {informasiTerkini.map((item) => (
                <div 
                  key={`${item.category}-${item.id}`} 
                  className="bg-white rounded-lg md:rounded-xl p-3 md:p-5 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  onClick={() => handleInfoClick(item)}
                >
                  <div className="flex items-start justify-between mb-2 md:mb-3 flex-wrap gap-1 md:gap-2">
                    <div className="flex items-center gap-1 md:gap-3">
                      <span className={`px-1 md:px-2 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-medium ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[10px] md:text-xs text-gray-500">{formatDate(item.created_at)}</span>
                  </div>
                  <h3 className="text-[10px] md:text-base font-semibold text-gray-800 mb-1 md:mb-2 group-hover:text-teal-600 transition-colors duration-300 line-clamp-2 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] md:text-xs leading-relaxed line-clamp-2 md:line-clamp-3 mb-2 md:mb-0 text-gray-600">
                    {stripHtml(item.content)}
                  </p>
                  <div className="text-teal-600 font-medium hover:text-teal-700 flex items-center text-[10px] md:text-xs mt-2 md:mt-3">
                    <span className="hidden md:inline">Baca selengkapnya</span>
                    <span className="md:hidden">Selengkapnya</span>
                    <span className="ml-1 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loadingBerita && !loadingPengumuman && informasiTerkini.length === 0 && (
            <div className="text-center my-10 text-gray-500 bg-gray-50 p-4 rounded-lg">
              Belum ada informasi terkini yang tersedia.
            </div>
          )}
        </div>
      </SectionLazy>
    </div>
  );
};

export default Beranda;
