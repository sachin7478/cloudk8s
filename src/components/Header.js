import React from 'react';
import logo from '../assets/iconsc8s/icon mini1.webp';

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-sm border-b border-indigo-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex flex-col items-center relative">
          <img src={logo} alt="CloudK8s" className="w-14 h-auto" />
          <span className="text-base font-bold text-indigo-700">CloudK8s</span>
        </div>
        <nav>
          <ul className="flex items-center gap-4">
            <li>
              <a href="#services" className="text-indigo-700 hover:text-purple-600 font-medium transition">Services</a>
            </li>
            <li>
              <a href="#offerings" className="text-indigo-700 hover:text-purple-600 font-medium transition">Offerings</a>
            </li>
            <li>
              <a href="#contact" className="text-indigo-700 hover:text-purple-600 font-medium transition">Contact Us</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
