import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Spinner from '../../components/Spinner';

function AdminLokasi() {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    latitude: '',
    longitude: '',
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/location');
        setFormData(response.data);
      } catch (error) {
        console.error("Gagal mengambil data lokasi:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLocation();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    // Dapatkan token dari local storage atau context
    const token = localStorage.getItem('authToken'); 

    try {
      const response = await axios.post('http://localhost:8000/api/location/update', formData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setMessage(response.data.message);
    } catch (error) {
      console.error("Gagal memperbarui lokasi:", error);
      setMessage('Terjadi kesalahan saat memperbarui data.');
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Pengaturan Lokasi Kantor</h2>
      {message && <div className="bg-green-200 text-green-800 p-3 rounded mb-4">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block font-medium">Nama Lokasi</label>
          <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="address" className="block font-medium">Alamat</label>
          <textarea name="address" id="address" value={formData.address} onChange={handleChange} className="w-full p-2 border rounded"></textarea>
        </div>
        <div>
          <label htmlFor="latitude" className="block font-medium">Latitude</label>
          <input type="text" name="latitude" id="latitude" value={formData.latitude} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
        <div>
          <label htmlFor="longitude" className="block font-medium">Longitude</label>
          <input type="text" name="longitude" id="longitude" value={formData.longitude} onChange={handleChange} className="w-full p-2 border rounded" />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Simpan Perubahan
        </button>
      </form>
    </div>
  );
}

export default AdminLokasi;