import React, { useState, useEffect, useCallback } from 'react';
import useFetch from '../../hooks/useFetch';
import Spinner from '../../components/Spinner';
import axiosClient from '../../api/axios';

const AdminProfil = () => {
  // --- STATE UNTUK FORM ---
  const [visiText, setVisiText] = useState('');
  const [misiList, setMisiList] = useState(['']);
  const [deskripsiData, setDeskripsiData] = useState('');
  const [deskripsiImages, setDeskripsiImages] = useState([]);
  
  const { data: visiMisiApiData, loading: loadingVisiMisi, error: errorVisiMisi } = useFetch('/visi-misi');
  const { data: deskripsiApiData, loading: loadingDeskripsi, error: errorDeskripsi } = useFetch('/pages/sejarah-nagari');

  // --- EFEK UNTUK MENGISI FORM SETELAH DATA DITERIMA ---
  useEffect(() => {
    if (visiMisiApiData) {
      setVisiText(visiMisiApiData.visi || '');
      setMisiList(visiMisiApiData.misi?.length > 0 ? visiMisiApiData.misi : ['']);
    }
  }, [visiMisiApiData]);

  useEffect(() => {
    if (deskripsiApiData) {
      setDeskripsiData(deskripsiApiData.content || '');
      const imagesWithUrls = deskripsiApiData.images?.map(img => ({
          ...img,
          preview: `${import.meta.env.VITE_APP_URL}/storage/${img.image_path.replace('public/', '')}`
      })) || [];
      setDeskripsiImages(imagesWithUrls);
    }
  }, [deskripsiApiData]);
  
  // --- HANDLER UNTUK VISI & MISI ---
  const handleAddMisi = () => setMisiList([...misiList, '']);
  
  const handleMisiChange = (index, value) => {
    const newMisiList = [...misiList];
    newMisiList[index] = value;
    setMisiList(newMisiList);
  };

  const handleRemoveMisi = (index) => {
    if (misiList.length > 1) {
      const newMisiList = misiList.filter((_, i) => i !== index);
      setMisiList(newMisiList);
    }
  };

  const handleSaveVisiMisi = async () => {
    try {
      const payload = {
        visi: visiText,
        misi: misiList.filter(misi => misi.trim() !== '')
      };
      await axiosClient.put(`/visi-misi`, payload);
      alert('Visi & Misi berhasil disimpan!');
    } catch (err) {
      alert('Gagal menyimpan Visi & Misi.');
      console.error(err);
    }
  };

  // --- HANDLER UNTUK DESKRIPSI & GAMBAR ---
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      caption: ''
    }));
    setDeskripsiImages([...deskripsiImages, ...newImages]);
  };

  const handleRemoveImage = (index) => {
    setDeskripsiImages(deskripsiImages.filter((_, i) => i !== index));
  };

  const handleImageCaptionChange = (index, caption) => {
    const newImages = [...deskripsiImages];
    newImages[index].caption = caption;
    setDeskripsiImages(newImages);
  };

  const handleSaveDeskripsi = async () => {
    if (!deskripsiApiData) return alert("Data deskripsi belum termuat.");
    try {
      const formData = new FormData();
      formData.append('content', deskripsiData);
      formData.append('_method', 'PUT');

      deskripsiImages.forEach((image, index) => {
        if (image.file) { // Hanya kirim file baru (yang memiliki properti 'file')
          formData.append(`images[${index}]`, image.file);
          formData.append(`captions[${index}]`, image.caption || '');
        }
      });
      
      await axiosClient.post(`/pages/${deskripsiApiData.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Deskripsi Nagari berhasil disimpan!');
    } catch (err) {
      alert('Gagal menyimpan Deskripsi Nagari.');
      console.error(err.response?.data);
    }
  };

  if (loadingDeskripsi || loadingVisiMisi) return <Spinner />;
  if (errorDeskripsi || errorVisiMisi) return <p className="text-red-500">Gagal memuat data halaman.</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl md:text-3xl font-bold mb-8 border-b-2 pb-4">Kelola Profil Nagari</h1>
      
      {/* SECTION VISI & MISI */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-lg md:text-2xl font-semibold mb-6">Edit Visi & Misi</h2>
        <div className="mb-8">
          <label className="block text-base md:text-lg font-medium mb-3">Visi</label>
          <textarea value={visiText} onChange={(e) => setVisiText(e.target.value)}
            className="w-full p-4 border rounded-lg resize-none" rows="4" placeholder="Masukkan visi nagari..."/>
        </div>
        <div className="mb-8">
          <label className="block text-base md:text-lg font-medium mb-3">Misi</label>
          {misiList.map((misi, index) => (
            <div key={index} className="flex items-center space-x-3 mb-3">
              <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">{index + 1}</span>
              <textarea value={misi} onChange={(e) => handleMisiChange(index, e.target.value)}
                className="w-full p-3 border rounded-lg resize-none" rows="2" placeholder={`Masukkan misi ke-${index + 1}...`}/>
              {misiList.length > 1 && (
                <button onClick={() => handleRemoveMisi(index)} className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg">-</button>
              )}
            </div>
          ))}
          <button onClick={handleAddMisi} className="mt-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">+ Tambah Misi</button>
        </div>
        <button onClick={handleSaveVisiMisi} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">Simpan Visi & Misi</button>
      </div>

      {/* SECTION DESKRIPSI NAGARI */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg md:text-2xl font-semibold mb-6">Edit Deskripsi & Foto Nagari</h2>
        <div className="mb-6">
          <label className="block text-base md:text-lg font-medium mb-3">Deskripsi / Sejarah</label>
          <textarea value={deskripsiData} onChange={(e) => setDeskripsiData(e.target.value)}
            className="w-full p-4 border rounded-lg resize-none" rows="8" placeholder="Masukkan deskripsi atau sejarah nagari..."/>
        </div>
        <div className="mb-6">
          <label className="block text-base md:text-lg font-medium mb-3">Foto-foto Pendukung</label>
          <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload"/>
          <label htmlFor="image-upload" className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer inline-block">+ Tambah Foto</label>
          {deskripsiImages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {deskripsiImages.map((image, index) => (
                <div key={index} className="border p-3 rounded-lg">
                  <img src={image.preview} alt={`Preview ${index}`} className="w-full h-48 object-cover rounded-lg mb-2"/>
                  {/* <input type="text" value={image.caption || ''} onChange={(e) => handleImageCaptionChange(index, e.target.value)}
                    className="w-full p-2 border rounded-lg" placeholder="Keterangan foto..."/> */}
                  <button onClick={() => handleRemoveImage(index)} className="mt-2 text-red-500 text-sm hover:underline">Hapus Foto</button>
                </div>
              ))}
            </div>
          )}
        </div>
        <button onClick={handleSaveDeskripsi} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">Simpan Deskripsi & Foto</button>
      </div>
    </div>
  );
};

export default AdminProfil;