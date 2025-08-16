import React from 'react';

const DataAgama = () => {
  // Data agama berdasarkan gambar yang diberikan
  const dataAgama = [
    {
      kelompok: 'ISLAM',
      jumlah: 90,
      lakiLaki: 43,
      perempuan: 47,
      persentase: 92.78,
      color: '#3B82F6'
    },
    {
      kelompok: 'KRISTEN',
      jumlah: 7,
      lakiLaki: 3,
      perempuan: 4,
      persentase: 7.22,
      color: '#F59E0B'
    }
  ];

  // Hitung total
  const totalJumlah = dataAgama.reduce((sum, item) => sum + item.jumlah, 0);
  const totalLakiLaki = dataAgama.reduce((sum, item) => sum + item.lakiLaki, 0);
  const totalPerempuan = dataAgama.reduce((sum, item) => sum + item.perempuan, 0);

  return (
    <div className="min-h-screen bg-white p-2 md:p-4 lg:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-2">
            Data Agama
          </h1>
          <p className="text-base text-gray-600">Data Agama Nagari Sundata Selatan, 2025</p>
        </div>

        {/* Statistik Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Penduduk</p>
                <p className="text-2xl font-bold text-gray-800">{totalJumlah.toLocaleString()}</p>
              </div>
              <div className="bg-teal-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-teal-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Laki-laki</p>
                <p className="text-2xl font-bold text-blue-600">{totalLakiLaki.toLocaleString()}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 9c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zm3 4c2.67 0 8 1.34 8 4v2H4v-2c0-2.66 5.33-4 8-4z"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Perempuan</p>
                <p className="text-2xl font-bold text-pink-600">{totalPerempuan.toLocaleString()}</p>
              </div>
              <div className="bg-pink-100 p-3 rounded-full">
                <svg className="w-6 h-6 text-pink-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 9c0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3-3-1.34-3-3zm3 4c2.67 0 8 1.34 8 4v2H4v-2c0-2.66 5.33-4 8-4z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
            Grafik Data Agama
          </h2>
          <div className="space-y-6">
            {dataAgama.map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-24 text-sm font-medium text-gray-700 text-right flex-shrink-0">
                  {item.kelompok}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-10 relative overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-between px-4"
                    style={{
                      width: `${item.persentase}%`,
                      backgroundColor: item.color
                    }}
                  >
                    <span className="text-white text-sm font-semibold">
                      {item.jumlah} orang
                    </span>
                    <span className="text-white text-sm font-semibold">
                      {item.persentase.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabel Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
            Tabel Agama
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
                {dataAgama.map((data, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-4 py-3 text-center text-sm text-gray-700 border-r border-gray-200">
                      {data.kelompok === 'ISLAM' ? '1' : '4'}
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
                      {((data.lakiLaki / data.jumlah) * 100).toFixed(2)}%
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-pink-600 border-r border-gray-200">
                      {data.perempuan}
                    </td>
                    <td className="px-4 py-3 text-center text-sm font-medium text-pink-600">
                      {((data.perempuan / data.jumlah) * 100).toFixed(2)}%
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
                    47.42%
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-pink-700 border-r border-gray-200">
                    {totalPerempuan}
                  </td>
                  <td className="px-4 py-3 text-center text-sm text-pink-700">
                    52.58%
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

export default DataAgama;