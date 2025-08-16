import React from 'react';

const Footer = () => (
  <footer className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white mt-auto">
    <div className="container mx-auto p-3 text-center">
      <p className="text-xs">
        &copy; {new Date().getFullYear()} Nagari Sundata Selatan · Dibangun oleh{' '}
        <a
          href="https://www.instagram.com/kknunandsunsel.2025/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-200"
        >
          Mahasiswa KKN Universitas Andalas 2025
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;
