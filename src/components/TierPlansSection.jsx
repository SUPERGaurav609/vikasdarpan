import React from 'react';
import {
  HiOutlineArrowRight,
  HiOutlineBuildingLibrary,
  HiOutlineCheck,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineUserGroup
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO, getTierPlans } from '../data/platformData';

export default function TierPlansSection({ onOpenDemoModal }) {
  const tierPlans = getTierPlans();

  const getTierVisual = (id, style) => {
    const icons = {
      mp: <HiOutlineBuildingLibrary className="w-6 h-6" />,
      mla: <HiOutlineShieldCheck className="w-6 h-6" />,
      cllr: <HiOutlineUserGroup className="w-6 h-6" />,
      pradhan: <HiOutlineMapPin className="w-6 h-6" />
    };

    const headerClasses = {
      orange: 'bg-gradient-to-br from-[#f26522] to-amber-500 text-white',
      navy: 'bg-gradient-to-br from-[#0c2340] to-[#1a3a66] text-white',
      green: 'bg-gradient-to-br from-[#0a8543] to-emerald-600 text-white'
    };

    return {
      icon: icons[id] || <HiOutlineSparkles className="w-6 h-6" />,
      headerClass: headerClasses[style] || headerClasses.orange
    };
  };

  return (
    <div className="space-y-12">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-sm sm:text-base shadow-xs">
          <HiOutlineSparkles className="w-5 h-5" />
          <span>Plans — One Package Per Tier</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340] tracking-tight">
          हर जनप्रतिनिधि के स्तर के अनुसार डिजिटल प्लान
        </h2>

        <p className="text-base sm:text-xl text-slate-600 font-medium leading-relaxed">
          आपके पद और क्षेत्र की आवश्यकता के अनुसार कस्टमाइज़्ड पैकेज — <strong>Branded App + Website</strong>, <strong>Office Suite</strong> और संपूर्ण स्टाफ ट्रेनिंग के साथ।
        </p>
      </div>

      {/* 4-Column Polished Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {tierPlans.map((plan) => {
          const planLabel = `${plan.tier} — ${plan.title} (${plan.subtitle})`;
          const waText = encodeURIComponent(
            `नमस्ते विकास दर्पण टीम, मुझे *${planLabel}* Based Plan की पूरी जानकारी चाहिए। कृपया संपर्क करें।`
          );
          const waUrl = `https://wa.me/${CONTACT_INFO.phoneRaw.replace('+', '')}?text=${waText}`;
          const { icon, headerClass } = getTierVisual(plan.id, plan.headerStyle);

          return (
            <div
              key={plan.id}
              onClick={() => onOpenDemoModal(planLabel)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenDemoModal(planLabel);
                }
              }}
              className={`relative rounded-3xl bg-white border transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden cursor-pointer group hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular
                  ? 'border-[#f26522] ring-2 ring-[#f26522]/25 shadow-xl'
                  : 'border-slate-200/90 shadow-md hover:border-[#f26522]/60'
              }`}
            >
              <div>
                {/* Elevated Top Tier Banner */}
                <div className={`relative px-5 pt-5 pb-6 ${headerClass}`}>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs sm:text-sm font-extrabold tracking-widest uppercase">
                      {plan.tier}
                    </span>

                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide ${
                        plan.popular
                          ? 'bg-[#f26522] text-white shadow-sm'
                          : 'bg-black/25 text-white'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div className="h-13 w-13 rounded-2xl bg-white/20 backdrop-blur-xs border border-white/25 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      {icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-4xl font-black tracking-tight leading-none">
                        {plan.title}
                      </h3>
                      <p className="text-sm sm:text-base font-bold text-white/95 mt-1.5 leading-snug">
                        {plan.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 space-y-5">
                  {/* Role Tagline */}
                  <div className="text-center space-y-1.5">
                    <p className="text-sm sm:text-base font-extrabold tracking-wide text-[#f26522]">
                      {plan.subtitleHi}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-600 leading-snug">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Centerpiece Advisory Callout (Replaces Price) */}
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/90 group-hover:bg-orange-50/80 group-hover:border-[#f26522]/50 p-4 text-center transition-all duration-300 space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#f26522] text-xs font-extrabold uppercase tracking-wider">
                      <span className="h-2 w-2 rounded-full bg-[#f26522] animate-pulse" />
                      Custom Based Plan
                    </span>
                    <p className="text-base sm:text-lg font-extrabold text-[#0c2340] leading-snug">
                      {plan.headline}
                    </p>
                    <p className="text-base font-extrabold text-[#f26522] leading-snug">
                      {plan.priceLabel}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 pt-3 border-t border-dashed border-slate-200 text-base font-bold text-slate-800">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="h-6 w-6 rounded-full bg-emerald-50 border border-emerald-200 text-[#0a8543] flex items-center justify-center shrink-0 mt-0.5">
                          <HiOutlineCheck className="w-4 h-4 stroke-[2.5]" />
                        </span>
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons: Enquiry + WhatsApp + Call */}
              <div
                className="px-5 sm:px-6 pb-6 pt-4 bg-slate-50/60 border-t border-slate-100 space-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onOpenDemoModal(planLabel)}
                  className={`group/btn w-full py-3.5 px-4 rounded-xl text-white font-extrabold text-base shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? 'bg-[#0c2340] hover:bg-[#16365f]'
                      : 'bg-[#f26522] hover:bg-orange-600'
                  }`}
                >
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>Enquiry Now</span>
                  <HiOutlineArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-3 rounded-xl bg-emerald-50 hover:bg-[#0a8543] text-[#0a8543] hover:text-white border border-emerald-200 font-extrabold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all"
                  >
                    <FaWhatsapp className="w-5 h-5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                    className="py-3 px-3 rounded-xl bg-white hover:bg-[#0c2340] text-[#0c2340] hover:text-white border border-slate-200 font-extrabold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all"
                  >
                    <HiOutlinePhone className="w-5 h-5 shrink-0" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Bulk-Deployment & Team Support Callout */}
      <div className="rounded-3xl bg-[#0c2340] text-white p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 text-amber-300 text-xs sm:text-sm font-extrabold uppercase tracking-wider">
            Party &amp; Multi-Constituency Rollout
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            एक से अधिक क्षेत्रों या पूरे संगठन के लिए कस्टम प्लान चाहिए?
          </h3>
          <p className="text-base sm:text-lg text-slate-200 font-medium">
            Know about Based Plan please Contact our teams — हमारे विशेषज्ञ आपकी आवश्यकता अनुसार सर्वश्रेष्ठ डिजिटल रोडमैप साझा करेंगे।
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenDemoModal('Bulk / Party Rollout Plan')}
            className="px-6 py-3.5 rounded-xl bg-[#f26522] hover:bg-orange-600 text-white font-extrabold text-base shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <HiOutlineSparkles className="w-5 h-5" />
            <span>Enquiry Now</span>
          </button>

          <a
            href={CONTACT_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-[#0a8543] hover:bg-emerald-700 text-white font-extrabold text-base shadow-md transition-all flex items-center gap-2"
          >
            <FaWhatsapp className="w-5 h-5" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:${CONTACT_INFO.phoneRaw}`}
            className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0c2340] font-extrabold text-base shadow-md transition-all flex items-center gap-2"
          >
            <HiOutlinePhone className="w-5 h-5 text-[#f26522]" />
            <span>{CONTACT_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
