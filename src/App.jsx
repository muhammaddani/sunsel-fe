import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/Beranda';
import Pemerintahan from './pages/Pemerintahan';
import Kontak from './pages/Kontak';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import PetaLokasi from './pages/PetaLokasi';
import VisiMisi from './pages/VisiMisi';
import StrukturOrganisasi from './pages/StrukturOrganisasi';
import DeskripsiNagari from './pages/DeskripsiNagari';
import Berita from './pages/Berita';
import BeritaDetail from './pages/BeritaDetail';
import Pengumuman from './pages/Pengumuman';
import PengumumanDetail from './pages/PengumumanDetail';
import Wisata from './pages/Wisata';
import WisataDetail from './pages/WisataDetail';
import DataPenduduk from './pages/DataPenduduk';
import DataPekerjaan from './pages/DataPekerjaan';
import DataAgama from './pages/DataAgama';
import DataRentang from './pages/DataRentang';
import DataPendidikan from './pages/DataPendidikan';
import Galeri from './pages/Galeri';
// Halaman Admin Baru
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminInformasi from './pages/admin/AdminInformasi';
import AdminPemerintahan from './pages/admin/AdminPemerintahan';
import AdminProfil from './pages/admin/AdminProfil';
import AdminLokasi from './pages/admin/AdminLokasi';
import AdminPenduduk from './pages/admin/AdminPenduduk';
import AdminGaleri from './pages/admin/AdminGaleri';

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Rute Publik */}
            <Route path="/" element={<Beranda />} />
            <Route path="/pemerintahan" element={<Pemerintahan />} />
            <Route path="/kontak" element={<Kontak />} />
            <Route path="/login" element={<Login />} />
            <Route path="/peta-nagari" element={<PetaLokasi />} />
            
            {/* Redirect /profil ke sub-menu pertama */}
            <Route path="/profil" element={<Navigate to="/profil/visi-misi" replace />} />
            <Route path="/profil/visi-misi" element={<VisiMisi />} />
            <Route path="/profil/struktur-organisasi" element={<StrukturOrganisasi />} />
            <Route path="/profil/deskripsi-nagari" element={<DeskripsiNagari />} />
            
            {/* Redirect /informasi ke sub-menu pertama */}
            <Route path="/informasi" element={<Navigate to="/informasi/berita" replace />} />
            <Route path="/informasi/berita" element={<Berita />} />
            <Route path="/informasi/berita/:slug" element={<BeritaDetail />} />
            <Route path="/informasi/pengumuman" element={<Pengumuman />} />
            <Route path="/informasi/pengumuman/:slug" element={<PengumumanDetail />} />
            <Route path="/informasi/wisata" element={<Wisata />} />
            <Route path="/informasi/wisata/:slug" element={<WisataDetail />} />
            <Route path="/kependudukan/data-penduduk" element={<DataPenduduk />} />            
            <Route path="/kependudukan/data-pekerjaan" element={<DataPekerjaan/>} />          
            <Route path="/kependudukan/data-agama" element={<DataAgama/>} />
            <Route path="/kependudukan/data-rentang-umur" element={<DataRentang/>} />
            <Route path="/kependudukan/data-pendidikan" element={<DataPendidikan/>} />

            <Route path="/galeri" element={<Galeri />} /> 
          
            {/* Rute Admin yang Terproteksi */}
            <Route 
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="informasi" element={<AdminInformasi />} />
              <Route path="pemerintahan" element={<AdminPemerintahan />} />
              <Route path="profil" element={<AdminProfil />} />
              <Route path="lokasi" element={<AdminLokasi />} />
              <Route path="penduduk" element={<AdminPenduduk />} />
              <Route path="galeri" element={<AdminGaleri />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;