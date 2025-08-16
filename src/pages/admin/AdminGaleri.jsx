// src/pages/admin/AdminGaleri.jsx
import React, { useState, useEffect, useCallback } from 'react';
import axiosClient from '../../api/axios';
import Spinner from '../../components/Spinner';

function AdminGaleri() {
  const [galleries, setGalleries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', description: '', image: null });

  const fetchGalleries = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axiosClient.get('/galleries');
      setGalleries(response.data);
    } catch (error) { console.error(error); } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchGalleries(); }, [fetchGalleries]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('image', formData.image);

    try {
      await axiosClient.post('/galleries', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Upload berhasil!');
      fetchGalleries();
      // Reset form
      setFormData({ title: '', description: '', image: null });
      e.target.reset();
    } catch (error) {
      alert('Upload gagal.');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus item ini?')) {
      try {
        await axiosClient.delete(`/galleries/${id}`);
        fetchGalleries();
      } catch (error) { alert('Gagal menghapus.'); }
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Kelola Galeri</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8">
        {/* Form Inputs: title, description, image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label>Judul</label><input type="text" name="title" onChange={handleInputChange} required className="w-full p-2 border rounded"/></div>
          <div className="md:col-span-2"><label>Deskripsi</label><textarea name="description" onChange={handleInputChange} className="w-full p-2 border rounded"></textarea></div>
          <div className="md:col-span-2"><label>File Gambar</label><input type="file" name="image" onChange={handleFileChange} required className="w-full p-2 border rounded"/></div>
        </div>
        <button type="submit" className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Upload</button>
      </form>
      
      {loading ? <Spinner /> : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleries.map(item => (
            <div key={item.id} className="relative group">
              <img src={`${import.meta.env.VITE_APP_URL}/storage/${item.image_path.replace('public/', '')}`} alt={item.title} className="w-full h-48 object-cover rounded-lg"/>
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleDelete(item.id)} className="text-white bg-red-600 px-3 py-1 rounded">Hapus</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default AdminGaleri;