import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [dropdowns, setDropdowns] = useState({
    profil: false,
    kependudukan: false,
    informasi: false
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdowns, setMobileDropdowns] = useState({
    profil: false,
    kependudukan: false,
    informasi: false
  });
  
  const mobileMenuRef = useRef(null);
  const timeoutRefs = useRef({});

  const handleMouseEnter = (dropdown) => {
    if (timeoutRefs.current[dropdown]) {
      clearTimeout(timeoutRefs.current[dropdown]);
      timeoutRefs.current[dropdown] = null;
    }
    setDropdowns(prev => ({ ...prev, [dropdown]: true }));
  };

  const handleMouseLeave = (dropdown) => {
    timeoutRefs.current[dropdown] = setTimeout(() => {
      setDropdowns(prev => ({ ...prev, [dropdown]: false }));
      timeoutRefs.current[dropdown] = null;
    }, 300);
  };

  const handleMenuClick = (e) => {
    e.preventDefault();
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleMobileDropdown = (dropdown) => {
    setMobileDropdowns(prev => ({
      ...prev,
      [dropdown]: !prev[dropdown]
    }));
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileDropdowns({
      profil: false,
      kependudukan: false,
      informasi: false
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        closeMobileMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        closeMobileMenu();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(timeoutRefs.current).forEach(timeout => {
        if (timeout) clearTimeout(timeout);
      });
    };
  }, []);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50" style={{
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    }}>
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
        
        .dropdown-wrapper {
          position: relative;
        }
        
        .dropdown-wrapper::before {
          content: '';
          position: absolute;
          top: 100%;
          left: -10px;
          right: -10px;
          height: 10px;
          background: transparent;
          z-index: 40;
        }
        
        .dropdown-menu {
          position: absolute;
          top: calc(100% + 5px);
          left: -10px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          z-index: 50;
          min-width: 200px;
          padding: 8px 0;
        }
        
        .dropdown-menu a {
          display: block;
          padding: 12px 20px;
          color: #374151;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
        }
        
        .dropdown-menu a:hover {
          background-color: #f0fdfa;
          color: #0d9488;
          padding-left: 24px;
        }
        
        .dropdown-menu a:first-child {
          border-radius: 6px 6px 0 0;
        }
        
        .dropdown-menu a:last-child {
          border-radius: 0 0 6px 6px;
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 lg:py-4">
          {/* Logo dan Brand */}
          <NavLink to="/" className="flex items-center space-x-3" onClick={closeMobileMenu}>
            <img 
              src="/logo-pasaman.png" 
              alt="Logo" 
              className="h-10 w-10 lg:h-12 lg:w-12 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-xl lg:text-2xl font-bold text-teal-600">SIMNAG</span>
              <span className="text-sm lg:text-base font-medium text-gray-600 -mt-1">Sundata Selatan</span>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            <div className="relative">
              <NavLink 
                to="/" 
                className={({isActive}) => isActive ? "text-teal-600 font-bold" : "text-gray-700 hover:text-teal-600 font-semibold transition-colors"}
              >
                Beranda
              </NavLink>
            </div>
            
            <div 
              className="dropdown-wrapper"
              onMouseEnter={() => handleMouseEnter('profil')}
              onMouseLeave={() => handleMouseLeave('profil')}
            >
              <span 
                onClick={handleMenuClick}
                className="text-gray-700 hover:text-teal-600 font-semibold cursor-pointer transition-colors inline-flex items-center gap-1"
              >
                Profil
                <svg className={`w-4 h-4 transition-transform duration-200 ${dropdowns.profil ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              {dropdowns.profil && (
                <div className="dropdown-menu animate-slideDown">
                  <NavLink to="/profil/deskripsi-nagari">Deskripsi Nagari</NavLink>
                  <NavLink to="/profil/visi-misi">Visi Misi</NavLink>
                  <NavLink to="/profil/struktur-organisasi">Struktur Organisasi</NavLink>
                </div>
              )}
            </div>
            
            <div 
              className="dropdown-wrapper"
              onMouseEnter={() => handleMouseEnter('kependudukan')}
              onMouseLeave={() => handleMouseLeave('kependudukan')}
            >
              <span 
                onClick={handleMenuClick}
                className="text-gray-700 hover:text-teal-600 font-semibold cursor-pointer transition-colors inline-flex items-center gap-1"
              >
                Kependudukan
                <svg className={`w-4 h-4 transition-transform duration-200 ${dropdowns.kependudukan ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              {dropdowns.kependudukan && (
                <div className="dropdown-menu animate-slideDown" style={{ minWidth: '220px' }}>
                  <NavLink to="/kependudukan/data-penduduk">Data Penduduk</NavLink>
                  <NavLink to="/kependudukan/data-pendidikan">Data Pendidikan</NavLink>
                  <NavLink to="/kependudukan/data-rentang-umur">Data Rentang Umur</NavLink>
                </div>
              )}
            </div>
            
            <div 
              className="dropdown-wrapper"
              onMouseEnter={() => handleMouseEnter('informasi')}
              onMouseLeave={() => handleMouseLeave('informasi')}
            >
              <span 
                onClick={handleMenuClick}
                className="text-gray-700 hover:text-teal-600 font-semibold cursor-pointer transition-colors inline-flex items-center gap-1"
              >
                Informasi
                <svg className={`w-4 h-4 transition-transform duration-200 ${dropdowns.informasi ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              {dropdowns.informasi && (
                <div className="dropdown-menu animate-slideDown">
                  <NavLink to="/informasi/berita">Berita</NavLink>
                  <NavLink to="/informasi/pengumuman">Pengumuman</NavLink>
                  <NavLink to="/informasi/wisata">Wisata</NavLink>
                </div>
              )}
            </div>
            
            <NavLink
              to="/peta-nagari"
              className={({isActive}) => isActive ? "text-teal-600 font-bold" : "text-gray-700 hover:text-teal-600 font-semibold transition-colors"}
            >
              Peta Nagari
            </NavLink>
            
            <NavLink
              to="/galeri"
              className={({isActive}) => isActive ? "text-teal-600 font-bold" : "text-gray-700 hover:text-teal-600 font-semibold transition-colors"}
            >
              Galeri
            </NavLink>

            {/* Auth Section */}
            {user ? (
              <div className="ml-4 pl-4 border-l border-gray-200">
                <NavLink 
                  to="/admin/dashboard" 
                  className={({isActive}) => isActive ? "text-teal-600 font-bold" : "text-gray-700 hover:text-teal-600 font-semibold transition-colors"}
                >
                  Dashboard
                </NavLink>
              </div>
            ) : (
              location.pathname !== '/login' && (
                <div className="ml-4 pl-4 border-l border-gray-200">
                  <NavLink 
                    to="/login" 
                    className="bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 font-semibold transition-colors"
                  >
                    Login
                  </NavLink>
                </div>
              )
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1"
            aria-label="Toggle mobile menu"
          >
            <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 origin-center ${
              mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
            }`}></div>
            <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : 'opacity-100'
            }`}></div>
            <div className={`w-6 h-0.5 bg-gray-600 transition-all duration-300 origin-center ${
              mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
            }`}></div>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div 
            ref={mobileMenuRef}
            className="md:hidden mt-4 animate-slideDown"
          >
            <nav className="bg-white border border-gray-200 rounded-lg shadow-lg p-4 space-y-2">
              <NavLink
                to="/"
                onClick={closeMobileMenu}
                className={({isActive}) => `block py-3 px-4 rounded-lg font-semibold transition-colors ${
                  isActive ? 'bg-teal-50 text-teal-600' : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600'
                }`}
              >
                Beranda
              </NavLink>

              {/* Mobile Profil Dropdown */}
              <div>
                <button
                  onClick={() => toggleMobileDropdown('profil')}
                  className="w-full flex justify-between items-center py-3 px-4 text-gray-700 hover:bg-gray-50 hover:text-teal-600 font-semibold rounded-lg transition-colors"
                >
                  Profil
                  <svg className={`w-4 h-4 transition-transform ${mobileDropdowns.profil ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdowns.profil && (
                  <div className="ml-4 mt-2 space-y-1">
                    <NavLink to="/profil/deskripsi-nagari" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Deskripsi Nagari</NavLink>
                    <NavLink to="/profil/visi-misi" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Visi Misi</NavLink>
                    <NavLink to="/profil/struktur-organisasi" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Struktur Organisasi</NavLink>
                  </div>
                )}
              </div>

              {/* Mobile Kependudukan Dropdown */}
              <div>
                <button
                  onClick={() => toggleMobileDropdown('kependudukan')}
                  className="w-full flex justify-between items-center py-3 px-4 text-gray-700 hover:bg-gray-50 hover:text-teal-600 font-semibold rounded-lg transition-colors"
                >
                  Kependudukan
                  <svg className={`w-4 h-4 transition-transform ${mobileDropdowns.kependudukan ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdowns.kependudukan && (
                  <div className="ml-4 mt-2 space-y-1">
                    <NavLink to="/kependudukan/data-penduduk" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Data Penduduk</NavLink>
                    <NavLink to="/kependudukan/data-pendidikan" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Data Pendidikan</NavLink>
                    <NavLink to="/kependudukan/data-rentang-umur" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Data Rentang Umur</NavLink>
                  </div>
                )}
              </div>

              {/* Mobile Informasi Dropdown */}
              <div>
                <button
                  onClick={() => toggleMobileDropdown('informasi')}
                  className="w-full flex justify-between items-center py-3 px-4 text-gray-700 hover:bg-gray-50 hover:text-teal-600 font-semibold rounded-lg transition-colors"
                >
                  Informasi
                  <svg className={`w-4 h-4 transition-transform ${mobileDropdowns.informasi ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileDropdowns.informasi && (
                  <div className="ml-4 mt-2 space-y-1">
                    <NavLink to="/informasi/berita" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Berita</NavLink>
                    <NavLink to="/informasi/pengumuman" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Pengumuman</NavLink>
                    <NavLink to="/informasi/wisata" onClick={closeMobileMenu} className="block py-2 px-4 text-gray-600 hover:bg-teal-50 hover:text-teal-600 font-medium rounded-lg transition-colors">Wisata</NavLink>
                  </div>
                )}
              </div>

              <NavLink
                to="/peta-nagari"
                onClick={closeMobileMenu}
                className={({isActive}) => `block py-3 px-4 rounded-lg font-semibold transition-colors ${
                  isActive ? 'bg-teal-50 text-teal-600' : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600'
                }`}
              >
                Peta Nagari
              </NavLink>

              <NavLink
                to="/galeri"
                onClick={closeMobileMenu}
                className={({isActive}) => `block py-3 px-4 rounded-lg font-semibold transition-colors ${
                  isActive ? 'bg-teal-50 text-teal-600' : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600'
                }`}
              >
                Galeri
              </NavLink>

              {/* Mobile Auth Section */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                {user ? (
                  <NavLink
                    to="/admin/dashboard"
                    onClick={closeMobileMenu}
                    className={({isActive}) => `block py-3 px-4 rounded-lg font-semibold transition-colors ${
                      isActive ? 'bg-teal-50 text-teal-600' : 'text-gray-700 hover:bg-gray-50 hover:text-teal-600'
                    }`}
                  >
                    Dashboard
                  </NavLink>
                ) : (
                  location.pathname !== '/login' && (
                    <NavLink
                      to="/login"
                      onClick={closeMobileMenu}
                      className="block py-3 px-4 bg-teal-500 text-white font-semibold rounded-lg hover:bg-teal-600 transition-colors text-center"
                    >
                      Login
                    </NavLink>
                  )
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;