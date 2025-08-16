import React, { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const DataRentangUmur = () => {
  // State untuk animasi
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const [pieChartVisible, setPieChartVisible] = useState(false);
  const [tableVisible, setTableVisible] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);

  // 1. Ambil data dari API statistik usia yang baru
  const { data: dataUmur, loading, error } = useFetch('/statistik/usia');

  // Loading animation yang simple dan smooth
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Trigger loading dengan delay minimal
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 150);

    // Animasi bertahap yang natural
    const heroTextTimer = setTimeout(() => {
      setHeroTextVisible(true);
    }, 350);

    const heroLineTimer = setTimeout(() => {
      setHeroLineVisible(true);
    }, 650);

    const contentTimer = setTimeout(() => {
      setContentVisible(true);
    }, 850);

    const pieChartTimer = setTimeout(() => {
      setPieChartVisible(true);
    }, 1050);

    const tableTimer = setTimeout(() => {
      setTableVisible(true);
    }, 1250);

    const infoTimer = setTimeout(() => {
      setInfoVisible(true);
    }, 1450);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(contentTimer);
      clearTimeout(pieChartTimer);
      clearTimeout(tableTimer);
      clearTimeout(infoTimer);
    };
  }, []);

  // 2. Tampilkan Spinner atau Error
  if (loading) return <Spinner />;
  if (error || !dataUmur) return <p className="text-center text-red-500 my-10">Gagal memuat data rentang umur.</p>;
  
  // Data warna untuk konsistensi
  const colors = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];

  // 3. Hitung total & persentase secara dinamis dari data API (filter data kosong)
  const dataFiltered = dataUmur.filter(item => item.jumlah > 0);
  const totalJumlah = dataFiltered.reduce((sum, item) => sum + parseInt(item.jumlah), 0);
  
  const dataUmurWithStats = dataFiltered.map((item, index) => ({
    ...item,
    persentase: totalJumlah > 0 ? (parseInt(item.jumlah) / totalJumlah) * 100 : 0,
    color: colors[index % colors.length]
  }));

  const totalLakiLaki = dataFiltered.reduce((sum, item) => sum + parseInt(item.lakiLaki), 0);
  const totalPerempuan = dataFiltered.reduce((sum, item) => sum + parseInt(item.perempuan), 0);
  const pieData = dataUmurWithStats;

  // Fungsi untuk merender pie chart dengan persentase (ukuran sama dengan DataPendidikan)
  const renderPieChart = () => {
    const center = 150; // Ubah dari 200 ke 150
    const radius = 120; // Ubah dari 150 ke 120
    let currentAngle = 0;

    return (
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
        <div className="relative">
          <svg width="300" height="300" className="transform -rotate-90 drop-shadow-lg"> {/* Ubah dari 400x400 ke 300x300 */}
            {pieData.map((item, index) => {
              const angle = (item.persentase / 100) * 360;
              const startAngle = currentAngle;
              const endAngle = currentAngle + angle;
              const x1 = center + radius * Math.cos((startAngle * Math.PI) / 180);
              const y1 = center + radius * Math.sin((startAngle * Math.PI) / 180);
              const x2 = center + radius * Math.cos((endAngle * Math.PI) / 180);
              const y2 = center + radius * Math.sin((endAngle * Math.PI) / 180);
              const largeArcFlag = angle > 180 ? 1 : 0;
              const pathData = [`M ${center} ${center}`, `L ${x1} ${y1}`, `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`, 'Z'].join(' ');
              
              // Hitung posisi untuk label persentase
              const midAngle = startAngle + (angle / 2);
              const labelRadius = 80; // Ubah dari 110 ke 80 untuk menyesuaikan ukuran
              const labelX = center + labelRadius * Math.cos((midAngle * Math.PI) / 180);
              const labelY = center + labelRadius * Math.sin((midAngle * Math.PI) / 180);
              
              currentAngle += angle;
              
              return (
                <g key={index}>
                  <path 
                    d={pathData} 
                    fill={item.color} 
                    stroke="white" 
                    strokeWidth="2" 
                    className="hover:opacity-80 transition-opacity duration-200"
                  />
                  {/* Label Persentase */}
                  {item.persentase > 5 && ( // Hanya tampilkan jika persentase > 5%
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-white font-bold text-sm drop-shadow-lg"
                      style={{ 
                        textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
                        transform: 'rotate(90deg)',
                        transformOrigin: `${labelX}px ${labelY}px`
                      }}
                    >
                      {item.persentase.toFixed(1)}%
                    </text>
                  )}
                </g>
              );
            })}
            <circle cx={center} cy={center} r="40" fill="white" stroke="#e5e7eb" strokeWidth="2"/> {/* Ubah dari r="60" ke r="40" */}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{totalJumlah}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2 text-sm max-w-md">
          {pieData.map((item, index) => (
            <div key={index} className="flex items-center justify-between space-x-3 py-1">
              <div className="flex items-center space-x-2 flex-1"><div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></div><span className="text-gray-700 text-sm">{item.kelompok}</span></div>
              <div className="text-right flex-shrink-0"><span className="font-semibold text-gray-800">{item.jumlah}</span><span className="text-gray-600 ml-1">({item.persentase.toFixed(2)}%)</span></div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section dengan Background Photo */}
      <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        
        {/* Overlay untuk membuat teks lebih terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/70 to-pink-800/70 backdrop-blur-[0.5px]" />
        
        {/* Content di atas background */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Simple title fade in */}
            <div className={`transition-all duration-800 ease-out ${
              heroTextVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
                DATA RENTANG UMUR
              </h1>
            </div>

            {/* Simple line animation */}
            <div className="relative mt-2 sm:mt-4 flex justify-center">
              <div 
                className={`h-0.5 sm:h-1 bg-white transition-all duration-500 ease-out ${
                  heroLineVisible ? 'w-16 sm:w-24 opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Simple floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-white/30 rounded-full transition-opacity duration-1000 hidden sm:block ${
                heroTextVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                left: `${20 + i * 10}%`,
                top: `${30 + (i % 2) * 20}%`,
                animationDelay: `${i * 200}ms`,
                animation: heroTextVisible ? `float 3s ease-in-out infinite` : 'none'
              }}
            />
          ))}
        </div>
      </div>

      {/* Content Section */}
      <div className="px-3 sm:px-4 lg:px-6 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto">

          {/* Pie Chart Section */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 border border-gray-100 mb-6 sm:mb-8 transition-all duration-700 ease-out ${
            pieChartVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 text-center mb-4 sm:mb-6">
              Distribusi Kelompok Umur
            </h2>
            {renderPieChart()}
          </div>

          {/* Tabel Section */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-6 border border-gray-100 transition-all duration-700 ease-out ${
            tableVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '200ms' }}>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 text-center mb-4 sm:mb-6">
              Tabel Rentang Umur
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">No</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">Kelompok</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">Laki Laki</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">Perempuan</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dataUmurWithStats.map((data, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors duration-300">
                      <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm">{index + 1}</td>
                      <td className="px-3 sm:px-4 py-3">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-full mr-2 sm:mr-3 flex-shrink-0" style={{ backgroundColor: data.color }}></div>
                          <span className="text-xs sm:text-sm font-medium">{data.kelompok}</span>
                        </div>
                      </td>
                      <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm">{data.lakiLaki}</td>
                      <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm">{data.perempuan}</td>
                      <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm font-medium">{data.jumlah}</td>
                    </tr>
                  ))}
                  
                  <tr className="bg-purple-50 border-t-2 border-purple-200 font-bold">
                    <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm font-bold" colSpan="2">JUMLAH</td>
                    <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm font-bold">{totalLakiLaki}</td>
                    <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm font-bold">{totalPerempuan}</td>
                    <td className="px-3 sm:px-4 py-3 text-center text-xs sm:text-sm font-bold">{totalJumlah}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Simple CSS untuk animasi basic */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-8px);
            opacity: 0.6;
          }
        }
      `}</style>
    </div>
  );
};

export default DataRentangUmur;