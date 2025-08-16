import React, { useState } from 'react';

const Kontak = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
    alert('Pesan telah dikirim!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Hubungi Kami</h1>
      <p className="text-center text-gray-600 mb-8">Silakan hubungi kami melalui informasi kontak di bawah ini</p>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* Informasi Kontak Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-center">Informasi Kontak</h2>
          <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <div className="text-gray-700 leading-relaxed space-y-2">
              <p><strong>Alamat:</strong> Jl. Lintas Sumatra, Nagari Sundata Selatan, Kecamatan Lubuk Sikaping, Kabupaten Pasaman Timur</p>
              <p><strong>Telepon/WA:</strong> 0812-3456-7890</p>
              <p><strong>Email:</strong> kontak@nagari.id</p>
            </div>
          </div>
        </div>

        {/* Kirim Pesan Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4 text-center">Kirim Pesan</h2>
          
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <label htmlFor="name" className="block text-gray-700 text-sm font-semibold mb-2">Nama</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>

            <div className="p-3 bg-gray-50 rounded-lg">
              <label htmlFor="email" className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>

            <div className="p-3 bg-gray-50 rounded-lg">
              <label htmlFor="message" className="block text-gray-700 text-sm font-semibold mb-2">Pesan</label>
              <textarea 
                id="message" 
                name="message"
                rows="4" 
                value={formData.message}
                onChange={handleInputChange}
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div className="p-3 bg-gray-50 rounded-lg text-center">
              <button 
                onClick={handleSubmit}
                className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kontak;