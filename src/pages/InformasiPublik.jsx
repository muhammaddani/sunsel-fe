import React from 'react';
import useFetch from '../hooks/useFetch';
import Spinner from '../components/Spinner';

const InformasiPublik = () => {
  const { data: berita, loading: loadingBerita } = useFetch('/posts?type=berita');
  const { data: pengumuman, loading: loadingPengumuman } = useFetch('/posts?type=pengumuman');

  if (loadingBerita || loadingPengumuman) return <Spinner />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Informasi Publik</h1>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Berita Terbaru</h2>
        {berita?.length > 0 ? berita.map(item => <div key={item.id} className="bg-white p-4 mb-2 rounded shadow">{item.title}</div>) : <p>Belum ada berita.</p>}
      </div>

      <div>
        <h2 className="text-2xl font-semibold mb-4">Pengumuman</h2>
        {pengumuman?.length > 0 ? pengumuman.map(item => <div key={item.id} className="bg-yellow-100 p-4 mb-2 rounded shadow">{item.title}</div>) : <p>Belum ada pengumuman.</p>}
      </div>
    </div>
  );
};

export default InformasiPublik;