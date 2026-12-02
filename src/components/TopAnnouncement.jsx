import React from 'react';
import { HiOutlineSparkles, HiOutlinePhone, HiOutlineArrowDownTray } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/platformData';
import brochurePdf from '../assets/meadia/Brochure - Vikas Darpan - Leader Mobile App.pdf';

export default function TopAnnouncement({ onOpenDemoModal }) {
  return (
    <div className="bg-[#0c2340] text-white py-2 px-3 sm:px-6 border-b border-white/10 text-center relative z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f26522] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f26522]"></span>
          </span>
          <span className="font-bold text-amber-300 flex items-center gap-1.5 tracking-wide">
            <HiOutlineSparkles className="w-4 h-4 text-[#f26522]" />
            मिशन 2027 —
          </span>
          <span className="font-bold text-white">
            अपना मोबाइल ऐप बनवाएं
          </span>
          <span className="hidden xl:inline font-medium text-slate-200">
            • जनता से सीधा जुड़ाव, डिजिटल नेतृत्व की नई शुरुआत।
          </span>
          <button
            onClick={onOpenDemoModal}
            className="ml-2 inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#f26522] hover:bg-orange-600 text-white font-bold text-xs transition-all cursor-pointer"
          >
            <HiOutlineSparkles className="w-3 h-3" />
            Book Free Demo
          </button>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={brochurePdf}
            download="Brochure-Vikas-Darpan.pdf"
            className="inline-flex items-center gap-1.5 text-white transition-colors bg-sky-600 hover:bg-sky-700 px-3 py-1 rounded-full font-semibold text-xs sm:text-sm shadow-xs"
          >
            <HiOutlineArrowDownTray className="w-4 h-4" />
            <span>Download App Brochure</span>
          </a>
          <a 
            href={`tel:${CONTACT_INFO.phoneRaw}`} 
            className="inline-flex items-center gap-1.5 text-white hover:text-orange-200 transition-colors bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full font-semibold text-xs sm:text-sm"
          >
            <HiOutlinePhone className="w-4 h-4 text-orange-400" />
            <span>कॉल: {CONTACT_INFO.phone}</span>
          </a>
          <a 
            href={CONTACT_INFO.whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white transition-colors bg-[#0a8543] hover:bg-[#086b36] px-3 py-1 rounded-full font-semibold text-xs sm:text-sm shadow-xs"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>व्हाट्सएप</span>
          </a>
        </div>
      </div>
    </div>
  );
}
