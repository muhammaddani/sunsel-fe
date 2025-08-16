import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const PostForm = ({ onSubmit, initialData }) => {
  // State untuk field teks
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState('berita');
  
  // State untuk file BARU yang akan diupload
  const [newPhoto, setNewPhoto] = useState(null); // single photo
  const [newPhotos, setNewPhotos] = useState([]); // multiple photos
  const [newDocuments, setNewDocuments] = useState([]); // multiple documents
  
  // State untuk file LAMA yang sudah ada (dari initialData)
  const [existingPhoto, setExistingPhoto] = useState(null);
  const [existingPhotos, setExistingPhotos] = useState([]);
  const [existingDocuments, setExistingDocuments] = useState([]);
  
  // State untuk preview
  const [photoPreview, setPhotoPreview] = useState(null);
  const [newPhotosPreview, setNewPhotosPreview] = useState([]);
  const [newDocumentsPreview, setNewDocumentsPreview] = useState([]);
  
  // State untuk kontak wisata
  const [contactPhone, setContactPhone] = useState('');
  const [contactAddress, setContactAddress] = useState('');
  const [contactWebsite, setContactWebsite] = useState('');
  
  const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:8000';

  useEffect(() => {
    // Reset semua state saat initialData berubah
    setTitle(initialData?.title || '');
    setContent(initialData?.content || '');
    setType(initialData?.type || 'berita');
    
    // Reset file baru
    setNewPhoto(null);
    setNewPhotos([]);
    setNewDocuments([]);
    setNewPhotosPreview([]);
    setNewDocumentsPreview([]);
    
    // PERBAIKAN: Tampilkan foto lama dengan URL yang benar
    if (initialData?.photo || initialData?.image) {
      const photoPath = initialData?.photo || initialData?.image;
      const photoUrl = photoPath.startsWith('http') ? photoPath : `${APP_URL}/storage/${photoPath}`;
      setExistingPhoto(photoUrl);
      setPhotoPreview(photoUrl);
    } else {
      setExistingPhoto(null);
      setPhotoPreview(null);
    }
    
    // Tampilkan daftar file lama
    setExistingPhotos(initialData?.photos || []);
    setExistingDocuments(initialData?.documents || []);
    
    // Isi form kontak
    setContactPhone(initialData?.wisata_detail?.nomor_telepon || initialData?.wisataDetail?.nomor_telepon || '');
    setContactAddress(initialData?.wisata_detail?.alamat || initialData?.wisataDetail?.alamat || '');
    setContactWebsite(initialData?.wisata_detail?.website || initialData?.wisataDetail?.website || '');
  }, [initialData, APP_URL]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ 
      title, 
      content, 
      type, 
      photo: newPhoto, 
      newPhotos, 
      newDocuments,
      existingPhotos, 
      existingDocuments,
      contact_phone: contactPhone,
      contact_address: contactAddress,
      contact_website: contactWebsite,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setNewPhoto(file);

    if (file) {
      setPhotoPreview(URL.createObjectURL(file));
      setExistingPhoto(null); // Clear existing photo when new one is selected
    } else {
      // If no new file, restore existing photo
      if (existingPhoto) {
        setPhotoPreview(existingPhoto);
      } else {
        setPhotoPreview(null);
      }
    }
  };

  const handlePhotosChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Add new files to existing photos array
    setNewPhotos(prev => [...prev, ...files]);

    // Create previews for new files
    const newPreviews = files.map((file, index) => ({
      id: `new-photo-${Date.now()}-${index}`,
      url: URL.createObjectURL(file),
      file: file,
      isNew: true
    }));

    setNewPhotosPreview(prev => [...prev, ...newPreviews]);
    
    // Clear the input so the same file can be selected again if needed
    e.target.value = '';
  };

  const handleDocumentsChange = (e) => {
    const files = Array.from(e.target.files);
    
    // Add new files to existing documents array
    setNewDocuments(prev => [...prev, ...files]);

    // Create previews for new files
    const newPreviews = files.map((file, index) => ({
      id: `new-${Date.now()}-${index}`,
      name: file.name,
      size: file.size,
      file: file,
      isNew: true
    }));

    setNewDocumentsPreview(prev => [...prev, ...newPreviews]);
    
    // Clear the input so the same file can be selected again if needed
    e.target.value = '';
  };

  const handleRemovePhoto = () => {
    setPhotoPreview(null);
    setNewPhoto(null);
    setExistingPhoto(null);
    // Reset file input
    const photoInput = document.getElementById('photo');
    if (photoInput) photoInput.value = '';
  };

  const handleRemoveExistingPhoto = (photoId) => {
    setExistingPhotos(prev => prev.filter(photo => photo.id !== photoId));
  };

  const handleRemoveNewPhoto = (photoId) => {
    // Remove from preview
    setNewPhotosPreview(prev => prev.filter(photo => photo.id !== photoId));
    
    // Remove from photos array
    const photoToRemove = newPhotosPreview.find(photo => photo.id === photoId);
    if (photoToRemove && photoToRemove.file) {
      setNewPhotos(prev => prev.filter(photo => photo !== photoToRemove.file));
    }
  };

  const handleRemoveExistingDocument = (documentId) => {
    setExistingDocuments(prev => prev.filter(doc => doc.id !== documentId));
  };

  const handleRemoveNewDocument = (documentId) => {
    // Remove from preview
    setNewDocumentsPreview(prev => prev.filter(doc => doc.id !== documentId));
    
    // Remove from documents array
    const docToRemove = newDocumentsPreview.find(doc => doc.id === documentId);
    if (docToRemove && docToRemove.file) {
      setNewDocuments(prev => prev.filter(doc => doc !== docToRemove.file));
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (fileName) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'pdf':
        return '📄';
      case 'doc':
      case 'docx':
        return '📝';
      case 'xls':
      case 'xlsx':
        return '📊';
      case 'ppt':
      case 'pptx':
        return '📋';
      default:
        return '📎';
    }
  };

  // Function to check if current type supports documents
  const supportsDocuments = () => {
    return type === 'berita' || type === 'pengumuman'; // Both berita and pengumuman support documents
  };

  // Function to check if current type supports photos
  const supportsPhoto = () => {
    return type !== 'pengumuman'; // All except pengumuman support photos
  };

  // PERBAIKAN: Fungsi untuk mendapatkan URL foto yang benar, khususnya untuk wisata
  const getPhotoUrl = (photo) => {
    // Jika photo adalah object dengan property photo_path (dari tabel post_photos)
    if (photo && typeof photo === 'object' && photo.photo_path) {
      return photo.photo_path.startsWith('http') 
        ? photo.photo_path 
        : `${APP_URL}/storage/${photo.photo_path}`;
    }
    
    // Jika photo adalah object dengan property photo (fallback)
    if (photo && typeof photo === 'object' && photo.photo) {
      return photo.photo.startsWith('http') 
        ? photo.photo 
        : `${APP_URL}/storage/${photo.photo}`;
    }
    
    // Jika photo adalah string path langsung
    if (photo && typeof photo === 'string') {
      return photo.startsWith('http') 
        ? photo 
        : `${APP_URL}/storage/${photo}`;
    }
    
    // Default fallback
    return `${APP_URL}/storage/default-image.jpg`;
  };

  return (
    <div className="max-h-[80vh] overflow-y-auto p-1">
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Judul <span className="text-red-500">*</span>
          </label>
          <input
            type="text" 
            id="title" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
            Tipe <span className="text-red-500">*</span>
          </label>
          <select
            id="type" 
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="berita">Berita</option>
            <option value="pengumuman">Pengumuman</option>
            <option value="wisata">Wisata</option>
          </select>
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
            Konten <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content" 
            rows="6" 
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm resize-y focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder={
              type === 'wisata' ? 'Deskripsi tempat wisata, fasilitas, dll...' : 
              type === 'pengumuman' ? 'Isi pengumuman, dapat dilampirkan dokumen pendukung...' : 
              'Tulis konten di sini...'
            }
            required
          />
        </div>

        {/* Section Media Upload - Show based on type */}
        {(supportsPhoto() || supportsDocuments()) && (
          <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <span className="mr-2">📎</span>
              {type === 'pengumuman' ? 'Lampiran Dokumen' : 'Media dan Lampiran'}
            </h3>
            
            <div className={`grid grid-cols-1 ${supportsPhoto() && supportsDocuments() ? 'lg:grid-cols-2' : ''} gap-4 lg:gap-6`}>
              {/* Photo Upload Section - Single for berita, Multiple for wisata */}
              {supportsPhoto() && (
                <div className="space-y-3">
                  <label htmlFor={type === 'wisata' ? 'photos' : 'photo'} className="block text-sm font-medium text-gray-700">
                    📷 Foto (Opsional) {type === 'wisata' ? '- Bisa pilih multiple' : ''}
                  </label>
                  <input
                    type="file" 
                    id={type === 'wisata' ? 'photos' : 'photo'}
                    onChange={type === 'wisata' ? handlePhotosChange : handlePhotoChange}
                    accept="image/*"
                    multiple={type === 'wisata'}
                    className="w-full p-2 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 focus:ring-2 focus:ring-blue-500"
                  />
                  
                  {/* Single Photo Preview for berita */}
                  {type !== 'wisata' && photoPreview && (
                    <div className="relative">
                      <div className="bg-white p-3 rounded-lg border shadow-sm">
                        <img 
                          src={photoPreview} 
                          alt="Preview foto" 
                          className="w-full max-h-48 object-cover rounded-lg border"
                        />
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm text-gray-600">
                            {newPhoto ? (
                              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                                Foto Baru
                              </span>
                            ) : (
                              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                Foto Existing
                              </span>
                            )}
                          </span>
                          <button
                            type="button"
                            onClick={handleRemovePhoto}
                            className="bg-red-100 hover:bg-red-200 text-red-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold transition-colors"
                            title="Hapus foto"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Multiple Photos Preview for wisata */}
                  {type === 'wisata' && (existingPhotos.length > 0 || newPhotosPreview.length > 0) && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-700">
                        Foto Terlampir ({existingPhotos.length + newPhotosPreview.length})
                      </h4>
                      <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                        {/* Existing Photos */}
                        {existingPhotos.map((photo, index) => (
                          <div key={`existing-${photo.id || index}`} className="relative">
                            <div className="bg-white p-2 rounded-lg border shadow-sm">
                              <img 
                                src={getPhotoUrl(photo)} 
                                alt="Foto existing" 
                                className="w-full h-24 object-cover rounded border"
                              />
                              <div className="flex justify-between items-center mt-1">
                                <span className="bg-blue-100 text-blue-800 px-1 py-0.5 rounded text-xs">
                                  Existing
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveExistingPhoto(photo.id || index)}
                                  className="bg-red-100 hover:bg-red-200 text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold transition-colors"
                                  title="Hapus foto"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {/* New Photos */}
                        {newPhotosPreview.map((photo) => (
                          <div key={photo.id} className="relative">
                            <div className="bg-white p-2 rounded-lg border shadow-sm">
                              <img 
                                src={photo.url} 
                                alt="Preview foto baru" 
                                className="w-full h-24 object-cover rounded border"
                              />
                              <div className="flex justify-between items-center mt-1">
                                <span className="bg-green-100 text-green-800 px-1 py-0.5 rounded text-xs">
                                  New
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveNewPhoto(photo.id)}
                                  className="bg-red-100 hover:bg-red-200 text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold transition-colors"
                                  title="Hapus foto"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              {/* Multiple Documents Upload Section - For berita and pengumuman */}
              {supportsDocuments() && (
                <div className="space-y-3">
                  <label htmlFor="documents" className="block text-sm font-medium text-gray-700">
                    📄 Dokumen (Opsional)
                    {type === 'pengumuman' && (
                      <span className="block text-xs text-gray-500 mt-1">
                        Lampirkan dokumen pendukung seperti surat edaran, formulir, dll.
                      </span>
                    )}
                  </label>
                  <input
                    type="file" 
                    id="documents"
                    onChange={handleDocumentsChange}
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
                    multiple
                    className={`w-full p-2 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium ${
                      type === 'pengumuman' 
                        ? 'file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100 focus:ring-2 focus:ring-orange-500' 
                        : 'file:bg-green-50 file:text-green-700 hover:file:bg-green-100 focus:ring-2 focus:ring-green-500'
                    }`}
                  />
                  <p className="text-xs text-gray-500">
                    Format yang didukung: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX (bisa pilih multiple file)
                  </p>
                  
                  {/* Documents Preview */}
                  {(existingDocuments.length > 0 || newDocumentsPreview.length > 0) && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-700">
                        Dokumen Terlampir ({existingDocuments.length + newDocumentsPreview.length})
                      </h4>
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {/* Existing Documents */}
                        {existingDocuments.map((doc, index) => (
                          <div key={`existing-doc-${doc.id || index}`} className="relative">
                            <div className="bg-white p-3 rounded-lg border shadow-sm">
                              <div className="flex items-center space-x-3">
                                <span className="text-2xl flex-shrink-0">{getFileIcon(doc.original_name || doc.name)}</span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 truncate">
                                    {doc.original_name || doc.name}
                                  </p>
                                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                      File existing
                                    </span>
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveExistingDocument(doc.id || index)}
                                  className="bg-red-100 hover:bg-red-200 text-red-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold transition-colors flex-shrink-0"
                                  title="Hapus dokumen"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}

                        {/* New Documents */}
                        {newDocumentsPreview.map((doc) => (
                          <div key={doc.id} className="relative">
                            <div className="bg-white p-3 rounded-lg border shadow-sm">
                              <div className="flex items-center space-x-3">
                                <span className="text-2xl flex-shrink-0">{getFileIcon(doc.name)}</span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 truncate">
                                    {doc.name}
                                  </p>
                                  <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                                    <span className={`px-2 py-1 rounded ${
                                      type === 'pengumuman' 
                                        ? 'bg-orange-100 text-orange-800' 
                                        : 'bg-green-100 text-green-800'
                                    }`}>
                                      File baru
                                    </span>
                                    {doc.size && (
                                      <span>{formatFileSize(doc.size)}</span>
                                    )}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveNewDocument(doc.id)}
                                  className="bg-red-100 hover:bg-red-200 text-red-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold transition-colors flex-shrink-0"
                                  title="Hapus dokumen"
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Contact Section for Tourism */}
        {type === 'wisata' && (
          <div className="bg-green-50 p-4 sm:p-6 rounded-xl border border-green-200">
            <h3 className="text-lg font-semibold text-green-800 mb-4 flex items-center">
              <span className="mr-2">📞</span>
              Informasi Kontak Wisata
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="contact_phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Telepon
                </label>
                <input
                  type="tel" 
                  id="contact_phone"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Contoh: +62 812-3456-7890"
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact_address" className="block text-sm font-medium text-gray-700 mb-2">
                  Alamat
                </label>
                <textarea
                  id="contact_address" 
                  rows="3"
                  value={contactAddress}
                  onChange={(e) => setContactAddress(e.target.value)}
                  placeholder="Alamat lengkap lokasi wisata"
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="contact_website" className="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  type="url" 
                  id="contact_website"
                  value={contactWebsite}
                  onChange={(e) => setContactWebsite(e.target.value)}
                  placeholder="https://website-wisata.com"
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-gray-200">
          <button 
            type="submit" 
            className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <span className="flex items-center justify-center">
              <span className="mr-2">💾</span>
              {initialData ? 'Update Data' : 'Simpan Data'}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;