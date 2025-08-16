import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import useFetch from '../../hooks/useFetch';
import { Users, Home, FileText, Megaphone, MapPin, Image, Monitor, Info, X } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [showDesktopNotice, setShowDesktopNotice] = useState(true);

  // Fetch data statistik
  const { data: dataPenduduk } = useFetch('/statistik/wilayah');
  const { data: posts } = useFetch('/posts');
  const { data: galleries } = useFetch('/galleries');

  // Hitung statistik penduduk
  const totalPenduduk = dataPenduduk ? dataPenduduk.reduce((sum, item) => sum + parseInt(item.total || 0), 0) : 0;
  const totalKK = dataPenduduk ? dataPenduduk.reduce((sum, item) => sum + parseInt(item.kk || 0), 0) : 0;

  // Hitung statistik konten
  const totalBerita = posts ? posts.filter(post => post.type === 'berita').length : 0;
  const totalPengumuman = posts ? posts.filter(post => post.type === 'pengumuman').length : 0;
  const totalWisata = posts ? posts.filter(post => post.type === 'wisata').length : 0;
  const totalGaleri = galleries ? galleries.length : 0;
  // Total konten = gabungan dari semua jenis konten (posts + galeri)
  const totalKonten = (posts ? posts.length : 0) + totalGaleri;

  const statistikCards = [
    {
      title: 'Total Penduduk',
      value: totalPenduduk.toLocaleString(),
      icon: Users,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Jumlah KK',
      value: totalKK.toLocaleString(),
      icon: Home,
      color: 'bg-green-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Berita',
      value: totalBerita.toString(),
      icon: FileText,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Total Pengumuman',
      value: totalPengumuman.toString(),
      icon: Megaphone,
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    },
    {
      title: 'Total Wisata',
      value: totalWisata.toString(),
      icon: MapPin,
      color: 'bg-teal-500',
      bgColor: 'bg-teal-50',
      textColor: 'text-teal-600'
    },
    {
      title: 'Total Galeri',
      value: totalGaleri.toString(),
      icon: Image,
      color: 'bg-indigo-500',
      bgColor: 'bg-indigo-50',
      textColor: 'text-indigo-600'
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Dashboard Admin Nagari</h1>
        <p className="text-base sm:text-lg text-gray-600">Selamat datang kembali, {user?.name}!</p>
      </div>

      {/* Desktop Recommendation Notice */}
      {showDesktopNotice && (
        <div className="lg:hidden bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="bg-blue-100 p-2 rounded-full">
                <Monitor className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center">
                  <Info className="w-4 h-4 text-blue-600 mr-1" />
                  <h3 className="text-sm font-semibold text-blue-800">Rekomendasi Penggunaan</h3>
                </div>
                <button
                  onClick={() => setShowDesktopNotice(false)}
                  className="flex-shrink-0 p-1 hover:bg-blue-200 rounded-full transition-colors duration-200"
                  aria-label="Tutup pemberitahuan"
                >
                  <X className="w-4 h-4 text-blue-600" />
                </button>
              </div>
              <p className="text-sm text-blue-700 leading-relaxed">
                Untuk pengalaman administrasi yang optimal, kami merekomendasikan 
                menggunakan perangkat desktop atau laptop.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Statistik Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
        {statistikCards.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 sm:p-4 lg:p-6 hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-2">
                  <p className="text-xs sm:text-sm lg:text-sm font-medium text-gray-600 mb-1 truncate">{stat.title}</p>
                  <p className="text-lg sm:text-xl lg:text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-1.5 sm:p-2 lg:p-3 rounded-full flex-shrink-0`}>
                  <IconComponent className={`w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ${stat.textColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Section */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 sm:p-6 mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Ringkasan Data</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <h3 className="text-base sm:text-lg font-medium text-gray-700 mb-2 sm:mb-3">Data Kependudukan</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Total Penduduk:</span>
                <span className="font-semibold text-blue-600 text-sm sm:text-base">{totalPenduduk.toLocaleString()} jiwa</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Total Kepala Keluarga:</span>
                <span className="font-semibold text-green-600 text-sm sm:text-base">{totalKK.toLocaleString()} KK</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Rata-rata per KK:</span>
                <span className="font-semibold text-gray-700 text-sm sm:text-base">
                  {totalKK > 0 ? (totalPenduduk / totalKK).toFixed(1) : '0'} jiwa
                </span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-medium text-gray-700 mb-2 sm:mb-3">Statistik Konten</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Berita:</span>
                <span className="font-semibold text-purple-600 text-sm sm:text-base">{totalBerita} artikel</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Pengumuman:</span>
                <span className="font-semibold text-orange-600 text-sm sm:text-base">{totalPengumuman} pengumuman</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Wisata:</span>
                <span className="font-semibold text-teal-600 text-sm sm:text-base">{totalWisata} destinasi</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm sm:text-base text-gray-600">Galeri:</span>
                <span className="font-semibold text-indigo-600 text-sm sm:text-base">{totalGaleri} foto</span>
              </div>
              <div className="flex justify-between items-center border-t pt-2">
                <span className="text-sm sm:text-base text-gray-600">Total Konten:</span>
                <span className="font-semibold text-gray-700 text-sm sm:text-base">{totalKonten} konten</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;