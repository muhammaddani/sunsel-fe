import React, { useState, useEffect, useCallback } from 'react';
import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import axiosClient from '../../api/axios';
import Modal from '../../components/Modal';
import PostForm from '../../components/PostForm';

const AdminInformasi = () => {
  const { data: posts, loading, error, setData } = useFetch('/posts');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Fungsi untuk refresh data
  const refreshPosts = useCallback(() => {
    axiosClient.get('/posts').then(response => setData(response.data));
  }, [setData]);

  const handleOpenModal = (post = null) => {
    setEditingPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingPost(null);
    setIsModalOpen(false);
  };

  const handleSubmit = async (formDataFromForm) => {
  const data = new FormData();
  data.append('title', formDataFromForm.title);
  data.append('content', formDataFromForm.content);
  data.append('type', formDataFromForm.type);
  
  // Kirim foto tunggal (untuk berita/pengumuman)
  if (formDataFromForm.photo) {
    data.append('photo', formDataFromForm.photo);
  }

  // Kirim multi-dokumen (file baru)
  formDataFromForm.newDocuments.forEach((file, index) => {
    data.append(`documents[${index}]`, file);
  });

  // Kirim multi-foto (file baru)
  formDataFromForm.newPhotos.forEach((file, index) => {
    data.append(`photos[${index}]`, file);
  });

  // Kirim data kontak wisata
  if (formDataFromForm.type === 'wisata') {
    data.append('contact_phone', formDataFromForm.contact_phone || '');
    data.append('contact_address', formDataFromForm.contact_address || '');
    data.append('contact_website', formDataFromForm.contact_website || '');
  }

  try {
    if (editingPost) {
      data.append('_method', 'PUT');
      
      // Kirim daftar ID dokumen & foto lama yang ingin dipertahankan
      formDataFromForm.existingDocuments.forEach((doc, index) => {
        data.append(`existing_documents[${index}]`, doc.id);
      });
      formDataFromForm.existingPhotos.forEach((photo, index) => {
        data.append(`existing_photos[${index}]`, photo.id);
      });

      await axiosClient.post(`/posts/${editingPost.id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
    } else {
      await axiosClient.post('/posts', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
    }
    refreshPosts();
    handleCloseModal();
  } catch (err) {
    alert('Gagal menyimpan data.');
    console.error(err.response?.data);
  }
};

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus?')) {
      try {
        await axiosClient.delete(`/posts/${id}`);
        refreshPosts(); // Refresh data setelah berhasil
      } catch (err) { 
        alert('Gagal menghapus data.'); 
      }
    }
  };

  // Filter dan search posts
  const filteredPosts = posts?.filter(post => {
    // Filter berdasarkan tipe
    const typeMatch = filterType === 'all' || post.type === filterType;
    
    // Filter berdasarkan pencarian
    const searchMatch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    return typeMatch && searchMatch;
  });

  // Fungsi untuk mendapatkan badge warna berdasarkan tipe
  const getTypeBadge = (type) => {
    const badges = {
      berita: 'bg-blue-100 text-blue-800',
      pengumuman: 'bg-yellow-100 text-yellow-800', 
      wisata: 'bg-green-100 text-green-800'
    };
    return badges[type] || 'bg-gray-100 text-gray-800';
  };

  if (loading) return <Spinner />;
  if (error) return <p className="text-red-500">Gagal memuat data.</p>;

  return (
    <div className="p-4 sm:p-6">
      {/* Header - Responsif untuk mobile */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Kelola Informasi</h1>
        <button 
          onClick={() => handleOpenModal()} 
          className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base w-full sm:w-auto"
        >
          <span className="sm:hidden">+ Tambah Informasi Baru</span>
          <span className="hidden sm:inline">+ Tambah Baru</span>
        </button>
      </div>

      {/* Search Bar - Responsif */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Cari berdasarkan judul atau konten..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 pl-4 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Filter berdasarkan tipe - Responsif dengan scroll horizontal */}
      <div className="mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
              filterType === 'all' 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setFilterType('berita')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
              filterType === 'berita' 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Berita
          </button>
          <button
            onClick={() => setFilterType('pengumuman')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
              filterType === 'pengumuman' 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Pengumuman
          </button>
          <button
            onClick={() => setFilterType('wisata')}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
              filterType === 'wisata' 
                ? 'bg-blue-500 text-white shadow-md' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Wisata
          </button>
        </div>
      </div>
      
      {/* Data Container - Responsif: Tabel untuk desktop, Card untuk mobile */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Desktop Table - Hidden pada mobile */}
        <div className="hidden sm:block">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-50">
                <th className="border-b px-4 py-3 text-left font-semibold w-16">No</th>
                <th className="border-b px-4 py-3 text-left font-semibold">Judul</th>
                <th className="border-b px-4 py-3 text-left font-semibold">Tipe</th>
                <th className="border-b px-4 py-3 text-center font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredPosts?.map((post, index) => (
                <tr key={post.id} className="hover:bg-gray-50">
                  <td className="border-b px-4 py-3 text-sm text-gray-600">
                    {index + 1}
                  </td>
                  <td className="border-b px-4 py-3">
                    <div className="font-medium">{post.title}</div>
                    {post.content && (
                      <div className="text-sm text-gray-500 mt-1">
                        {post.content.substring(0, 100)}...
                      </div>
                    )}
                    {/* Tampilkan media sebagai bagian dari konten */}
                    <div className="flex gap-2 mt-2">
                      {post.photo && (
                        <span className="inline-block px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded">
                          📷 Foto
                        </span>
                      )}
                      {post.document && (
                        <span className="inline-block px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded">
                          📄 Dokumen
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="border-b px-4 py-3">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTypeBadge(post.type)}`}>
                      {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                    </span>
                  </td>
                  <td className="border-b px-4 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => handleOpenModal(post)} 
                        className="text-blue-500 hover:text-blue-700 font-medium text-sm"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(post.id)} 
                        className="text-red-500 hover:text-red-700 font-medium text-sm"
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPosts?.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center py-8 text-gray-500">
                    {searchQuery ? 
                      `Tidak ditemukan hasil untuk "${searchQuery}"` : 
                      (filterType === 'all' ? 'Belum ada data informasi.' : `Belum ada data ${filterType}.`)
                    }
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Card Layout - Tampil hanya pada mobile */}
        <div className="sm:hidden">
          {filteredPosts?.length === 0 ? (
            <div className="text-center py-8 text-gray-500 px-4">
              {searchQuery ? 
                `Tidak ditemukan hasil untuk "${searchQuery}"` : 
                (filterType === 'all' ? 'Belum ada data informasi.' : `Belum ada data ${filterType}.`)
              }
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredPosts?.map((post, index) => (
                <div key={post.id} className="p-4 hover:bg-gray-50 transition-colors duration-150">
                  {/* Header Card dengan nomor dan tipe */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        #{index + 1}
                      </span>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTypeBadge(post.type)}`}>
                        {post.type.charAt(0).toUpperCase() + post.type.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Konten Card */}
                  <div className="mb-3">
                    <h3 className="font-medium text-gray-900 mb-2 text-sm leading-relaxed">
                      {post.title}
                    </h3>
                    {post.content && (
                      <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                        {post.content.substring(0, 120)}...
                      </p>
                    )}
                    
                    {/* Media indicators */}
                    <div className="flex gap-2 mb-3">
                      {post.photo && (
                        <span className="inline-block px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded">
                          📷 Foto
                        </span>
                      )}
                      {post.document && (
                        <span className="inline-block px-2 py-1 text-xs bg-orange-100 text-orange-800 rounded">
                          📄 Dokumen
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleOpenModal(post)} 
                      className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(post.id)} 
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={editingPost ? 'Edit Informasi' : 'Tambah Informasi Baru'}
      >
        <PostForm onSubmit={handleSubmit} initialData={editingPost} />
      </Modal>
    </div>
  );
};

export default AdminInformasi;