import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Info, 
  Building2, 
  User, 
  MapPin, 
  Users, 
  Image,
  Menu, // Icon Menu tetap ada jika diperlukan untuk mobile di masa depan
  X,
  LogOut
} from 'lucide-react';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setSidebarOpen(false);
  };

  const adminNavs = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Kelola Informasi', path: '/admin/informasi', icon: Info },
    { name: 'Kelola Pemerintahan', path: '/admin/pemerintahan', icon: Building2 },
    { name: 'Kelola Profil', path: '/admin/profil', icon: User },
    { name: 'Kelola Penduduk', path: '/admin/penduduk', icon: Users },
    { name: 'Kelola Galeri', path: '/admin/galeri', icon: Image },
  ];

  return (
    // Div utama dengan positioning yang menyesuaikan navbar sticky
    <div 
      className="bg-gray-50 flex overflow-hidden"
      style={{
        position: 'fixed',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        paddingTop: 'var(--navbar-height, 70px)'
      }}
    >
      <style>{`
        :root {
          --navbar-height: 70px;
        }
        @media (min-width: 1024px) {
          :root {
            --navbar-height: 78px;
          }
        }
      `}</style>
      
      {/* ============================================================
        BAGIAN HEADER ADMIN PANEL YANG ADA DI SINI SEBELUMNYA,
        TERMASUK JUDUL, TOMBOL NOTIFIKASI, DAN SETTINGS,
        TELAH SEPENUHNYA DIHAPUS SESUAI PERMINTAAN.
        ============================================================
      */}

      {/* Sidebar - Fixed dan tidak ikut scroll */}
      <aside className={`
        fixed lg:static left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col h-full
      `}
      style={{
        top: 'var(--navbar-height, 70px)',
        height: 'calc(100vh - var(--navbar-height, 70px))'
      }}
      >
        {/* Header sidebar mobile, tombol X untuk menutup */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden flex-shrink-0">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigasi - Area yang dapat di-scroll */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {adminNavs.map((nav) => {
            const Icon = nav.icon;
            return (
              <NavLink
                key={nav.name}
                to={nav.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-500 to-emerald-500 text-white shadow-md transform scale-[0.98]'
                      : 'text-gray-700 hover:bg-gradient-to-r hover:from-teal-50 hover:to-emerald-50 hover:text-teal-700 hover:transform hover:scale-[0.98] hover:border-l-4 hover:border-teal-400'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{nav.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Tombol Logout di bagian bawah sidebar */}
        <div className="p-4 border-t border-gray-200 flex-shrink-0">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition-all duration-200 hover:transform hover:scale-[0.98]"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay untuk mobile saat sidebar terbuka */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Konten Utama - Area yang dapat di-scroll */}
      <main className="flex-1 flex flex-col lg:ml-0 h-full overflow-hidden">
        {/* Tombol untuk membuka menu di mobile */}
        <div className="lg:hidden p-4 bg-white border-b border-gray-200 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Area konten yang dapat di-scroll */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;