import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Calendar, Clock, Download, Paperclip } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const BeritaDetail = () => {
  // 1. Ambil 'slug' dari URL
  const { slug } = useParams();
  
  // 2. Fetch data untuk satu berita berdasarkan slug
  const { data: berita, loading, error } = useFetch(`/posts/${slug}`);
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  // Lazy loading states
  const [imageLoaded, setImageLoaded] = useState(false);
  const [documentsVisible, setDocumentsVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const documentsRef = useRef(null);
  const contentRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [berita]);

  // Intersection Observer for documents section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDocumentsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (documentsRef.current) {
      observer.observe(documentsRef.current);
    }

    return () => observer.disconnect();
  }, [berita]);

  // Intersection Observer for content section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setContentVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => observer.disconnect();
  }, [berita]);

  // Intersection Observer for header section
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  }, [berita]);

  // --- HANDLERS ---
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  const formatTime = (dateString) => new Date(dateString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  const handleShare = () => {
    if (navigator.share && berita) {
      navigator.share({
        title: berita.title,
        text: berita.content.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link berhasil disalin!');
    }
  };

  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error || !berita) return <p className="text-center my-10 text-red-500">Gagal memuat berita atau berita tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 pt-8 pb-4">
        {/* Tombol kembali sekarang menggunakan Link */}
        <Link to="/informasi/berita" className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Kembali ke Daftar Berita</span>
        </Link>
      </div>
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <article className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="relative aspect-[16/9] overflow-hidden">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse" style={{
                  animation: 'shimmer 2s infinite',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)'
                }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-gray-400 text-sm font-medium">Loading image...</div>
                </div>
              </div>
            )}
            <img
              src={berita.image ? `${APP_URL}/storage/${berita.image}` : `https://via.placeholder.com/800x400/EBF4FA/333333?text=${berita.title}`}
              alt={berita.title}
              className={`w-full h-full object-cover transition-all duration-500 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
              onLoad={() => setImageLoaded(true)}
              loading="lazy"
            />
          </div>
          <div className="p-4 sm:p-6 md:p-8">
            <div 
              ref={headerRef}
              className={`transition-all duration-500 ${
                headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 md:mb-4 leading-tight">{berita.title}</h1>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 text-xs sm:text-sm text-gray-500 mb-4 md:mb-6 pb-4 md:pb-6 border-b border-gray-200">
                <div className="flex items-center gap-1"><Calendar className="w-3 h-3 sm:w-4 sm:h-4" /><span>{formatDate(berita.created_at)}</span></div>
                <div className="flex items-center gap-1"><Clock className="w-3 h-3 sm:w-4 sm:h-4" /><span>{formatTime(berita.created_at)} WIB</span></div>
              </div>
            </div>
            <div 
              ref={contentRef}
              className={`prose prose-sm sm:prose-base md:prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap transition-all duration-500 ${
                contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="text-sm sm:text-base">{berita.content}</p>
            </div>
            
            {berita.documents && berita.documents.length > 0 && (
              <div ref={documentsRef} className={`border-t border-gray-200 pt-4 md:pt-6 mt-4 md:mt-6 transition-all duration-500 delay-200 ${
                documentsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 md:mb-4 flex items-center gap-2">
                  <Paperclip className="w-4 h-4 sm:w-5 sm:h-5" />
                  File Lampiran ({berita.documents.length})
                </h3>
                {documentsVisible ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {berita.documents.map((doc, index) => (
                      <a 
                        key={doc.id} 
                        href={`${APP_URL}/api/documents/${doc.id}/download`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="inline-flex items-center gap-3 p-3 border rounded-lg hover:border-teal-300 transform transition-all duration-200 hover:scale-105"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="text-teal-600 flex-shrink-0"><Download className="w-4 h-4 sm:w-5 sm:h-5" /></div>
                        <div><p className="text-xs sm:text-sm font-medium text-gray-900 truncate">{doc.original_name}</p></div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {[...Array(berita.documents.length)].map((_, index) => (
                      <div key={index} className="inline-flex items-center gap-3 p-3 border rounded-lg bg-gray-100 animate-pulse">
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            <div className={`flex items-center justify-end mt-6 md:mt-8 pt-4 md:pt-6 border-t border-gray-200 transition-all duration-700 delay-300 ${
              contentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <button onClick={handleShare} className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-teal-100 text-teal-600 hover:bg-teal-200 transition-all duration-200 hover:scale-105">
                <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm font-medium">Bagikan</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BeritaDetail;