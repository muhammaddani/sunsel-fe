import React, { useState, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const DataPendidikan = () => {
  // State untuk animasi (mirip dengan DeskripsiNagari)
  const [isLoaded, setIsLoaded] = useState(false);
  const [heroTextVisible, setHeroTextVisible] = useState(false);
  const [heroLineVisible, setHeroLineVisible] = useState(false);
  const [chartSectionVisible, setChartSectionVisible] = useState(false);
  const [tableSectionVisible, setTableSectionVisible] = useState(false);
  const [chartContentVisible, setChartContentVisible] = useState(false);
  const [tableContentVisible, setTableContentVisible] = useState(false);
  
  // 1. Ambil data dari API
  const { data: dataPendidikan, loading, error } = useFetch('/statistik/pendidikan');

  // Loading animation yang smooth (mirip dengan DeskripsiNagari)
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

    const chartSectionTimer = setTimeout(() => {
      setChartSectionVisible(true);
    }, 850);

    const chartContentTimer = setTimeout(() => {
      setChartContentVisible(true);
    }, 1000);

    const tableSectionTimer = setTimeout(() => {
      setTableSectionVisible(true);
    }, 1200);

    const tableContentTimer = setTimeout(() => {
      setTableContentVisible(true);
    }, 1350);

    return () => {
      clearTimeout(timer);
      clearTimeout(heroTextTimer);
      clearTimeout(heroLineTimer);
      clearTimeout(chartSectionTimer);
      clearTimeout(chartContentTimer);
      clearTimeout(tableSectionTimer);
      clearTimeout(tableContentTimer);
    };
  }, []);

  // 2. Tampilkan Spinner atau Error
  if (loading) return <Spinner />;
  if (error || !dataPendidikan) return <p className="text-center text-red-500 my-10">Gagal memuat data pendidikan.</p>;

  // Data warna untuk konsistensi
  const colors = ['#6B94DB', '#4A4A4A', '#90EE90', '#FF6B6B', '#9B59B6', '#FFB347', '#87CEEB', '#DDA0DD', '#98FB98', '#F4A460', '#40E0D0'];
  
  // Filter data yang tidak kosong dan tambahkan warna serta hitung total
  const dataFiltered = dataPendidikan.filter(item => item.jumlah > 0);
  const totalJumlah = dataFiltered.reduce((sum, item) => sum + parseInt(item.jumlah), 0);
  const dataPendidikanWithColor = dataFiltered.map((item, index) => ({
    ...item,
    persentase: totalJumlah > 0 ? (item.jumlah / totalJumlah) * 100 : 0,
    color: colors[index % colors.length]
  }));

  const dataForChart = dataPendidikanWithColor;
  const totalLakiLaki = dataFiltered.reduce((sum, item) => sum + parseInt(item.lakiLaki), 0);
  const totalPerempuan = dataFiltered.reduce((sum, item) => sum + parseInt(item.perempuan), 0);

  // Generate path for pie chart
  const generatePieSlices = () => {
    let currentAngle = 0;
    const centerX = 150;
    const centerY = 150;
    const radius = 120;
    
    return dataForChart.map((item, index) => {
      const angle = (item.persentase / 100) * 360;
      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;
      
      const x1 = centerX + radius * Math.cos((startAngle * Math.PI) / 180);
      const y1 = centerY + radius * Math.sin((startAngle * Math.PI) / 180);
      const x2 = centerX + radius * Math.cos((endAngle * Math.PI) / 180);
      const y2 = centerY + radius * Math.sin((endAngle * Math.PI) / 180);
      
      const largeArcFlag = angle > 180 ? 1 : 0;
      
      const pathData = [
        `M ${centerX} ${centerY}`,
        `L ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        'Z'
      ].join(' ');
      
      currentAngle += angle;
      
      return {
        path: pathData,
        color: item.color,
        data: item
      };
    });
  };

  const pieSlices = generatePieSlices();

  return (
    <div className={`min-h-screen bg-gray-50 transition-opacity duration-700 ease-out ${
      isLoaded ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Hero Section dengan Background Photo dan Animasi - Mobile Optimized */}
      <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-linear hover:scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        
        {/* Overlay untuk membuat teks lebih terbaca */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/75 via-blue-800/65 to-indigo-800/75 backdrop-blur-[0.5px]" />
        
        {/* Content di atas background - Mobile friendly spacing */}
        <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6">
          <div className="text-center text-white max-w-4xl mx-auto">
            {/* Simple title fade in - Better mobile typography */}
            <div className={`transition-all duration-800 ease-out ${
              heroTextVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-4'
            }`}>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 leading-tight">
                DATA PENDIDIKAN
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

        {/* Simple floating particles - Hidden on mobile */}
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

      {/* Content Section dengan Animasi */}
      <div className="px-3 sm:px-4 lg:px-6 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto">
          {/* Chart Section dengan Animasi */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-xl p-4 sm:p-6 border border-gray-100 mb-6 sm:mb-8 transition-all duration-600 ease-out ${
            chartSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className={`transition-all duration-700 ease-out ${
              chartContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <h3 className="text-xl font-semibold text-gray-800 text-center mb-6">
                Distribusi Tingkat Pendidikan Penduduk
              </h3>
              <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
                {/* Pie Chart dengan Animasi Scale */}
                <div className={`relative transition-all duration-800 ease-out ${
                  chartContentVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`} style={{ transitionDelay: '400ms' }}>
                  <svg width="300" height="300" className="drop-shadow-lg">
                    {pieSlices.map((slice, index) => {
                      // Hitung posisi untuk label persentase
                      const angle = (slice.data.persentase / 100) * 360;
                      const midAngle = (pieSlices.slice(0, index).reduce((sum, s) => sum + (s.data.persentase / 100) * 360, 0)) + (angle / 2);
                      const labelRadius = 80; // Jarak label dari center
                      const labelX = 150 + labelRadius * Math.cos((midAngle * Math.PI) / 180);
                      const labelY = 150 + labelRadius * Math.sin((midAngle * Math.PI) / 180);
                      
                      return (
                        <g key={index}>
                          <path
                            d={slice.path}
                            fill={slice.color}
                            stroke="#ffffff"
                            strokeWidth="2"
                            className="hover:opacity-80 cursor-pointer transition-opacity duration-200"
                            title={`${slice.data.kelompok}: ${slice.data.jumlah} orang (${slice.data.persentase.toFixed(2)}%)`}
                          />
                          {/* Label Persentase */}
                          {slice.data.persentase > 5 && ( // Hanya tampilkan jika persentase > 5% untuk menghindari tumpang tindih
                            <text
                              x={labelX}
                              y={labelY}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className="fill-white font-bold text-sm drop-shadow-lg"
                              style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
                            >
                              {slice.data.persentase.toFixed(1)}%
                            </text>
                          )}
                        </g>
                      );
                    })}
                    {/* Center hole */}
                    <circle cx="150" cy="150" r="40" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
                  </svg>
                </div>
                
                {/* Legend dengan Animasi Stagger */}
                <div className="grid grid-cols-1 gap-2 max-w-md">
                  {dataForChart.map((item, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center space-x-3 p-2 rounded hover:bg-gray-50 transition-all duration-500 ease-out ${
                        chartContentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                      }`}
                      style={{ transitionDelay: `${600 + index * 100}ms` }}
                    >
                      <div 
                        className="w-4 h-4 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{item.kelompok}</p>
                        <p className="text-xs text-gray-500">{item.jumlah} orang ({item.persentase.toFixed(2)}%)</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tabel Section dengan Animasi */}
          <div className={`bg-white rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-6 border border-gray-100 transition-all duration-600 ease-out ${
            tableSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className={`transition-all duration-600 ease-out ${
              tableContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-800 text-center mb-4 sm:mb-6">
                Tabel Pendidikan Terakhir Penduduk
              </h2>
            </div>
            
            <div className={`overflow-x-auto transition-all duration-700 ease-out ${
              tableContentVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '400ms' }}>
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">No</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">Kelompok</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">Laki-laki</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700 border-r border-gray-200">Perempuan</th>
                    <th className="px-3 sm:px-4 py-3 sm:py-4 text-center text-xs sm:text-sm font-semibold text-gray-700">Jumlah</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {dataPendidikanWithColor.map((data, index) => (
                    <tr 
                      key={index} 
                      className={`hover:bg-gray-50 transition-all duration-500 ease-out ${
                        tableContentVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                      }`}
                      style={{ transitionDelay: `${600 + index * 80}ms` }}
                    >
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
                  
                  {/* Total Row dengan Animasi Khusus */}
                  <tr className={`bg-blue-50 border-t-2 border-blue-200 font-bold transition-all duration-600 ease-out ${
                    tableContentVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`} style={{ transitionDelay: `${800 + dataPendidikanWithColor.length * 80}ms` }}>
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

      {/* Simple CSS untuk animasi basic (sama seperti DeskripsiNagari) */}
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

export default DataPendidikan;