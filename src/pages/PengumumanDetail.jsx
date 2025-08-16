import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Calendar, Clock, Download, Paperclip } from 'lucide-react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const PengumumanDetail = () => {
  // Ambil 'slug' dari URL
  const { slug } = useParams();
  
  // Fetch data untuk satu pengumuman berdasarkan slug
  const { data: pengumuman, loading, error } = useFetch(`/posts/${slug}`);
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pengumuman]);

  // --- HANDLERS ---
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
  const formatTime = (dateString) => new Date(dateString).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  const handleShare = () => {
    if (navigator.share && pengumuman) {
      navigator.share({
        title: pengumuman.title,
        text: pengumuman.content.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link pengumuman berhasil disalin!');
    }
  };

  // --- RENDER LOGIC ---
  if (loading) return <Spinner />;
  if (error || !pengumuman) return <p className="text-center my-10 text-red-500">Gagal memuat pengumuman atau pengumuman tidak ditemukan.</p>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 pt-8 pb-4">
        <Link to="/informasi/pengumuman" className="flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Kembali ke Daftar Pengumuman</span>
        </Link>
      </div>
      <div className="max-w-4xl mx-auto px-4 pb-8">
        <article className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="p-6 md:p-8">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-tight">
              {pengumuman.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /><span>{formatDate(pengumuman.created_at)}</span></div>
              <div className="flex items-center gap-1"><Clock className="w-4 h-4" /><span>{formatTime(pengumuman.created_at)} WIB</span></div>
            </div>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
              <p>{pengumuman.content}</p>
            </div>
            
            {pengumuman.documents && pengumuman.documents.length > 0 && (
              <div className="border-t border-gray-200 pt-6 mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Paperclip className="w-5 h-5" />
                  File Lampiran ({pengumuman.documents.length})
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {pengumuman.documents.map((doc) => (
                    <a key={doc.id} href={`${APP_URL}/api/documents/${doc.id}/download`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 p-3 border rounded-lg hover:border-teal-300">
                      <div className="text-teal-600 flex-shrink-0"><Download className="w-5 h-5" /></div>
                      <div><p className="text-sm font-medium text-gray-900 truncate">{doc.original_name}</p></div>
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="flex items-center justify-end mt-8 pt-6 border-t border-gray-200">
              <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-600 hover:bg-teal-200">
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

export default PengumumanDetail;