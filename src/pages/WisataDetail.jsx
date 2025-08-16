import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Camera, MapPin, Phone, ExternalLink, Clock } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const WisataDetail = () => {
  // Ambil 'slug' dari URL
  const { slug } = useParams();
  
  // Fetch data untuk satu wisata berdasarkan slug
  const { data: wisata, loading, error } = useFetch(`/posts/${slug}`);
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  // Lazy loading state
  const [loadedImages, setLoadedImages] = useState(new Set());
  const imageRefs = useRef({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [wisata]);

  // Intersection Observer untuk lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imageId = entry.target.dataset.imageId;
            if (imageId && !loadedImages.has(imageId)) {
              setLoadedImages(prev => new Set([...prev, imageId]));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    Object.values(imageRefs.current).forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [wisata, loadedImages]);

  // --- HANDLERS ---
  const handleShare = () => {
    if (navigator.share && wisata) {
      navigator.share({
        title: wisata.title,
        text: wisata.content.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link wisata berhasil disalin!');
    }
  };

  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error || !wisata) return <p className="text-center my-10 text-red-500">Gagal memuat data wisata atau wisata tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 pt-8 pb-4">
        <Link to="/informasi/wisata" className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Kembali ke Daftar Wisata</span>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 pb-8">
        <article className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="p-6 md:p-8">
            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-tight">
              {wisata.title}
            </h1>

            {/* Alamat (Pindah ke bagian atas) */}
            {wisata.wisata_detail && wisata.wisata_detail.alamat ? (
              <div className="flex items-start gap-2 text-gray-600 mb-6 pb-6 border-b border-gray-200">
                <MapPin className="w-5 h-5 mt-1 text-teal-600 flex-shrink-0" />
                <div>
                  <p className="text-sm leading-relaxed">{wisata.wisata_detail.alamat}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
                <MapPin className="w-4 h-4" />
                <span>Nagari Sundata Selatan</span>
              </div>
            )}

            {/* Description */}
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8 whitespace-pre-wrap">
              <p>{wisata.content}</p>
            </div>

            {/* Gallery (Dinamis) */}
            {wisata.photos && wisata.photos.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Galeri Foto ({wisata.photos.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {wisata.photos.map((photo) => (
                    <div 
                      key={photo.id} 
                      className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100"
                      ref={el => imageRefs.current[photo.id] = el}
                      data-image-id={photo.id}
                    >
                      {loadedImages.has(photo.id.toString()) ? (
                        <img 
                          src={`${APP_URL}/storage/${photo.photo_path}`} 
                          alt={`${wisata.title} - Foto`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/800x450/EBF4FA/333333?text=Foto+Wisata';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-200 animate-pulse">
                          <div className="flex flex-col items-center">
                            <Camera className="w-8 h-8 text-gray-400 mb-2" />
                            <span className="text-sm text-gray-500">Memuat...</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Information (Dinamis) - Tanpa Alamat karena sudah dipindah */}
            {wisata.wisata_detail && (wisata.wisata_detail.nomor_telepon || wisata.wisata_detail.website || wisata.wisata_detail.jam_buka || wisata.wisata_detail.harga_tiket) && (
              <div className="border-t border-gray-200 pt-6 mb-6">
                <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border-l-4 border-teal-500">
                  <p className="text-sm text-gray-600 mb-3 font-medium">Informasi Kontak & Detail:</p>
                  
                  {wisata.wisata_detail.nomor_telepon && (
                    <div className="flex items-center text-gray-700 mb-4">
                      <Phone className="w-5 h-5 mr-3 text-teal-600" />
                      <div>
                        <p className="font-semibold">Narahubung</p>
                        <p className="text-sm text-gray-600">{wisata.wisata_detail.nomor_telepon}</p>
                      </div>
                    </div>
                  )}
                  
                  {wisata.wisata_detail.website && (
                    <div className="flex items-center text-gray-700 mb-4">
                      <ExternalLink className="w-5 h-5 mr-3 text-teal-600" />
                      <div>
                        <p className="font-semibold">Link Terkait</p>
                        <a 
                          href={wisata.wisata_detail.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-sm text-teal-600 hover:text-teal-700 underline"
                        >
                          Kunjungi Website
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Jika ada informasi jam buka */}
                  {wisata.wisata_detail.jam_buka && (
                    <div className="flex items-center text-gray-700 mb-4">
                      <Clock className="w-5 h-5 mr-3 text-teal-600" />
                      <div>
                        <p className="font-semibold">Jam Buka</p>
                        <p className="text-sm text-gray-600">{wisata.wisata_detail.jam_buka}</p>
                      </div>
                    </div>
                  )}

                  {/* Jika ada informasi harga tiket */}
                  {wisata.wisata_detail.harga_tiket && (
                    <div className="flex items-center text-gray-700">
                      <svg className="w-5 h-5 mr-3 text-teal-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                      <div>
                        <p className="font-semibold">Harga Tiket</p>
                        <p className="text-sm text-gray-600">{wisata.wisata_detail.harga_tiket}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Share Button */}
            <div className="flex items-center justify-end pt-6 border-t border-gray-200">
              <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-600 hover:bg-teal-200 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span className="text-sm font-medium">Bagikan</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default WisataDetail;