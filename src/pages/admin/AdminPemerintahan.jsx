import React, { useState, useEffect } from 'react';
import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import axiosClient from '../../api/axios';
import Modal from '../../components/Modal';
import StaffForm from '../../components/StaffForm';

const AdminPemerintahan = () => {
  const { data: staff, loading, error, setData } = useFetch('/staff');
  const { data: strukturData, loading: strukturLoading, setData: setStrukturData } = useFetch('/struktur-organisasi');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [isStrukturModalOpen, setIsStrukturModalOpen] = useState(false);
  const [strukturImage, setStrukturImage] = useState(null);
  const [strukturPreview, setStrukturPreview] = useState(null);

  // Update preview ketika strukturData berubah
  useEffect(() => {
    if (strukturData?.gambar) {
      setStrukturPreview(strukturData.gambar);
    }
  }, [strukturData]);

  const handleOpenModal = (staffMember = null) => {
    setEditingStaff(staffMember);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingStaff(null);
    setIsModalOpen(false);
  };

  const handleOpenStrukturModal = () => {
    setStrukturPreview(strukturData?.gambar || null);
    setStrukturImage(null);
    setIsStrukturModalOpen(true);
  };

  const handleCloseStrukturModal = () => {
    setStrukturImage(null);
    setStrukturPreview(strukturData?.gambar || null);
    setIsStrukturModalOpen(false);
  };

  const handleStrukturImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert('File terlalu besar. Maksimal 2MB.');
        e.target.value = '';
        return;
      }
      setStrukturImage(file);
      const reader = new FileReader();
      reader.onload = (e) => setStrukturPreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleStrukturSubmit = async (e) => {
    e.preventDefault();
    if (!strukturImage && !strukturData?.gambar) {
      alert('Pilih gambar bagan struktur organisasi terlebih dahulu.');
      return;
    }

    try {
      const formData = new FormData();
      if (strukturImage) {
        formData.append('gambar', strukturImage);
      }

      const response = await axiosClient.post('/struktur-organisasi', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Update strukturData dengan response yang tepat
      const updatedData = {
        ...response.data,
        gambar: response.data.image_path ? `/storage/${response.data.image_path}` : response.data.gambar
      };

      setStrukturData(updatedData);
      setStrukturPreview(updatedData.gambar);
      handleCloseStrukturModal();
      alert('Bagan struktur organisasi berhasil diperbarui!');
    } catch (err) {
      console.error('Error details:', err.response || err);
      alert('Gagal menyimpan bagan struktur. Pastikan file tidak lebih dari 2MB.');
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingStaff) {
        // Update data: Gunakan POST karena ada file
        const response = await axiosClient.post(`/staff/${editingStaff.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setData(staff.map(s => s.id === editingStaff.id ? response.data : s));
      } else {
        // Tambah data baru
        const response = await axiosClient.post('/staff', formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        setData([...staff, response.data]);
      }
      handleCloseModal();
    } catch (err) {
      alert('Gagal menyimpan data. Pastikan file tidak lebih dari 2MB.');
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus perangkat ini?')) {
      try {
        await axiosClient.delete(`/staff/${id}`);
        setData(staff.filter(s => s.id !== id));
      } catch (err) {
        alert('Gagal menghapus data.');
      }
    }
  };

  const handleDeleteStruktur = async () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus bagan struktur organisasi?')) {
      try {
        await axiosClient.delete('/struktur-organisasi');
        setStrukturData(null);
        setStrukturPreview(null);
        alert('Bagan struktur organisasi berhasil dihapus!');
      } catch (err) {
        alert('Gagal menghapus bagan struktur.');
        console.error(err);
      }
    }
  };

  if (loading || strukturLoading) return <Spinner />;
  if (error) return <p className="text-red-500">Gagal memuat data.</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Kelola Struktur Organisasi</h1>
      
      {/* Section Bagan Struktur Organisasi */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        
        {strukturData?.gambar ? (
          <div className="text-center">
            <img 
              src={strukturData.gambar} 
              alt="Bagan Struktur Organisasi"
              className="max-w-full h-auto mx-auto border rounded-lg shadow-sm"
              style={{ maxHeight: '400px' }}
            />
            
            
            <div className="flex justify-center space-x-3 mt-4">
              <button 
                onClick={handleOpenStrukturModal}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
              >
                Edit Bagan
              </button>
              <button 
                onClick={handleDeleteStruktur}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
              >
                Hapus
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" />
              </svg>
            </div>
            <p className="text-gray-500 text-lg font-medium">Belum Ada Bagan Struktur Organisasi</p>
            <p className="text-gray-400 text-sm mb-4">
              Unggah gambar bagan struktur organisasi nagari untuk ditampilkan kepada masyarakat
            </p>
            <button 
              onClick={handleOpenStrukturModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Tambah Bagan Sekarang
            </button>
          </div>
        )}
      </div>

      {/* Section Kelola Perangkat */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Kelola Perangkat Nagari</h2>
          <button 
            onClick={() => handleOpenModal()} 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
          >
            Tambah Perangkat
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-3 text-left">Nama</th>
                <th className="border p-3 text-left">Jabatan</th>
                <th className="border p-3 text-center">Foto</th>
                <th className="border p-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {staff?.map(person => (
                <tr key={person.id} className="hover:bg-gray-50">
                  <td className="border p-3">{person.name}</td>
                  <td className="border p-3">{person.position}</td>
                  <td className="border p-3 text-center">
                    {person.photo ? (
                      <img 
                          src={`${import.meta.env.VITE_APP_URL}/storage/${person.photo}`} 
                          alt={person.name}
                          className="w-12 h-12  mx-auto object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded-full mx-auto flex items-center justify-center">
                        <span className="text-gray-400 text-xs">No Photo</span>
                      </div>
                    )}
                  </td>
                  <td className="border p-3 text-center">
                    <button 
                      onClick={() => handleOpenModal(person)} 
                      className="text-blue-500 hover:underline mr-3"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(person.id)} 
                      className="text-red-500 hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {(!staff || staff.length === 0) && (
                <tr>
                  <td colSpan="4" className="border p-6 text-center text-gray-500">
                    Belum ada data perangkat nagari
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal untuk Form Perangkat */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        title={editingStaff ? 'Edit Perangkat' : 'Tambah Perangkat Baru'}
      >
        <StaffForm onSubmit={handleSubmit} initialData={editingStaff || {}} />
      </Modal>

      {/* Modal untuk Upload/Edit Bagan Struktur */}
      <Modal 
        isOpen={isStrukturModalOpen} 
        onClose={handleCloseStrukturModal} 
        title={strukturData?.gambar ? "Ubah Bagan Struktur Organisasi" : "Upload Bagan Struktur Organisasi"}
      >
        <form onSubmit={handleStrukturSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pilih Gambar Bagan Struktur
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleStrukturImageChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required={!strukturData?.gambar}
            />
            <p className="text-xs text-gray-500 mt-1">
              Format: JPG, PNG, GIF, WebP. Maksimal 2MB.
            </p>
          </div>

          {strukturPreview && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preview:
              </label>
              <div className="max-h-64 overflow-hidden rounded-md border">
                <img 
                  src={strukturPreview} 
                  alt="Preview"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleCloseStrukturModal}
              className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200"
            >
              Batal
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
            >
              {strukturData?.gambar ? 'Simpan Perubahan' : 'Simpan Bagan'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminPemerintahan;