import React from 'react';
import logo from '../assets/iconsc8s/brandlogo2.png';

export default function Footer() {
  return (
    <footer className="border-t border-indigo-200 bg-gradient-to-r from-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center md:justify-between gap-6 md:gap-12">
        <div className="flex flex-col items-center md:items-start">
          <img src={logo} alt="CloudK8s" className="w-44 h-auto" />
          
        </div>
        <div className="flex-1 text-center md:text-right text-indigo-700 text-sm space-y-1">
          <span className="text-base font-bold text-indigo-700">CloudK8s Technology Private Limited</span>
          <div>Sr no 93/2 95/5 D 203 Kalpataru Garden,<br/> Pune City, Pune 411024</div>
          <div>Email: <a href="mailto:cloudk8stechnology@gmail.com" className="text-purple-700 hover:underline">cloudk8stechnology@gmail.com</a></div>
          <div>Mobile: <a href="tel:+919923738994" className="text-purple-700 hover:underline">+91 9923738994</a></div>
          <div className="pt-2">© 2026 All Rights Reserved.</div>
        </div>
      </div>
    </footer>
  );
}
