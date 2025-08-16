import React, { useEffect, useState, useCallback } from 'react';
import axiosClient from '../../api/axios';
import PendudukForm from '../../components/PendudukForm';
import Spinner from '../../components/Spinner';

function AdminPenduduk() {
  // --- STATE UNTUK DATA & UI ---
  const [penduduk, setPenduduk] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPenduduk, setEditingPenduduk] = useState(null);
  const [options, setOptions] = useState({
    jorongs: [],
    agamas: [],
    pekerjaans: [],
    pendidikan_terakhirs: [],
    pendidikan_ditempuhs: []
  });

  // --- STATE UNTUK SELECTION ---
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [isExporting, setIsExporting] = useState(false);

  // --- STATE UNTUK FILTER, SORT, & PAGINASI ---
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });
  const [filterJorong, setFilterJorong] = useState('');
  const [filterPendidikan, setFilterPendidikan] = useState('');
  const [filterPendidikanDitempuh, setFilterPendidikanDitempuh] = useState('');
  const [filterJenisKelamin, setFilterJenisKelamin] = useState('');
  const [filterUmur, setFilterUmur] = useState('');
  const [filterAgama, setFilterAgama] = useState('');
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  // --- FUNGSI FETCH DATA ---
  const fetchData = useCallback(async (params) => {
    setLoading(true);
    try {
      // Filter out empty params
      const cleanParams = Object.entries(params).reduce((acc, [key, value]) => {
        if (value !== '' && value !== null && value !== undefined) {
          acc[key] = value;
        }
        return acc;
      }, {});

      const response = await axiosClient.get('/penduduk', { params: cleanParams });
      setPenduduk(response.data.data);
      setPagination(response.data); 
      setError(null);
      // Reset selection saat data berubah
      setSelectedItems(new Set());
    } catch (err) {
      setError("Gagal mengambil data penduduk.");
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchOptions = useCallback(async () => {
    try {
      const response = await axiosClient.get('/penduduk/options');
      setOptions(response.data);
    } catch (err) {
      console.error("Gagal mengambil options:", err);
    }
  }, []);

  // --- EFEK & DATA FETCHING ---
  useEffect(() => {
    fetchOptions();
  }, [fetchOptions]);

  useEffect(() => {
    const params = { 
      page: currentPage, 
      search: searchTerm, 
      sort_by: sortConfig.key, 
      sort_direction: sortConfig.direction, 
      jorong_id: filterJorong, 
      pendidikan_terakhir_id: filterPendidikan, 
      pendidikan_ditempuh_id: filterPendidikanDitempuh, 
      jenis_kelamin: filterJenisKelamin, 
      umur: filterUmur, 
      agama_id: filterAgama 
    };
    const timerId = setTimeout(() => fetchData(params), 500); 
    return () => clearTimeout(timerId);
  }, [currentPage, searchTerm, sortConfig, filterJorong, filterPendidikan, filterPendidikanDitempuh, filterJenisKelamin, filterUmur, filterAgama, fetchData]);

  // --- HANDLER SELECTION ---
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(new Set(penduduk.map(p => p.id)));
    } else {
      setSelectedItems(new Set());
    }
  };

  const handleSelectItem = (id) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
  };

  const isAllSelected = penduduk.length > 0 && selectedItems.size === penduduk.length;
  const isIndeterminate = selectedItems.size > 0 && selectedItems.size < penduduk.length;

  // --- HANDLER EXPORT EXCEL ---
  const handleExportSelected = async () => {
    if (selectedItems.size === 0) return alert('Pilih minimal satu data untuk diekspor!');
    setIsExporting(true);
    try {
      const response = await axiosClient.post('/penduduk/export-excel', {
        ids: Array.from(selectedItems)
      }, { responseType: 'blob' });
      const blob = new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `data-penduduk-${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      setSelectedItems(new Set());
    } catch (err) {
      console.error('Error exporting:', err);
      alert('Gagal mengekspor data.');
    } finally {
      setIsExporting(false);
    }
  };

  // --- HANDLER LAINNYA ---
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handlePageChange = (page) => {
    if (page && page !== currentPage) {
      setCurrentPage(parseInt(page));
    }
  };

  const handleOpenModal = (data = null) => {
    setEditingPenduduk(data);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setEditingPenduduk(null);
    setIsModalOpen(false);
  };

  const handleFormSubmit = async (formData) => {
    setError(null);
    try {
      if (editingPenduduk) {
        await axiosClient.put(`/penduduk/${editingPenduduk.id}`, formData);
        alert('Data penduduk berhasil diperbarui!');
      } else {
        await axiosClient.post('/penduduk', formData);
        alert('Data penduduk berhasil ditambahkan!');
      }
      
      const currentParams = { 
        page: currentPage, 
        search: searchTerm, 
        sort_by: sortConfig.key, 
        sort_direction: sortConfig.direction, 
        jorong_id: filterJorong, 
        pendidikan_terakhir_id: filterPendidikan,
        pendidikan_ditempuh_id: filterPendidikanDitempuh,
        jenis_kelamin: filterJenisKelamin,
        umur: filterUmur,
        agama_id: filterAgama
      };
      fetchData(currentParams);
      handleCloseModal();
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Gagal menyimpan data.";
      const errorsDetail = err.response?.data?.errors ? 
        Object.entries(err.response.data.errors).map(([field, messages]) => 
          `${field}: ${messages.join(', ')}`
        ).join('\n') : '';
      
      setError(errorMessage);
      alert(errorMessage + (errorsDetail ? `\n\nDetail:\n${errorsDetail}` : ''));
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data ini?")) {
      try {
        await axiosClient.delete(`/penduduk/${id}`);
        alert('Data penduduk berhasil dihapus!');
        
        const currentParams = { 
          page: currentPage, 
          search: searchTerm, 
          sort_by: sortConfig.key, 
          sort_direction: sortConfig.direction, 
          jorong_id: filterJorong, 
          pendidikan_terakhir_id: filterPendidikan,
          pendidikan_ditempuh_id: filterPendidikanDitempuh,
          jenis_kelamin: filterJenisKelamin,
          umur: filterUmur,
          agama_id: filterAgama
        };
        fetchData(currentParams);
      } catch (err) {
        alert("Gagal menghapus data: " + (err.response?.data?.message || err.message));
      }
    }
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕';
    return sortConfig.direction === 'asc' ? '▲' : '▼';
  };

  // Fungsi untuk menghitung umur dari tanggal lahir
  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  // Fungsi untuk mendapatkan kelompok umur
  const getAgeGroup = (age) => {
    if (age >= 0 && age <= 1) return "0 s/d 1 Tahun";
    if (age >= 2 && age <= 4) return "2 s/d 4 Tahun";
    if (age >= 5 && age <= 9) return "5 s/d 9 Tahun";
    if (age >= 10 && age <= 14) return "10 s/d 14 Tahun";
    if (age >= 15 && age <= 19) return "15 s/d 19 Tahun";
    if (age >= 20 && age <= 24) return "20 s/d 24 Tahun";
    if (age >= 25 && age <= 29) return "25 s/d 29 Tahun";
    if (age >= 30 && age <= 34) return "30 s/d 34 Tahun";
    if (age >= 35 && age <= 39) return "35 s/d 39 Tahun";
    if (age >= 40 && age <= 44) return "40 s/d 44 Tahun";
    if (age >= 45 && age <= 49) return "45 s/d 49 Tahun";
    if (age >= 50 && age <= 54) return "50 s/d 54 Tahun";
    if (age >= 55 && age <= 59) return "55 s/d 59 Tahun";
    if (age >= 60 && age <= 64) return "60 s/d 64 Tahun";
    return "65+ Tahun";
  };

  // Fungsi untuk clear semua filter
  const clearAllFilters = () => {
    setSearchTerm('');
    setFilterJorong('');
    setFilterPendidikan('');
    setFilterPendidikanDitempuh('');
    setFilterJenisKelamin('');
    setFilterUmur('');
    setFilterAgama('');
  };

  // Cek apakah ada filter aktif
  const hasActiveFilters = searchTerm || filterJorong || filterPendidikan || filterPendidikanDitempuh || filterJenisKelamin || filterUmur || filterAgama;

  // Helper untuk mendapatkan nama option berdasarkan ID
  const getOptionName = (options, id, nameField) => {
    const option = options.find(opt => opt.id == id);
    return option ? option[nameField] : '';
  };

  if (loading && !pagination) return <Spinner />;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">Kelola Data Penduduk Individual</h2>
          <p className="text-gray-600 text-sm mt-1">
            Kelola data individual penduduk yang akan menghasilkan laporan demografi, pendidikan, dan rentang umur
          </p>
        </div>
        <div className="flex space-x-2">
          {selectedItems.size > 0 && (
            <button 
              onClick={handleExportSelected}
              disabled={isExporting}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 shadow disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isExporting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Mengekspor...</span>
                </>
              ) : (
                <>
                  <span>📊</span>
                  <span>Export Excel ({selectedItems.size})</span>
                </>
              )}
            </button>
          )}
          <button onClick={() => handleOpenModal()} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 shadow">
            Tambah Penduduk
          </button>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        {/* Search Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder="Cari berdasarkan NIK atau Nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded-md shadow-sm"
          />
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 shadow-sm"
            >
              Clear Filter
            </button>
          )}
        </div>

        {/* Filter Grid - 2 rows, 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Baris 1 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jorong</label>
            <select 
              value={filterJorong} 
              onChange={(e) => setFilterJorong(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Semua Jorong</option>
              {options.jorongs.map(j => <option key={j.id} value={j.id}>{j.nama_jorong}</option>)}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
            <select 
              value={filterJenisKelamin} 
              onChange={(e) => setFilterJenisKelamin(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Semua Jenis Kelamin</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Agama</label>
            <select 
              value={filterAgama} 
              onChange={(e) => setFilterAgama(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Semua Agama</option>
              {options.agamas.map(a => <option key={a.id} value={a.id}>{a.nama_agama}</option>)}
            </select>
          </div>

          {/* Baris 2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pendidikan Terakhir</label>
            <select 
              value={filterPendidikan} 
              onChange={(e) => setFilterPendidikan(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Semua Pendidikan Terakhir</option>
              {options.pendidikan_terakhirs.map(p => <option key={p.id} value={p.id}>{p.nama_jenjang}</option>)}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kelompok Umur</label>
            <select 
              value={filterUmur} 
              onChange={(e) => setFilterUmur(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Semua Kelompok Umur</option>
              <option value="0-1">0 s/d 1 Tahun</option>
              <option value="2-4">2 s/d 4 Tahun</option>
              <option value="5-9">5 s/d 9 Tahun</option>
              <option value="10-14">10 s/d 14 Tahun</option>
              <option value="15-19">15 s/d 19 Tahun</option>
              <option value="20-24">20 s/d 24 Tahun</option>
              <option value="25-29">25 s/d 29 Tahun</option>
              <option value="30-34">30 s/d 34 Tahun</option>
              <option value="35-39">35 s/d 39 Tahun</option>
              <option value="40-44">40 s/d 44 Tahun</option>
              <option value="45-49">45 s/d 49 Tahun</option>
              <option value="50-54">50 s/d 54 Tahun</option>
              <option value="55-59">55 s/d 59 Tahun</option>
              <option value="60-64">60 s/d 64 Tahun</option>
              <option value="65+">65+ Tahun</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pendidikan Ditempuh Saat Ini</label>
            <select 
              value={filterPendidikanDitempuh} 
              onChange={(e) => setFilterPendidikanDitempuh(e.target.value)} 
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option value="">Semua Pendidikan Ditempuh</option>
              {options.pendidikan_ditempuhs.map(p => <option key={p.id} value={p.id}>{p.nama_jenjang}</option>)}
            </select>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Filter aktif:</span>
            {searchTerm && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                Search: "{searchTerm}"
                <button onClick={() => setSearchTerm('')} className="ml-1 text-blue-600 hover:text-blue-800">×</button>
              </span>
            )}
            {filterJorong && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                Jorong: {getOptionName(options.jorongs, filterJorong, 'nama_jorong')}
                <button onClick={() => setFilterJorong('')} className="ml-1 text-green-600 hover:text-green-800">×</button>
              </span>
            )}
            {filterJenisKelamin && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                Gender: {filterJenisKelamin}
                <button onClick={() => setFilterJenisKelamin('')} className="ml-1 text-purple-600 hover:text-purple-800">×</button>
              </span>
            )}
            {filterAgama && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                Agama: {getOptionName(options.agamas, filterAgama, 'nama_agama')}
                <button onClick={() => setFilterAgama('')} className="ml-1 text-yellow-600 hover:text-yellow-800">×</button>
              </span>
            )}
            {filterPendidikan && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-indigo-100 text-indigo-800">
                Pendidikan: {getOptionName(options.pendidikan_terakhirs, filterPendidikan, 'nama_jenjang')}
                <button onClick={() => setFilterPendidikan('')} className="ml-1 text-indigo-600 hover:text-indigo-800">×</button>
              </span>
            )}
            {filterUmur && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-800">
                Umur: {filterUmur === '65+' ? '65+ Tahun' : `${filterUmur} Tahun`}
                <button onClick={() => setFilterUmur('')} className="ml-1 text-red-600 hover:text-red-800">×</button>
              </span>
            )}
            {filterPendidikanDitempuh && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">
                Pendidikan Ditempuh: {getOptionName(options.pendidikan_ditempuhs, filterPendidikanDitempuh, 'nama_jenjang')}
                <button onClick={() => setFilterPendidikanDitempuh('')} className="ml-1 text-orange-600 hover:text-orange-800">×</button>
              </span>
            )}
          </div>
        )}
      </div>

      {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
      
      {isModalOpen && (
        <PendudukForm
          initialData={editingPenduduk}
          options={options}
          onSubmit={handleFormSubmit}
          onClose={handleCloseModal}
        />
      )}

      <div className="overflow-x-auto bg-white rounded shadow">
        {loading && <div className="p-4 text-center text-gray-500">Memuat data...</div>}
        <table className="min-w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 w-1">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = isIndeterminate;
                  }}
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </th>
              <th className="py-3 px-4 w-1 text-left text-sm font-semibold text-gray-600">No.</th>
              <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-300" onClick={() => handleSort('nik')}>
                NIK <span className="text-gray-500">{getSortIcon('nik')}</span>
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-300" onClick={() => handleSort('nama_lengkap')}>
                Nama Lengkap <span className="text-gray-500">{getSortIcon('nama_lengkap')}</span>
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-300" onClick={() => handleSort('jenis_kelamin')}>
                L/P <span className="text-gray-500">{getSortIcon('jenis_kelamin')}</span>
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-300" onClick={() => handleSort('tanggal_lahir')}>
                Umur <span className="text-gray-500">{getSortIcon('tanggal_lahir')}</span>
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600 cursor-pointer hover:bg-gray-300" onClick={() => handleSort('jorongs.nama_jorong')}>
                Jorong <span className="text-gray-500">{getSortIcon('jorongs.nama_jorong')}</span>
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold text-gray-600">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {!loading && penduduk.length === 0 ? (
              <tr><td colSpan="8" className="text-center py-6 text-gray-500">Tidak ada data yang ditemukan.</td></tr>
            ) : (
              penduduk.map((p, index) => {
                const age = p.tanggal_lahir ? calculateAge(p.tanggal_lahir) : '-';
                const ageGroup = typeof age === 'number' ? getAgeGroup(age) : '-';
                const isSelected = selectedItems.has(p.id);
                
                return (
                  <tr key={p.id} className={`border-b hover:bg-gray-50 ${isSelected ? 'bg-blue-50' : ''}`}>
                    <td className="py-2 px-4">
                      <input type="checkbox" checked={isSelected} onChange={() => handleSelectItem(p.id)} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"/>
                    </td>
                    <td className="py-2 px-4">{pagination ? pagination.from + index : index + 1}</td>
                    <td className="py-2 px-4 font-mono text-sm">{p.nik}</td>
                    <td className="py-2 px-4">{p.nama_lengkap}</td>
                    <td className="py-2 px-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        p.jenis_kelamin === 'Laki-laki' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800'
                      }`}>
                        {p.jenis_kelamin === 'Laki-laki' ? 'L' : 'P'}
                      </span>
                    </td>
                    <td className="py-2 px-4">
                      <div className="text-sm">
                        <div>{age !== '-' ? `${age} tahun` : '-'}</div>
                        <div className="text-xs text-gray-500">{ageGroup}</div>
                      </div>
                    </td>
                    <td className="py-2 px-4">{p.jorong?.nama_jorong || '-'}</td>
                    <td className="py-2 px-4">
                      <div className="flex space-x-1">
                        <button onClick={() => handleOpenModal(p)} className="text-sm bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500">Edit</button>
                        <button onClick={() => handleDelete(p.id)} className="text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Hapus</button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {pagination && pagination.total > pagination.per_page && (
        <div className="mt-4 flex justify-between items-center">
          <p className="text-sm text-gray-700">
            Menampilkan <span className="font-medium">{pagination.from}</span> sampai <span className="font-medium">{pagination.to}</span> dari <span className="font-medium">{pagination.total}</span> hasil
            {selectedItems.size > 0 && (
              <span className="ml-4 text-blue-600 font-medium">
                ({selectedItems.size} terpilih)
              </span>
            )}
          </p>
          <div className="flex space-x-1">
            {pagination.links.map((link, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(link.url ? new URL(link.url).searchParams.get('page') : null)}
                disabled={!link.url}
                dangerouslySetInnerHTML={{ __html: link.label }}
                className={`px-3 py-1 border rounded text-sm ${
                  link.active ? 'bg-blue-500 text-white' : 'bg-white'
                } ${!link.url ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-gray-50'}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPenduduk;