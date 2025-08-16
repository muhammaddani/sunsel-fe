import React, { useState, useEffect } from 'react';

function PendudukForm({ initialData, options, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    nik: '', no_kk: '', nama_lengkap: '', jenis_kelamin: 'Laki-laki', tanggal_lahir: '',
    jorong_id: '', agama_id: '', pekerjaan_id: '',
    pendidikan_terakhir_id: '', pendidikan_ditempuh_id: ''
  });

  useEffect(() => {
    if (initialData) {
      // Pastikan semua field ada, jika tidak, berikan nilai default
      const dataToSet = { ...formData, ...initialData };
      setFormData(dataToSet);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Render helper untuk dropdown
  const renderSelect = (name, label, items, valueKey = 'id', labelKey) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <select id={name} name={name} value={formData[name]} onChange={handleChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
        <option value="">-- Pilih {label} --</option>
        {items.map(item => (
          <option key={item[valueKey]} value={item[valueKey]}>
            {item[labelKey]}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-bold mb-4">{initialData ? 'Edit' : 'Tambah'} Data Penduduk</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Kolom 1 */}
          <div className="space-y-4">
            <div>
              <label htmlFor="nik">NIK</label>
              <input type="text" name="nik" value={formData.nik} onChange={handleChange} required className="w-full p-2 border rounded" maxLength="16" />
            </div>
            <div>
              <label htmlFor="no_kk">No. KK</label>
              <input type="text" name="no_kk" value={formData.no_kk} onChange={handleChange} required className="w-full p-2 border rounded" maxLength="16" />
            </div>
            <div>
              <label htmlFor="nama_lengkap">Nama Lengkap</label>
              <input type="text" name="nama_lengkap" value={formData.nama_lengkap} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
            <div>
              <label>Jenis Kelamin</label>
              <select name="jenis_kelamin" value={formData.jenis_kelamin} onChange={handleChange} className="w-full p-2 border rounded">
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>
            <div>
              <label htmlFor="tanggal_lahir">Tanggal Lahir</label>
              <input type="date" name="tanggal_lahir" value={formData.tanggal_lahir} onChange={handleChange} required className="w-full p-2 border rounded" />
            </div>
          </div>
          {/* Kolom 2 */}
          <div className="space-y-4">
            {renderSelect('jorong_id', 'Jorong', options.jorongs, 'id', 'nama_jorong')}
            {renderSelect('agama_id', 'Agama', options.agamas, 'id', 'nama_agama')}
            {renderSelect('pekerjaan_id', 'Pekerjaan', options.pekerjaans, 'id', 'nama_pekerjaan')}
            {renderSelect('pendidikan_terakhir_id', 'Pendidikan Terakhir (Ijazah)', options.pendidikan_terakhirs, 'id', 'nama_jenjang')}
            {renderSelect('pendidikan_ditempuh_id', 'Pendidikan Ditempuh Saat Ini', options.pendidikan_ditempuhs, 'id', 'nama_jenjang')}
          </div>
          
          <div className="md:col-span-2 flex justify-end space-x-2 mt-4">
            <button type="button" onClick={onClose} className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400">
              Batal
            </button>
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PendudukForm;