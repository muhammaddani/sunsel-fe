import React, { useState } from 'react';

const DataPekerjaan = () => {
  const [viewMode, setViewMode] = useState('pie'); // 'pie' or 'bar'

  // Data pekerjaan berdasarkan gambar yang diberikan
  const dataPekerjaan = [
    {
      kelompok: 'BELUM/TIDAK BEKERJA',
      jumlah: 21,
      lakiLaki: 9,
      perempuan: 12,
      persentase: 21.65,
      color: '#6B94DB'
    },
    {
      kelompok: 'MENGURUS RUMAH TANGGA',
      jumlah: 85,
      lakiLaki: 2,
      perempuan: 83,
      persentase: 35.42,
      color: '#4A4A4A'
    },
    {
      kelompok: 'PELAJAR/MAHASISWA',
      jumlah: 45,
      lakiLaki: 23,
      perempuan: 22,
      persentase: 18.75,
      color: '#90EE90'
    },
    {
      kelompok: 'PETANI/PEKEBUN',
      jumlah: 35,
      lakiLaki: 25,
      perempuan: 10,
      persentase: 14.58,
      color: '#FF6B6B'
    },
    {
      kelompok: 'NELAYAN/PERIKANAN',
      jumlah: 8,
      lakiLaki: 7,
      perempuan: 1,
      persentase: 3.33,
      color: '#9B59B6'
    },
    {
      kelompok: 'KARYAWAN SWASTA',
      jumlah: 6,
      lakiLaki: 4,
      perempuan: 2,
      persentase: 2.50,
      color: '#FFB347'
    },
    {
      kelompok: 'TUKANG BATU',
      jumlah: 4,
      lakiLaki: 4,
      perempuan: 0,
      persentase: 1.67,
      color: '#87CEEB'
    },
    {
      kelompok: 'PEDAGANG',
      jumlah: 3,
      lakiLaki: 2,
      perempuan: 1,
      persentase: 1.25,
      color: '#DDA0DD'
    },
    {
      kelompok: 'KEPALA DESA',
      jumlah: 1,
      lakiLaki: 1,
      perempuan: 0,
      persentase: 0.42,
      color: '#98FB98'
    },
    {
      kelompok: 'PERANGKAT DESA',
      jumlah: 1,
      lakiLaki: 1,
      perempuan: 0,
      persentase: 0.42,
      color: '#F4A460'
    },
    {
      kelompok: 'WIRASWASTA',
      jumlah: 20,
      lakiLaki: 15,
      perempuan: 5,
      persentase: 8.33,
      color: '#40E0D0'
    },
    {
      kelompok: 'LAINNYA',
      jumlah: 0,
      lakiLaki: 0,
      perempuan: 0,
      persentase: 0,
      color: '#D3D3D3'
    }
  ];

  // Filter data yang memiliki jumlah > 0 untuk chart
  const dataForChart = dataPekerjaan.filter(item => item.jumlah > 0);

  // Hitung total
  const totalJumlah = dataPekerjaan.reduce((sum, item) => sum + item.jumlah, 0);
  const totalLakiLaki = dataPekerjaan.reduce((sum, item) => sum + item.lakiLaki, 0);
  const totalPerempuan = dataPekerjaan.reduce((sum, item) => sum + item.perempuan, 0);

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
    <div className="min-h-screen bg-white p-2 md:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2 max-w-4xl mx-auto">
            Jumlah dan Persentase Penduduk Berdasarkan Aktivitas atau Jenis Pekerjaannya
          </h1>
          <p className="text-base text-gray-600 mb-4">di Nagari Sundata Selatan, 2025</p>
          
          {/* View Mode Buttons */}
          <div className="flex justify-center gap-2">
            <button
              onClick={() => setViewMode('pie')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                viewMode === 'pie'
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-green-600 border border-green-600 hover:bg-green-50'
              }`}
            >
              🥧 Pie Chart
            </button>
            <button
              onClick={() => setViewMode('bar')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                viewMode === 'bar'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'
              }`}
            >
              📊 Bar Graph
            </button>
          </div>
        </div>

        {/* Chart Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8">
          {viewMode === 'pie' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
                Distribusi Pekerjaan Penduduk
              </h2>
              <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
                {/* Pie Chart */}
                <div className="relative">
                  <svg width="300" height="300" className="drop-shadow-lg">
                    {pieSlices.map((slice, index) => (
                      <g key={index}>
                        <path
                          d={slice.path}
                          fill={slice.color}
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="hover:opacity-80 cursor-pointer transition-opacity duration-200"
                          title={`${slice.data.kelompok}: ${slice.data.jumlah} orang (${slice.data.persentase.toFixed(2)}%)`}
                        />
                      </g>
                    ))}
                    {/* Center hole */}
                    <circle cx="150" cy="150" r="40" fill="white" stroke="#e5e7eb" strokeWidth="2"/>
                  </svg>
                </div>
                
                {/* Legend */}
                <div className="grid grid-cols-1 gap-2 max-w-md">
                  {dataForChart.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 rounded hover:bg-gray-50">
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
          )}

          {viewMode === 'bar' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
                Grafik Batang Data Pekerjaan
              </h2>
              <div className="space-y-4">
                {dataForChart.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-40 text-sm font-medium text-gray-700 text-right flex-shrink-0">
                      {item.kelompok.length > 20 ? item.kelompok.substring(0, 20) + '...' : item.kelompok}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-8 relative overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-3"
                        style={{
                          width: `${(item.jumlah / Math.max(...dataForChart.map(d => d.jumlah))) * 100}%`,
                          backgroundColor: item.color
                        }}
                      >
                        <span className="text-white text-sm font-semibold">
                          {item.jumlah} orang
                        </span>
                      </div>
                    </div>
                    <div className="w-16 text-sm text-gray-600 text-center">
                      {item.persentase.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Tabel Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
            Tabel Pekerjaan
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th rowSpan="2" className="px-4 py-4 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">No</th>
                  <th rowSpan="2" className="px-4 py-4 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">Kelompok</th>
                  <th colSpan="2" className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">Jumlah</th>
                  <th colSpan="2" className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">Laki-laki</th>
                  <th colSpan="2" className="px-4 py-2 text-center text-sm font-semibold text-gray-700">Perempuan</th>
                </tr>
                <tr>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">n</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">%</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">n</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">%</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700 border-r border-gray-200">n</th>
                  <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {dataPekerjaan.map((data, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-3 text-center text-sm text-gray-700 border-r border-gray-200">
                      {index + 1}
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200">
                      <div className="flex items-center">
                        <div 
                          className="w-3 h-3 rounded-full mr-3" 
                          style={{ backgroundColor: data.color }}
                        ></div>
                        <span className="text-sm font-medium text-gray-800">{data.kelompok}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-gray-700 border-r border-gray-200">
                      {data.jumlah}
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-gray-700 border-r border-gray-200">
                      {data.persentase.toFixed(2)}%
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-blue-600 border-r border-gray-200">
                      {data.lakiLaki}
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-blue-600 border-r border-gray-200">
                      {data.jumlah > 0 ? ((data.lakiLaki / data.jumlah) * 100).toFixed(2) : '0.00'}%
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-pink-600 border-r border-gray-200">
                      {data.perempuan}
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-pink-600">
                      {data.jumlah > 0 ? ((data.perempuan / data.jumlah) * 100).toFixed(2) : '0.00'}%
                    </td>
                  </tr>
                ))}
                
                {/* Total Row */}
                <tr className="bg-teal-50 border-t-2 border-teal-200 font-bold">
                  <td className="px-4 py-3 text-center text-sm text-gray-800 border-r border-gray-200" colSpan="2">
                    JUMLAH
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-gray-800 border-r border-gray-200">
                    {totalJumlah}
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-gray-800 border-r border-gray-200">
                    100.00%
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-blue-700 border-r border-gray-200">
                    {totalLakiLaki}
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-blue-700 border-r border-gray-200">
                    {((totalLakiLaki / totalJumlah) * 100).toFixed(2)}%
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-pink-700 border-r border-gray-200">
                    {totalPerempuan}
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-pink-700">
                    {((totalPerempuan / totalJumlah) * 100).toFixed(2)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Update */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-teal-50 border border-teal-200 rounded-full">
            <svg className="w-4 h-4 text-teal-600 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <span className="text-sm text-teal-700">Data terakhir diperbarui: 1 Agustus 2025</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPekerjaan;