import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { HiOutlineXMark, HiOutlineSparkles, HiOutlinePhone, HiOutlineCheckCircle } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/platformData';
import bannerImg from '../assets/features/mission-2027-banner.jpg';
import leaderImg from '../assets/features/apni-pehchan.jpg';
import connectImg from '../assets/features/janta-sampark.jpg';

export default function WelcomeBannerModal({ onOpenDemoModal }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 w-screen h-screen z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl bg-gradient-to-br from-[#0c2340] via-[#102e52] to-[#06162a] text-white rounded-3xl border border-white/15 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Banner"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <HiOutlineXMark className="w-5 h-5" />
        </button>

        {/* Top Banner Header */}
        <div className="p-5 sm:p-6 pb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f26522]/20 border border-[#f26522]/40 text-amber-300 text-xs font-extrabold mb-3">
            <HiOutlineSparkles className="w-3.5 h-3.5 text-[#f26522]" />
            <span>Mission 2027–28 Election • Vikas Darpan</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black leading-snug pr-8">
            अब हर <span className="text-amber-300">सांसद, विधायक, अध्यक्ष, पार्षद व प्रधान</span> का होगा अपना Mobile App!
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 mt-1.5 leading-relaxed">
            <strong className="text-white">Vikas Darpan</strong> एक ऐसा डिजिटल प्लेटफॉर्म है जिससे आप अपने क्षेत्र की जनता से सीधे जुड़ सकते हैं — शिकायत समाधान, विकास कार्यों का रिकॉर्ड और बूथ टीम सब एक ही ऐप में।
          </p>
        </div>

        {/* Leader & App Preview Cards */}
        <div className="px-5 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          <div className="bg-white/10 border border-white/15 rounded-2xl overflow-hidden">
            <img src={bannerImg} alt="Mission Election" className="w-full aspect-video object-contain bg-[#06162a]" />
            <div className="p-2 text-xs font-bold text-center text-amber-200">
              चुनाव 2027–28 तैयारी
            </div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-2xl overflow-hidden">
            <img src={leaderImg} alt="Leader Identity" className="w-full aspect-video object-contain bg-[#06162a]" />
            <div className="p-2 text-xs font-bold text-center text-sky-200">
              आपके नाम व फोटो से ऐप
            </div>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-2xl overflow-hidden">
            <img src={connectImg} alt="Public Connect" className="w-full aspect-video object-contain bg-[#06162a]" />
            <div className="p-2 text-xs font-bold text-center text-emerald-200">
              जनता से सीधा संपर्क
            </div>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="px-5 sm:px-6 pt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-slate-100">
          <div className="flex items-center gap-2">
            <HiOutlineCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>जनता की शिकायतें व लाइव स्टेटस ट्रैकिंग</span>
          </div>
          <div className="flex items-center gap-2">
            <HiOutlineCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>विकास कार्यों का Before/After फोटो रिकॉर्ड</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="p-5 sm:p-6 pt-4 grid grid-cols-3 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenDemoModal();
            }}
            className="col-span-3 sm:col-span-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
          >
            <HiOutlineSparkles className="w-4 h-4 shrink-0" />
            <span>Book Free Demo</span>
          </button>
          <a
            href={`tel:${CONTACT_INFO.phoneRaw}`}
            className="col-span-1 sm:col-span-1 py-2.5 px-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md"
          >
            <HiOutlinePhone className="w-4 h-4 shrink-0" />
            <span>Call Us</span>
          </a>
          <a
            href={CONTACT_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 sm:col-span-1 py-2.5 px-3 rounded-xl bg-[#0a8543] hover:bg-[#086b36] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md"
          >
            <FaWhatsapp className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
