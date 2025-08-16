import React, { useState, useEffect } from 'react';

const StaffForm = ({ onSubmit, initialData = {} }) => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    setName(initialData.name || '');
    setPosition(initialData.position || '');
    setPhoto(null); // Reset input file setiap kali form dibuka
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('position', position);
    if (photo) {
      formData.append('photo', photo);
    }
    // Untuk update, kita perlu menambahkan method spoofing karena HTML form tidak mendukung PUT
    if (initialData.id) {
        formData.append('_method', 'PUT');
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="position" className="block text-sm font-medium text-gray-700 mb-1">Jabatan</label>
        <input
          type="text"
          id="position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="photo" className="block text-sm font-medium text-gray-700 mb-1">Foto</label>
        <input
          type="file"
          id="photo"
          onChange={(e) => setPhoto(e.target.files[0])}
          className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {initialData.photo && !photo && <p className="text-xs text-gray-500 mt-1">Kosongkan jika tidak ingin mengubah foto.</p>}
      </div>
      <div className="flex justify-end">
        <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
          Simpan
        </button>
      </div>
    </form>
  );
};

export default StaffForm;