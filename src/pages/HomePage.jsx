import React, { useState } from 'react';
import {
  HiOutlineSparkles,
  HiOutlinePhone,
  HiOutlineArrowRight,
  HiOutlineShieldCheck,
  HiOutlineCheckCircle,
  HiOutlineDevicePhoneMobile,
  HiOutlineComputerDesktop,
  HiOutlineUserGroup,
  HiOutlineMapPin,
  HiOutlineBuildingLibrary,
  HiOutlineUser,
  HiOutlineCheckBadge,
  HiOutlineCheck,
  HiOutlineDocumentCheck,
  HiOutlineDocumentText,
  HiOutlineChatBubbleLeftRight,
  HiOutlineWrenchScrewdriver,
  HiOutlineCalendarDays,
  HiOutlinePhoto,
  HiOutlineVideoCamera,
  HiOutlineNewspaper,
  HiOutlineBellAlert,
  HiOutlineLanguage,
  HiOutlineMagnifyingGlass,
  HiOutlineArrowDownTray,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineQrCode,
  HiOutlineCog6Tooth,
  HiOutlineShare,
  HiOutlineGlobeAlt,
  HiOutlineLockClosed,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineQuestionMarkCircle,
  HiOutlineIdentification,
  HiOutlineChartBar,
  HiOutlineInboxStack,
  HiOutlineFingerPrint,
  HiOutlineMegaphone
} from 'react-icons/hi2';
import {
  FaWhatsapp,
  FaAndroid,
  FaGooglePlay,
  FaApple
} from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { CONTACT_INFO } from '../data/platformData';
import HeroBannerSlider from '../components/HeroBannerSlider';
import citizenPromoVideo from '../assets/meadia/citizen-app-promo.mp4';
import adminPromoVideo from '../assets/meadia/admin-panel-promo.mp4';
import jantaSamparkImg from '../assets/features/janta-sampark.jpg';
import digitalCommunityImg from '../assets/features/digital-community.jpg';
import apniPehchanImg from '../assets/features/apni-pehchan.jpg';
import kaamKiJaankariImg from '../assets/features/kaam-ki-jaankari.jpg';
import jantaSamasyaImg from '../assets/features/janta-samasya.jpg';
import samayKiBachatImg from '../assets/features/samay-ki-bachat.jpg';
import jarooriSoochanaImg from '../assets/features/jaroori-soochana.jpg';
import jantaKiRaayImg from '../assets/features/janta-ki-raay.jpg';
import apniTeamImg from '../assets/features/apni-team.jpg';
import kaamKaRecordImg from '../assets/features/kaam-ka-record.jpg';
import gaonWardJaankariImg from '../assets/features/gaon-ward-jaankari.jpg';
import kahinSeBhiKaamImg from '../assets/features/kahin-se-bhi-kaam.jpg';
import mission2027BannerImg from '../assets/features/mission-2027-banner.jpg';
import pwaHomeScreenshot from '../assets/pwa-home-screenshot.png';
import pwaAboutScreenshot from '../assets/pwa-about-screenshot.png';
import pwaWorksScreenshot from '../assets/pwa-works-screenshot.png';
import pwaEventsScreenshot from '../assets/pwa-events-screenshot.png';
import pwaPollsScreenshot from '../assets/pwa-polls-screenshot.png';
import pwaComplaintsScreenshot from '../assets/pwa-complaints-screenshot.png';
import pwaMembershipScreenshot from '../assets/pwa-membership-screenshot.png';
import pwaGalleryScreenshot from '../assets/pwa-gallery-screenshot.png';
import pwaNewsScreenshot from '../assets/pwa-news-screenshot.png';
import pwaMenuScreenshot from '../assets/pwa-menu-screenshot.png';
import pwaManifestoScreenshot from '../assets/pwa-manifesto-screenshot.png';
import pwaPosterScreenshot from '../assets/pwa-poster-screenshot.png';
import pwaVideoScreenshot from '../assets/pwa-video-screenshot.png';
import pwaNotificationsScreenshot from '../assets/pwa-notifications-screenshot.png';
import pwaPrivacyScreenshot from '../assets/pwa-privacy-screenshot.png';
import pwaTermsScreenshot from '../assets/pwa-terms-screenshot.png';

// Dynamically load images from assets
const citizenAppImages = import.meta.glob('../assets/citizen-app images/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' });
const adminAppImages = import.meta.glob('../assets/admin-app images/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' });
const featureImages = import.meta.glob('../assets/features/*.svg', { eager: true, query: '?url', import: 'default' });

const citizenScreenshots = Object.values(citizenAppImages);
const adminScreenshots = Object.values(adminAppImages);

export default function HomePage({ onOpenDemoModal }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleScrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Section 2 (Directly after Hero): 12 Citizen App Benefits with Neutral Visual Graphics
  const citizenBenefits = [
    {
      id: 1,
      title: "जनता से सीधा संपर्क",
      desc: "लोगों को आपसे सीधे जुड़ने का आसान माध्यम मिलेगा।",
      icon: <HiOutlinePhone className="w-10 h-10 text-[#f26522]" />,
      svgBg: "from-orange-500/10 via-amber-500/5 to-transparent",
      graphicType: "connect"
    },
    {
      id: 2,
      title: "अपना डिजिटल समुदाय",
      desc: "अपने क्षेत्र के नागरिकों, सदस्यों और स्वयंसेवकों को एक ही जगह जोड़ें।",
      icon: <HiOutlineUserGroup className="w-10 h-10 text-[#0c2340]" />,
      svgBg: "from-blue-500/10 via-indigo-500/5 to-transparent",
      graphicType: "network"
    },
    {
      id: 3,
      title: "अपनी अलग पहचान",
      desc: "अपने नाम, फोटो और लोगो के साथ अपना मोबाइल ऐप बनवाएं।",
      icon: <HiOutlineSparkles className="w-10 h-10 text-[#0a8543]" />,
      svgBg: "from-emerald-500/10 via-teal-500/5 to-transparent",
      graphicType: "branding"
    },
    {
      id: 4,
      title: "अपने काम की जानकारी",
      desc: "अपने द्वारा किए गए विकास कार्यों की जानकारी जनता तक पहुंचाएं।",
      icon: <HiOutlineWrenchScrewdriver className="w-10 h-10 text-sky-600" />,
      svgBg: "from-sky-500/10 via-cyan-500/5 to-transparent",
      graphicType: "work"
    },
    {
      id: 5,
      title: "जनता की समस्याएं जानें",
      desc: "लोगों की समस्याएं सीधे ऐप पर प्राप्त करें।",
      icon: <HiOutlineChatBubbleLeftRight className="w-10 h-10 text-amber-500" />,
      svgBg: "from-amber-500/10 via-yellow-500/5 to-transparent",
      graphicType: "issue"
    },
    {
      id: 6,
      title: "समय की बचत",
      desc: "अलग-अलग जगह जानकारी रखने की जरूरत कम होगी।",
      icon: <HiOutlineCheckBadge className="w-10 h-10 text-emerald-600" />,
      svgBg: "from-emerald-500/10 via-green-500/5 to-transparent",
      graphicType: "time"
    },
    {
      id: 7,
      title: "जरूरी सूचना पहुंचाएं",
      desc: "महत्वपूर्ण जानकारी सीधे ऐप से साझा करें।",
      icon: <HiOutlineBellAlert className="w-10 h-10 text-rose-500" />,
      svgBg: "from-rose-500/10 via-pink-500/5 to-transparent",
      graphicType: "alert"
    },
    {
      id: 8,
      title: "जनता की राय जानें",
      desc: "लोगों के सुझाव और उनकी जरूरतों को समझें।",
      icon: <HiOutlineCheckCircle className="w-10 h-10 text-indigo-500" />,
      svgBg: "from-indigo-500/10 via-violet-500/5 to-transparent",
      graphicType: "poll"
    },
    {
      id: 9,
      title: "अपनी टीम संभालें",
      desc: "सदस्यों, स्वयंसेवकों और टीम की जानकारी एक जगह रखें।",
      icon: <HiOutlineUser className="w-10 h-10 text-teal-600" />,
      svgBg: "from-teal-500/10 via-emerald-500/5 to-transparent",
      graphicType: "team"
    },
    {
      id: 10,
      title: "काम का पूरा रिकॉर्ड",
      desc: "अपने क्षेत्र के विकास कार्यों और सार्वजनिक गतिविधियों का रिकॉर्ड रखें।",
      icon: <HiOutlineDocumentCheck className="w-10 h-10 text-blue-600" />,
      svgBg: "from-blue-500/10 via-sky-500/5 to-transparent",
      graphicType: "record"
    },
    {
      id: 11,
      title: "गांव और वार्ड की जानकारी",
      desc: "गांव, वार्ड, पंचायत और ब्लॉक के अनुसार जानकारी देखें।",
      icon: <HiOutlineMapPin className="w-10 h-10 text-orange-600" />,
      svgBg: "from-orange-500/10 via-amber-500/5 to-transparent",
      graphicType: "map"
    },
    {
      id: 12,
      title: "कहीं से भी काम संभालें",
      desc: "मोबाइल या कंप्यूटर से अपने प्लेटफॉर्म का प्रबंधन करें।",
      icon: <HiOutlineComputerDesktop className="w-10 h-10 text-[#0c2340]" />,
      svgBg: "from-slate-500/10 via-slate-400/5 to-transparent",
      graphicType: "cloud"
    }
  ];

  // Section: 20 Complete Citizen App Features with Neutral Theme Images (No Political Faces/Logos)
  const citizenFeatures = [
    {
      num: 1,
      title: "आसान रजिस्ट्रेशन",
      desc: "मोबाइल नंबर और OTP से आसानी से ऐप पर जुड़ें।",
      icon: <HiOutlineDevicePhoneMobile className="w-8 h-8 text-[#f26522]" />,
      tag: "सुरक्षित लॉगिन",
      uiPreview: "📱 OTP Verification • Zero Password Hassle"
    },
    {
      num: 2,
      title: "आपका परिचय",
      desc: "आपके बारे में, आपके अनुभव और आपके कार्यों की जानकारी देखें।",
      icon: <HiOutlineUser className="w-8 h-8 text-[#0c2340]" />,
      tag: "डिजिटल प्रोफाइल",
      uiPreview: "👤 विज़न, संदेश एवं सामाजिक उपलब्धियां"
    },
    {
      num: 3,
      title: "ऑनलाइन सदस्यता",
      desc: "घर बैठे सदस्यता के लिए आवेदन करें।",
      icon: <HiOutlineUserGroup className="w-8 h-8 text-[#0a8543]" />,
      tag: "सदस्य अभियान",
      uiPreview: "📝 डिजिटल सदस्यता फॉर्म एवं ऑटो वेरिफिकेशन"
    },
    {
      num: 4,
      title: "डिजिटल पहचान पत्र",
      desc: "सदस्यता मंजूर होने के बाद अपना डिजिटल पहचान पत्र प्राप्त करें।",
      icon: <HiOutlineIdentification className="w-8 h-8 text-sky-600" />,
      tag: "आईडी कार्ड",
      uiPreview: "🪪 QR कोड युक्त डिजिटल मेंबरशिप कार्ड"
    },
    {
      num: 5,
      title: "जन समस्या",
      desc: "अपनी समस्या फोटो और जानकारी के साथ भेजें।",
      icon: <HiOutlineChatBubbleLeftRight className="w-8 h-8 text-amber-500" />,
      tag: "शिकायत दर्ज",
      uiPreview: "📸 फोटो अपलोड + लोकेशन टैग + विवरण"
    },
    {
      num: 6,
      title: "समस्या की स्थिति",
      desc: "देखें कि आपकी समस्या पर काम शुरू हुआ है या उसका समाधान हो गया है।",
      icon: <HiOutlineCheckBadge className="w-8 h-8 text-emerald-600" />,
      tag: "लाइव ट्रैकिंग",
      uiPreview: "⏳ लंबित ➔ ⚙️ प्रगति पर ➔ ✅ निस्तारित"
    },
    {
      num: 7,
      title: "विकास कार्य",
      desc: "अपने क्षेत्र में चल रहे और पूरे हो चुके विकास कार्य देखें।",
      icon: <HiOutlineWrenchScrewdriver className="w-8 h-8 text-orange-500" />,
      tag: "विकास ट्रैकर",
      uiPreview: "🏗️ स्वीकृत बजट, कार्य प्रगति व फोटो विवरण"
    },
    {
      num: 8,
      title: "मेरे क्षेत्र के काम",
      desc: "अपने गांव, वार्ड और पंचायत के विकास कार्यों की जानकारी प्राप्त करें।",
      icon: <HiOutlineMapPin className="w-8 h-8 text-blue-600" />,
      tag: "स्थानीय सूची",
      uiPreview: "📍 ब्लॉक, ग्राम पंचायत व वार्ड अनुसार फिल्टर"
    },
    {
      num: 9,
      title: "कार्यक्रम",
      desc: "आने वाले कार्यक्रमों और बैठकों की जानकारी देखें।",
      icon: <HiOutlineCalendarDays className="w-8 h-8 text-purple-600" />,
      tag: "जनसंपर्क कैलेंडर",
      uiPreview: "📅 बैठक, जनसंवाद व जनसभा का समय व स्थल"
    },
    {
      num: 10,
      title: "कार्यक्रम में शामिल हों",
      desc: "कार्यक्रम की जानकारी देखें और शामिल होने की पुष्टि करें।",
      icon: <HiOutlineCheckCircle className="w-8 h-8 text-teal-600" />,
      tag: "उपस्थिति पुष्टि",
      uiPreview: "✅ RSVP पुष्टि + रिमाइंडर नोटिफिकेशन"
    },
    {
      num: 11,
      title: "जनता की राय",
      desc: "अलग-अलग विषयों पर अपनी राय और सुझाव दें।",
      icon: <HiOutlineDocumentCheck className="w-8 h-8 text-indigo-500" />,
      tag: "पब्लिक पोल",
      uiPreview: "📊 1-क्लिक वोटिंग एवं जनभावना विश्लेषण"
    },
    {
      num: 12,
      title: "संकल्प पत्र",
      desc: "योजनाओं और संकल्प पत्र की जानकारी देखें और डाउनलोड करें।",
      icon: <HiOutlineShieldCheck className="w-8 h-8 text-rose-500" />,
      tag: "विजन डॉक्यूमेंट",
      uiPreview: "📄 पीडीएफ डाउनलोड + प्रमुख संकल्प सूची"
    },
    {
      num: 13,
      title: "फोटो गैलरी",
      desc: "कार्यक्रमों और विकास कार्यों की फोटो देखें।",
      icon: <HiOutlinePhoto className="w-8 h-8 text-cyan-600" />,
      tag: "एचडी फोटो",
      uiPreview: "🖼️ कार्यक्रमों व निरीक्षण की हाई-क्वालिटी फोटो"
    },
    {
      num: 14,
      title: "वीडियो गैलरी",
      desc: "महत्वपूर्ण कार्यक्रमों और गतिविधियों के वीडियो देखें।",
      icon: <HiOutlineVideoCamera className="w-8 h-8 text-amber-600" />,
      tag: "वीडियो हब",
      uiPreview: "🎥 जनसंवाद व भाषणों के सीधे वीडियो"
    },
    {
      num: 15,
      title: "अपना पोस्टर बनाएं",
      desc: "उपलब्ध डिजाइन में अपना नाम और फोटो लगाकर पोस्टर बनाएं।",
      icon: <HiOutlineSparkles className="w-8 h-8 text-[#f26522]" />,
      tag: "पोस्टर स्टूडियो",
      uiPreview: "🎨 त्योहार व बधाई पोस्टर सीधे WhatsApp पर शेयर"
    },
    {
      num: 16,
      title: "नई खबरें",
      desc: "अपने क्षेत्र की जरूरी खबरें और जानकारी प्राप्त करें।",
      icon: <HiOutlineNewspaper className="w-8 h-8 text-slate-700" />,
      tag: "समाचार बुलेटिन",
      uiPreview: "📰 स्थानीय प्रेस विज्ञप्ति एवं दैनिक अपडेट्स"
    },
    {
      num: 17,
      title: "मोबाइल पर सूचना",
      desc: "महत्वपूर्ण सूचनाएं और घोषणाएं मोबाइल पर प्राप्त करें।",
      icon: <HiOutlineBellAlert className="w-8 h-8 text-emerald-600" />,
      tag: "पुश नोटिफिकेशन",
      uiPreview: "🔔 सीधे मोबाइल स्क्रीन पर जरूरी संदेश"
    },
    {
      num: 18,
      title: "अपनी जानकारी बदलें",
      desc: "अपने प्रोफाइल की जानकारी आसानी से अपडेट करें।",
      icon: <HiOutlineCog6Tooth className="w-8 h-8 text-[#0c2340]" />,
      tag: "प्रोफाइल सेटिंग",
      uiPreview: "⚙️ नाम, पता, वार्ड व मोबाइल नंबर संपादन"
    },
    {
      num: 19,
      title: "अपनी भाषा चुनें",
      desc: "उपलब्ध भाषाओं में अपनी पसंद की भाषा चुनें।",
      icon: <HiOutlineLanguage className="w-8 h-8 text-blue-500" />,
      tag: "बहुभाषी",
      uiPreview: "🌐 हिंदी व अन्य क्षेत्रीय भाषाओं का समर्थन"
    },
    {
      num: 20,
      title: "जानकारी खोजें",
      desc: "ऐप में खबरें, कार्यक्रम और विकास कार्य आसानी से खोजें।",
      icon: <HiOutlineMagnifyingGlass className="w-8 h-8 text-[#0a8543]" />,
      tag: "स्मार्ट सर्च",
      uiPreview: "🔍 कीवर्ड द्वारा किसी भी कार्य या खबर की खोज"
    }
  ];

  // Admin Features (22 items with rich icons, tags and color styles)
  const adminFeatures = [
    { num: 1, title: "ऐप होम स्क्रीन व संपूर्ण रिकॉर्ड", desc: "नागरिक मोबाइल ऐप का मुख्य डैशबोर्ड—जहाँ विकास कार्य श्रेणियां, मुख्य सेवाएं, लाइव पोल, कार्यक्रम और ताज़ा अपडेट्स का पूरा रिकॉर्ड एक ही जगह दिखता है।", icon: <HiOutlineDevicePhoneMobile className="w-6 h-6 text-orange-500" />, tag: "मोबाइल होम पेज", color: "from-orange-500/10 to-transparent" },
    { num: 2, title: "जनप्रतिनिधि परिचय व विजन", desc: "माननीय जनप्रतिनिधि का संक्षिप्त परिचय, पद व विधानसभा क्षेत्र, जीवन का सफरनामा, पार्टी विचार और 24x7 संपर्क व सोशल मीडिया विवरण।", icon: <HiOutlineUser className="w-6 h-6 text-blue-600" />, tag: "नेता परिचय", color: "from-blue-500/10 to-transparent" },
    { num: 3, title: "क्षेत्रीय विकास कार्य व प्रगति", desc: "विधानसभा क्षेत्र में चल रहे, पूर्ण हुए एवं स्वीकृत विकास कार्यों (सड़क, बिजली, पानी, स्कूल, स्वास्थ्य) की पूरी सूची, बजट व स्थिति ट्रैकिंग।", icon: <HiOutlineWrenchScrewdriver className="w-6 h-6 text-emerald-600" />, tag: "विकास कार्य", color: "from-emerald-500/10 to-transparent" },
    { num: 4, title: "कार्यक्रम एवं जनसभाएं", desc: "आगामी जनसंवाद, रैलियां, कार्यकर्ता बैठकें और जनसभाओं की तारीख, समय व स्थान की पूरी जानकारी, लाइव आरएसवीपी (I Going) व शेयरिंग सुविधा।", icon: <HiOutlineCalendarDays className="w-6 h-6 text-purple-600" />, tag: "इवेंट कैलेंडर", color: "from-purple-500/10 to-transparent" },
    { num: 5, title: "जनमत सर्वेक्षण (Polls) व सीधी राय", desc: "क्षेत्रीय मुद्दों, प्राथमिकताओं और सरकारी योजनाओं पर जनता की राय जानने हेतु लाइव डिजिटल वोटिंग व जनमत सर्वेक्षण, तुरंत वोटिंग परिणाम।", icon: <HiOutlineDocumentCheck className="w-6 h-6 text-indigo-500" />, tag: "पब्लिक पोल", color: "from-indigo-500/10 to-transparent" },
    { num: 6, title: "जन समस्या एवं शिकायत दर्ज करें", desc: "नागरिक अपनी क्षेत्र सम्बन्धी समस्याएं, फोटो व विवरण के साथ सीधे दर्ज कर सकते हैं; पेंडिंग, इन-प्रोग्रेस व हल हुई शिकायतों का पूरा ट्रैकिंग सिस्टम।", icon: <HiOutlineChatBubbleLeftRight className="w-6 h-6 text-rose-500" />, tag: "शिकायत निवारण", color: "from-rose-500/10 to-transparent" },
    { num: 7, title: "डिजिटल सदस्यता आवेदन (Membership)", desc: "नागरिक घर बैठे सीधे मोबाइल से आधिकारिक सदस्य बनने हेतु ऑनलाइन आवेदन कर सकते हैं, डिजिटल सदस्यता कार्ड व विशेष अधिकार प्राप्त करें।", icon: <HiOutlineUserGroup className="w-6 h-6 text-emerald-600" />, tag: "सदस्यता अभियान", color: "from-emerald-500/10 to-transparent" },
    { num: 8, title: "फोटो गैलरी एवं मीडिया हब", desc: "क्षेत्रीय सम्मेलनों, पर्यावरण संरक्षण, चिकित्सा शिविर व विकास कार्यों की हाई-क्वालिटी तस्वीरों का व्यवस्थित एवं श्रेणीवार संग्रह।", icon: <HiOutlinePhoto className="w-6 h-6 text-cyan-600" />, tag: "फोटो गैलरी", color: "from-cyan-500/10 to-transparent" },
    { num: 9, title: "ताज़ा अपडेट्स एवं समाचार (Latest Updates)", desc: "शिक्षा, किसान कल्याण, डिजिटल पहल व विकास कार्यों से जुड़ी दैनिक खबरें, प्रेस विज्ञप्तियां और क्षेत्रीय अपडेट्स 1-क्लिक शेयरिंग के साथ।", icon: <HiOutlineNewspaper className="w-6 h-6 text-sky-600" />, tag: "न्यूज पब्लिश", color: "from-sky-500/10 to-transparent" },
    { num: 10, title: "मेनू एवं नागरिक सेवाएं (Menu & Services)", desc: "नागरिक प्रोफ़ाइल, पार्टी सदस्यता कार्ड, क्षेत्र व विकास कार्य, शिकायतें और जनमत पोल सहित सभी सुविधाओं का संपूर्ण 360° नेविगेशन मेनू।", icon: <HiOutlineInboxStack className="w-6 h-6 text-teal-600" />, tag: "नागरिक सेवाएं", color: "from-teal-500/10 to-transparent" },
    { num: 11, title: "संकल्प पत्र व विजन (Manifesto)", desc: "शिक्षा, स्वास्थ्य, किसान समृद्धि व महिला सुरक्षा हेतु 10 प्रमुख स्तंभों वाला आधिकारिक संकल्प पत्र, पीडीएफ डाउनलोड व 1-क्लिक शेयरिंग सुविधा।", icon: <HiOutlineBuildingLibrary className="w-6 h-6 text-emerald-600" />, tag: "संकल्प डॉक्यूमेंट", color: "from-emerald-500/10 to-transparent" },
    { num: 12, title: "पोस्टर व शुभकामना मेकर (Poster Studio)", desc: "त्योहारों, राष्ट्रीय दिवसों व बधाई संदेशों के लिए 1:1, 4:5, 9:16 साइज में फोटो व नाम युक्त ब्रांडेड पोस्टर बनाएं व सीधा WhatsApp पर शेयर करें।", icon: <HiOutlineSparkles className="w-6 h-6 text-amber-500" />, tag: "डिजिटल ब्रांडिंग", color: "from-amber-500/10 to-transparent" },
    { num: 13, title: "वीडियो गैलरी (Video Gallery)", desc: "माननीय जनप्रतिनिधि के आधिकारिक भाषण, जनसंवाद, रैलियों और विकास कार्यों के लाइव वीडियो सीधे नागरिक ऐप पर देखें।", icon: <HiOutlineVideoCamera className="w-6 h-6 text-violet-600" />, tag: "वीडियो हब", color: "from-violet-500/10 to-transparent" },
    { num: 14, title: "पुश नोटिफिकेशन व अलर्ट (Notifications)", desc: "महत्वपूर्ण घोषणाएं, शिकायतों की स्थिति व आगामी कार्यक्रमों के संदेश नागरिकों के मोबाइल पर सीधे रियल-टाइम पुश नोटिफिकेशन द्वारा भेजें।", icon: <HiOutlineBellAlert className="w-6 h-6 text-orange-600" />, tag: "डायरेक्ट ब्रॉडकास्ट", color: "from-orange-500/10 to-transparent" },
    { num: 15, title: "गोपनीयता नीति एवं डेटा सुरक्षा (Privacy Policy)", desc: "नागरिकों और मतदाताओं के व्यक्तिगत डेटा की सुरक्षा, एन्क्रिप्शन और प्राइवेसी अनुपालन से जुड़ी आधिकारिक गोपनीयता नीति।", icon: <HiOutlineShieldCheck className="w-6 h-6 text-rose-600" />, tag: "डेटा सुरक्षा", color: "from-rose-500/10 to-transparent" },
    { num: 16, title: "नियम एवं शर्तें (Terms & Conditions)", desc: "प्लेटफ़ॉर्म उपयोग के नियम, नागरिक आचार संहिता और कानूनी दिशा-निर्देशों का विस्तृत एवं स्पष्ट दस्तावेज़।", icon: <HiOutlineDocumentText className="w-6 h-6 text-indigo-600" />, tag: "कानूनी नियम", color: "from-indigo-500/10 to-transparent" }
  ];

  // Admin Benefits (8 items)
  const adminBenefits = [
    { title: "सारी जानकारी एक जगह", desc: "नागरिकों, विकास कार्यों और कार्यकर्ताओं का केंद्रीकृत रिकॉर्ड।" },
    { title: "टीम का आसान प्रबंधन", desc: "अपनी कोर टीम और स्वयंसेवकों को काम और अधिकार सौंपें।" },
    { title: "समय और मेहनत की बचत", desc: "कागजी झंझट खत्म, सारा प्रबंधन मोबाइल और लैपटॉप से।" },
    { title: "समस्याओं की स्थिति की जानकारी", desc: "कौन सी समस्या हल हुई और किस पर काम जारी है, तुरंत जानें।" },
    { title: "विकास कार्यों का पूरा रिकॉर्ड", desc: "फोटो, बजट और स्थिति के साथ पूरा ब्यौरा सुरक्षित रखें।" },
    { title: "कार्यक्रमों का आसान प्रबंधन", desc: "बैठकों और जनसंपर्क कार्यक्रमों का सुगम आयोजन।" },
    { title: "जरूरी रिपोर्ट तुरंत देखें", desc: "दैनिक, साप्ताहिक और मासिक प्रगति का स्पष्ट अवलोकन।" },
    { title: "कहीं से भी ऐप संभालें", desc: "कार्यालय में हों या क्षेत्र में, सुरक्षित क्लाउड एडमिन पैनल।" }
  ];

  // FAQs
  const faqs = [
    {
      q: "क्या ऐप मेरे नाम से बन सकता है?",
      a: "हां, ऐप को आपके नाम, फोटो, लोगो और जरूरत के अनुसार पूरी तरह से कस्टमाइज करके तैयार किया जा सकता है।"
    },
    {
      q: "क्या लोग मोबाइल नंबर से जुड़ सकते हैं?",
      a: "हां, नागरिक अपने मोबाइल नंबर और त्वरित OTP के माध्यम से बड़ी आसानी से ऐप पर जुड़ सकते हैं।"
    },
    {
      q: "क्या मैं अपने विकास कार्य दिखा सकता हूं?",
      a: "हां, आप अपने द्वारा कराए गए सभी विकास कार्यों की फोटो, पूरा विवरण, लागत और स्थिति ऐप पर जनता को दिखा सकते हैं।"
    },
    {
      q: "क्या जनता अपनी समस्या भेज सकती है?",
      a: "हां, नागरिक ऐप के माध्यम से अपनी समस्या फोटो और विवरण के साथ भेज सकते हैं और बाद में उसकी स्थिति भी ट्रैक कर सकते हैं।"
    },
    {
      q: "क्या मैं अपनी टीम को ऐप संभालने का काम दे सकता हूं?",
      a: "हां, एडमिन पैनल से आप अपनी टीम के सदस्यों को अलग-अलग जिम्मेदारियां और एक्सेस अधिकार (Roles & Permissions) दे सकते हैं।"
    },
    {
      q: "क्या ऐप की सुविधाएं बदली जा सकती हैं?",
      a: "बिल्कुल, उपलब्ध सभी सुविधाओं को आप अपनी सुविधा और आवश्यकता अनुसार कभी भी चालू या बंद कर सकते हैं।"
    },
    {
      q: "क्या पहले डेमो देख सकते हैं?",
      a: "हां, आप मोबाइल ऐप और एडमिन पैनल दोनों का लाइव डेमो निशुल्क देख और चलाकर परख सकते हैं।"
    },
    {
      q: "ऐप बनवाने का खर्च कितना होगा?",
      a: "खर्च आपकी आवश्यकता, क्षेत्र के विस्तार और चुनी गई सुविधाओं के अनुसार तय होता है। विस्तृत जानकारी के लिए हमारी टीम से संपर्क करें।"
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 bg-slate-50 text-slate-800">

      {/* ========================================================
          1. MAIN HERO SECTION WITH DUAL DEVICE PREVIEW (LAPTOP + PHONE)
      ======================================================== */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-[#0c2340] via-[#102e52] to-[#06162a] text-white pt-5 pb-16 sm:pt-6 sm:pb-20 border-b border-slate-700/50">
        <div className="absolute inset-0 bg-[radial-gradient(#f26522_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#f26522]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#0a8543]/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

            {/* Left Column: Heading, Slogans & CTAs focused on Vikas Darpan & Leaders */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-transparent backdrop-blur-md border border-orange-400/30 text-amber-300 font-bold text-xs sm:text-sm">
                <HiOutlineSparkles className="w-4 h-4 text-[#f26522]" />
                <span>जनप्रतिनिधियों एवं डिजिटल नेतृत्व का सशक्त माध्यम</span>
              </div>

              <div className="space-y-1">
                <div className="text-sm sm:text-base font-extrabold uppercase tracking-widest text-[#f26522]">
                  मिशन 2027 चुनावी तैयारी
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight flex flex-wrap items-center gap-2">
                  <span>विकास दर्पण</span>
                  <span className="text-base sm:text-lg px-2.5 py-0.5 rounded-md bg-white/10 text-emerald-400 border border-white/15 font-bold self-center">
                    डिजिटल प्लेटफॉर्म
                  </span>
                </h1>
              </div>

              <div className="text-xl sm:text-2xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-emerald-400">
                नेतृत्व आपका, तकनीक हमारी — विकास का असली दर्पण।
              </div>

              <div className="text-base sm:text-lg md:text-xl font-bold text-slate-100">
                हर नेता, विधायक, सांसद व जनप्रतिनिधि का अपना ब्रांडेड मोबाइल ऐप।
              </div>

              <div className="inline-block px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 font-semibold text-xs tracking-wide">
                Your Leadership. Your Vikas Darpan. Your Digital Platform.
              </div>

              <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed max-w-xl">
                जनता के बीच अपनी मजबूत पकड़ बनाएं। <strong className="text-amber-300 font-bold">विकास दर्पण</strong> के साथ अपने नाम, फोटो व पहचान का व्यक्तिगत मोबाइल ऐप पाएं—करवाए गए विकास कार्यों को दिखाएं, जनसमस्याएं तुरंत सुलझाएं और केंद्रीय एडमिन पैनल से पूरी विधानसभा व वार्ड को नियंत्रित करें।
              </p>

              {/* Action Buttons - All 3 in a Single Horizontal Row */}
              <div className="flex items-center gap-2.5 pt-1 overflow-x-auto scrollbar-none">
                <button
                  onClick={onOpenDemoModal}
                  className="px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-orange-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <HiOutlineDevicePhoneMobile className="w-4 h-4" />
                  <span>अपना ऐप बनवाएं</span>
                </button>

                <button
                  onClick={onOpenDemoModal}
                  className="px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white hover:bg-slate-100 text-[#0c2340] font-extrabold text-xs sm:text-sm shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <HiOutlineSparkles className="w-4 h-4 text-[#f26522]" />
                  <span>फ्री डेमो बुक करें</span>
                </button>

                <button
                  onClick={() => handleScrollTo('#live-demo')}
                  className="px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <HiOutlineGlobeAlt className="w-4 h-4 text-emerald-400" />
                  <span>लाइव ऐप देखें</span>
                </button>
              </div>

              {/* Quick Feature Badges */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-xs text-slate-300 font-medium">
                <div className="flex items-center gap-1.5">
                  <HiOutlineCheckBadge className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% कस्टमाइजेबल</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HiOutlineCheckBadge className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>सरल हिंदी इंटरफेस</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <HiOutlineCheckBadge className="w-4 h-4 text-orange-400 shrink-0" />
                  <span>24x7 सहायता</span>
                </div>
              </div>
            </div>

            {/* Right Column: Combined Dual Device Mockup (Tilted/Jhuka hua by default, Straightens on Hover - TALLER DISPLAY) */}
            <div className="lg:col-span-7 flex justify-center items-center relative py-2 lg:py-0 w-full group/devices">
              {/* Vibrant Ambient Glows */}
              <div className="absolute w-[98%] h-[98%] bg-gradient-to-tr from-[#f26522]/20 via-amber-500/15 to-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative w-full max-w-[800px] flex items-end justify-start">

                {/* 1. LAPTOP MOCKUP (Admin Panel Screen Recording - TALLER ASPECT RATIO 16/10.8) */}
                <div className="w-[83%] sm:w-[82%] flex flex-col items-center relative z-10 transform -rotate-1.5 -skew-y-0.5 group-hover/devices:rotate-0 group-hover/devices:skew-y-0 transition-all duration-500 ease-out">
                  {/* Laptop Display Lid */}
                  <div className="w-full rounded-t-2xl sm:rounded-t-3xl bg-[#1a202c] p-2.5 sm:p-3 border-2 border-slate-600/90 shadow-2xl relative">
                    {/* Camera Dot */}
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center">
                      <span className="w-0.5 h-0.5 rounded-full bg-sky-400"></span>
                    </div>

                    {/* Browser Bar */}
                    <div className="bg-slate-900 rounded-t-lg px-3 py-1.5 flex items-center justify-between border-b border-slate-800 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                      </div>
                      <span className="text-slate-200 font-bold px-3 py-0.5 bg-slate-800/90 rounded text-xs sm:text-sm border border-slate-700/60 shadow-xs">
                        विकास दर्पण • केंद्रीय एडमिन पोर्टल
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        लाइव
                      </span>
                    </div>

                    {/* Admin Video Screen (Taller Aspect 16/10.8) */}
                    <div className="aspect-[16/10.8] bg-black overflow-hidden relative rounded-b-lg">
                      <video
                        src={adminPromoVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-xs text-amber-300 text-xs font-bold border border-white/10 flex items-center gap-1.5 shadow-md">
                        <HiOutlineComputerDesktop className="w-4 h-4 text-[#f26522]" />
                        <span>एडमिन डैशबोर्ड रिकॉर्डिंग</span>
                      </div>
                    </div>
                  </div>

                  {/* Laptop Base */}
                  <div className="w-[104%] h-3.5 sm:h-5 bg-gradient-to-b from-[#2d3748] to-[#1a202c] rounded-b-xl border-t border-slate-600 shadow-2xl relative flex justify-center">
                    <div className="w-20 h-1.5 bg-[#1a202c] rounded-b-md"></div>
                  </div>
                  {/* Laptop Shadow */}
                  <div className="w-[92%] h-3 bg-black/70 blur-md rounded-full mt-0.5"></div>
                </div>

                {/* 2. SMARTPHONE MOCKUP (Citizen App - TALLER & BIGGER DISPLAY) */}
                <div className="absolute right-0 bottom-1 w-[160px] sm:w-[200px] md:w-[235px] z-20 transform rotate-2 group-hover/devices:rotate-0 group-hover/devices:scale-104 transition-all duration-500 ease-out drop-shadow-2xl">
                  <div className="rounded-[2.4rem] sm:rounded-[2.8rem] p-2 sm:p-2.5 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 border-2 sm:border-[3.5px] border-slate-500/90 shadow-2xl relative">
                    
                    {/* Notch / Speaker */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-40 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-800 mr-1.5"></div>
                      <div className="w-6 h-0.5 rounded-full bg-slate-700"></div>
                    </div>

                    {/* Status Bar */}
                    <div className="absolute top-2 left-2 right-2 h-4.5 bg-black/95 z-30 flex items-center justify-between px-3 text-white text-[8.5px] sm:text-[9.5px] font-bold rounded-t-[1.8rem] pointer-events-none select-none">
                      <span>9:41</span>
                      <div className="flex items-center gap-1 text-[8px] sm:text-[8.5px] text-slate-300">
                        <span>5G</span>
                        <span>100%</span>
                      </div>
                    </div>

                    {/* Mobile Screen with Citizen App Video (Taller Aspect 9/19.5) */}
                    <div className="relative rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden bg-black aspect-[9/19.5] border border-slate-800 shadow-inner">
                      <video
                        src={citizenPromoVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />

                      {/* Floating Badge */}
                      <div className="absolute bottom-2.5 left-1.5 right-1.5 px-2.5 py-1 rounded-lg bg-black/85 backdrop-blur-xs text-white text-[9.5px] sm:text-[10.5px] font-extrabold border border-white/15 flex items-center justify-center gap-1 shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-amber-300">नागरिक ऐप</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. CITIZEN APP BENEFITS SECTION (DIRECTLY AFTER HERO)
      ======================================================== */}
      <section id="citizen-benefits" className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-base">
            <HiOutlineSparkles className="w-5 h-5" />
            <span>सीधे जनता तक पहुंच</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            अपना ऐप बनवाने से आपको क्या फायदा होगा?
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 font-medium">
            डिजिटल माध्यम से जनसंपर्क को सुव्यवस्थित करें और अपने क्षेत्र के हर नागरिक से सीधा संपर्क बनाएं।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {citizenBenefits.map((b) => (
            <div
              key={b.id}
              className="premium-card p-6 sm:p-8 flex flex-col justify-between space-y-5 relative overflow-hidden group hover:border-[#f26522] transition-all bg-white"
            >
              {/* Subtle Neutral Abstract Vector Backdrop */}
              <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl ${b.svgBg} rounded-bl-full pointer-events-none`}></div>

              <div className="space-y-4 relative z-10">
                {/* Special Real Image for Card 1 (जनता से सीधा संपर्क) */}
                {b.id === 1 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={jantaSamparkImg}
                      alt="जनता से सीधा संपर्क"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 2 (अपना डिजिटल समुदाय) */}
                {b.id === 2 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={digitalCommunityImg}
                      alt="अपना डिजिटल समुदाय"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 3 (अपनी अलग पहचान) */}
                {b.id === 3 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={apniPehchanImg}
                      alt="अपनी अलग पहचान"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 4 (अपने काम की जानकारी) */}
                {b.id === 4 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={kaamKiJaankariImg}
                      alt="अपने काम की जानकारी"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 5 (जनता की समस्याएं जानें) */}
                {b.id === 5 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={jantaSamasyaImg}
                      alt="जनता की समस्याएं जानें"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 6 (समय की बचत) */}
                {b.id === 6 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={samayKiBachatImg}
                      alt="समय की बचत"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 7 (जरूरी सूचना पहुंचाएं) */}
                {b.id === 7 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={jarooriSoochanaImg}
                      alt="जरूरी सूचना पहुंचाएं"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 8 (जनता की राय जानें) */}
                {b.id === 8 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={jantaKiRaayImg}
                      alt="जनता की राय जानें"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 9 (अपनी टीम संभालें) */}
                {b.id === 9 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={apniTeamImg}
                      alt="अपनी टीम संभालें"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 10 (काम का पूरा रिकॉर्ड) */}
                {b.id === 10 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={kaamKaRecordImg}
                      alt="काम का पूरा रिकॉर्ड"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 11 (गांव और वार्ड की जानकारी) */}
                {b.id === 11 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={gaonWardJaankariImg}
                      alt="गांव और वार्ड की जानकारी"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                {/* Special Real Image for Card 12 (कहीं से भी काम संभालें) */}
                {b.id === 12 && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-3 border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={kahinSeBhiKaamImg}
                      alt="कहीं से भी काम संभालें"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}

                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs shrink-0">
                    {b.icon}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0c2340]">
                    {b.title}
                  </h3>
                </div>

                <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
                  {b.desc}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-sm font-bold text-[#f26522] relative z-10">
                <span>डिजिटल सुविधा</span>
                <span className="flex items-center gap-1 text-emerald-600">
                  <HiOutlineCheckCircle className="w-5 h-5" />
                  <span>सक्रिय</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Demo CTA between sections */}
        <div className="text-center pt-8">
          <button
            onClick={onOpenDemoModal}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xl shadow-lg transition-all transform hover:scale-103"
          >
            फ्री डेमो बुक करें
          </button>
        </div>
      </section>

      {/* ========================================================
          3. MISSION 2027 ELECTION TARGET SECTION
      ======================================================== */}
      <section id="mission-2027" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl shadow-2xl overflow-hidden border border-slate-200/60 bg-white group">
          {/* Main Visual Banner */}
          <div className="w-full relative overflow-hidden">
            <img
              src={mission2027BannerImg}
              alt="2027 चुनावों के लिए आज से ही करें डिजिटल तैयारी"
              className="w-full h-auto object-cover block"
            />
          </div>

          {/* Bottom Action Strip with Direct Interactive Buttons */}
          <div className="p-4 sm:p-6 bg-gradient-to-r from-[#0c2340] via-[#163a69] to-[#0a8543] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-extrabold text-base sm:text-lg">
                मिशन 2027 चुनाव डिजिटल मैनेजमेंट प्लेटफॉर्म
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-base sm:text-lg shadow-md transition-all flex items-center gap-2 transform hover:scale-102"
              >
                <HiOutlineSparkles className="w-5 h-5" />
                <span>मिशन 2027 की तैयारी शुरू करें →</span>
              </button>

              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#0c2340] font-extrabold text-base sm:text-lg shadow-md transition-all flex items-center gap-2"
              >
                <HiOutlinePhone className="w-5 h-5 text-[#f26522]" />
                <span>हमारी टीम से संपर्क करें</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. MARQUEE BANNER SLIDER GALLERY
      ======================================================== */}
      <section className="relative z-10">
        <HeroBannerSlider onOpenDemoModal={onOpenDemoModal} />
      </section>

      {/* ========================================================
          5. HOW CITIZENS CONNECT (4 Easy Steps)
      ======================================================== */}
      <section id="citizen-features" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-sky-700 font-bold text-base">
            <HiOutlineQrCode className="w-5 h-5" />
            <span>सरल प्रक्रिया</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            सिर्फ 4 आसान कदमों में जुड़ें।
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 font-medium">
            नागरिकों के लिए ऐप से जुड़ना बेहद आसान और सुरक्षित है।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "कदम 1", title: "QR कोड स्कैन करें", desc: "या ऐप का लिंक खोलें।", icon: <HiOutlineQrCode className="w-10 h-10 text-[#f26522]" /> },
            { step: "कदम 2", title: "ऐप डाउनलोड करें", desc: "अपने मोबाइल में ऐप इंस्टॉल करें।", icon: <HiOutlineArrowDownTray className="w-10 h-10 text-[#0c2340]" /> },
            { step: "कदम 3", title: "मोबाइल नंबर डालें", desc: "OTP से अपना अकाउंट बनाएं।", icon: <HiOutlineDevicePhoneMobile className="w-10 h-10 text-[#0a8543]" /> },
            { step: "कदम 4", title: "ऐप से जुड़ जाएं", desc: "सभी उपलब्ध सुविधाओं का लाभ लें।", icon: <HiOutlineCheckBadge className="w-10 h-10 text-amber-500" /> }
          ].map((s, idx) => (
            <div key={idx} className="premium-card p-6 sm:p-8 text-center space-y-4 relative">
              <span className="inline-block px-3 py-1 rounded-full bg-[#f26522]/10 text-[#f26522] font-extrabold text-sm">
                {s.step}
              </span>
              <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto shadow-xs">
                {s.icon}
              </div>
              <h3 className="text-2xl font-extrabold text-[#0c2340]">
                {s.title}
              </h3>
              <p className="text-lg text-slate-600 font-medium">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <button
            onClick={() => handleScrollTo('#live-demo')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#0a8543] to-emerald-700 hover:from-emerald-700 hover:to-[#0a8543] text-white font-extrabold text-xl shadow-lg transition-all flex items-center gap-3 mx-auto transform hover:scale-103"
          >
            <HiOutlineDevicePhoneMobile className="w-6 h-6" />
            <span>अभी ऐप चलाकर देखें</span>
          </button>
        </div>
      </section>

      {/* ========================================================
          7. DIGITAL COMMUNITY SECTION
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-14 shadow-xl">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-base">
              <HiOutlineUserGroup className="w-5 h-5" />
              <span>डिजिटल कम्युनिटी नेटवर्क</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
              अपने क्षेत्र के लोगों को एक ही ऐप पर जोड़ें।
            </h2>

            <p className="text-lg sm:text-2xl text-slate-600 font-medium">
              अपने क्षेत्र के लोगों की जानकारी और सार्वजनिक गतिविधियों का रिकॉर्ड एक ही डिजिटल प्लेटफॉर्म पर संभालें।
            </p>
          </div>

          <div className="relative py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
              {[
                { name: "नागरिक", color: "border-orange-500 bg-orange-50 text-[#f26522]" },
                { name: "सदस्य", color: "border-blue-500 bg-blue-50 text-blue-700" },
                { name: "स्वयंसेवक", color: "border-emerald-500 bg-emerald-50 text-[#0a8543]" },
                { name: "टीम", color: "border-purple-500 bg-purple-50 text-purple-700" },
                { name: "गांव", color: "border-amber-500 bg-amber-50 text-amber-700" },
                { name: "वार्ड", color: "border-sky-500 bg-sky-50 text-sky-700" },
                { name: "पंचायत", color: "border-teal-500 bg-teal-50 text-teal-700" },
                { name: "ब्लॉक", color: "border-indigo-500 bg-indigo-50 text-indigo-700" }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border-2 ${item.color} shadow-sm font-extrabold text-xl sm:text-2xl transition-all duration-300 hover:scale-105`}
                >
                  {item.name}
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-slate-50 border border-slate-200 rounded-2xl text-center">
              <div className="text-lg sm:text-xl font-bold text-[#0c2340]">
                एक केंद्रीय ऐप से जुड़े सभी 8 घटक — पारदर्शी, सुरक्षित एवं गतिशील प्रबंधन।
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. ADMIN PANEL SECTION
      ======================================================== */}
      <section id="admin-panel" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white font-bold text-base">
            <HiOutlineComputerDesktop className="w-5 h-5 text-amber-400" />
            <span>केंद्रीय नियंत्रण कक्ष</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            पूरा ऐप संभालें, एक ही जगह से।
          </h2>

          <div className="text-xl sm:text-2xl font-bold text-[#f26522]">
            आपका ऐप, आपका कंट्रोल, आपकी अपनी टीम।
          </div>

          <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed">
            अपने मोबाइल ऐप की सारी जानकारी, नागरिकों का रिकॉर्ड, विकास कार्य, शिकायतें, कार्यक्रम और जरूरी सूचनाएं एक ही एडमिन पैनल से संभालें।
          </p>
        </div>

        {/* 16 PWA Citizen App Screens & Features with Real Screen Thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {adminFeatures.map((af, idx) => {
            const adminImg = [
              pwaHomeScreenshot,
              pwaAboutScreenshot,
              pwaWorksScreenshot,
              pwaEventsScreenshot,
              pwaPollsScreenshot,
              pwaComplaintsScreenshot,
              pwaMembershipScreenshot,
              pwaGalleryScreenshot,
              pwaNewsScreenshot,
              pwaMenuScreenshot,
              pwaManifestoScreenshot,
              pwaPosterScreenshot,
              pwaVideoScreenshot,
              pwaNotificationsScreenshot,
              pwaPrivacyScreenshot,
              pwaTermsScreenshot
            ][idx];
            const isFullAppCard = true;
            return (
              <div
                key={af.num}
                className="premium-card p-5 flex flex-col justify-between space-y-4 border border-slate-200/90 hover:border-[#0c2340] transition-all bg-white group rounded-2xl shadow-sm hover:shadow-xl relative overflow-hidden"
              >
                {/* Background Subtle Gradient Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${af.color} rounded-bl-full pointer-events-none`}></div>

                <div className="space-y-3 relative z-10">
                  {/* Top Thumbnail Image from App Screenshots */}
                  <div className="w-full bg-gradient-to-b from-slate-50 to-orange-50/30 flex items-center justify-center py-2 rounded-xl overflow-hidden border border-slate-200 relative group-hover:scale-102 transition-transform duration-300">
                    <img
                      src={adminImg}
                      alt={af.title}
                      className="w-full h-auto max-h-[460px] object-contain rounded-lg shadow-sm border border-slate-200/60"
                      loading="lazy"
                    />
                  </div>

                  {/* Header: Icon Avatar + Feature Title */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-[#0c2340] group-hover:text-white transition-colors">
                      {af.icon}
                    </div>
                    <h3 className="text-xl font-extrabold text-[#0c2340] group-hover:text-[#f26522] transition-colors leading-snug">
                      {af.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    {af.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold relative z-10">
                  <span className="text-slate-500">एडमिन कंट्रोल</span>
                  <span className="text-[#0a8543] flex items-center gap-1">
                    <HiOutlineCheckCircle className="w-4 h-4" />
                    <span>पूर्ण अधिकार</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          9. LIVE DEMO SECTION (Zigzag Video Recordings & Features)
      ======================================================== */}
      <section id="live-demo" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0a8543] font-bold text-base shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>100% लाइव डेमो और पारदर्शी उत्पाद</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340] tracking-tight">
            पहले ऐप चलाकर देखें, फिर फैसला करें।
          </h2>

          <p className="text-lg sm:text-2xl text-slate-600 font-medium">
            हमारे तीनों माध्यमों का लाइव डेमो अभी देखें — पारदर्शी और वास्तविक उत्पाद।
          </p>
        </div>

        {/* ZIG-ZAG SHOWCASE 1: Citizen Mobile App Recording (Phone Left, Features Right) */}
        <div className="bg-gradient-to-br from-orange-50/50 via-white to-amber-50/30 rounded-3xl p-6 sm:p-10 border border-orange-100 shadow-xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left: Smartphone Recording Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[280px] sm:w-[310px] h-[580px] sm:h-[620px] bg-slate-900 rounded-[44px] p-3 shadow-2xl border-4 border-slate-700/80 ring-1 ring-slate-900/10">
                {/* Phone Speaker & Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-900 rounded-b-2xl z-20 flex items-center justify-center">
                  <div className="w-10 h-1 bg-slate-700 rounded-full"></div>
                </div>

                {/* Video Container */}
                <div className="w-full h-full rounded-[34px] overflow-hidden bg-black relative">
                  <video
                    src={citizenPromoVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/20 whitespace-nowrap">
                    📱 सिटिजन मोबाइल ऐप लाइव स्क्रीन
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Citizen App Info & Top Features */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-[#f26522] font-bold text-sm border border-orange-200">
                <HiOutlineDevicePhoneMobile className="w-4 h-4" />
                सिटिजन मोबाइल ऐप
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0c2340] leading-tight">
                जनता से सीधा जुड़ाव — आपके नाम का ब्रांडेड मोबाइल ऐप
              </h3>

              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                नागरिकों को किसी दफ्तर के चक्कर नहीं लगाने पड़ेंगे। एक क्लिक में वे अपनी समस्याएं दर्ज कर सकते हैं, विकास कार्यों की प्रगति देख सकते हैं और सीधे आपके साथ जुड़ सकते हैं।
              </p>

              {/* 4 Key Features Pill Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  { title: "आसान OTP रजिस्ट्रेशन", desc: "बिना पासवर्ड झंझट, मोबाइल नंबर से 1-क्लिक लॉगिन" },
                  { title: "फोटो सहित समस्या दर्ज", desc: "स्थान (लोकेशन) व फोटो के साथ त्वरित शिकायत निवारण" },
                  { title: "विकास कार्य व योजनाएं", desc: "क्षेत्र में चल रहे सभी कार्यों की फोटो व बजट विवरण" },
                  { title: "डिजिटल पहचान पत्र (ID)", desc: "QR कोड युक्त सदस्य पहचान पत्र सीधे मोबाइल में" }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-[#f26522] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-extrabold text-[#0c2340]">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  onClick={onOpenDemoModal}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-lg shadow-lg hover:shadow-orange-500/30 transition-all flex items-center gap-2 transform hover:scale-102 cursor-pointer"
                >
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>फ्री डेमो अभी बुक करें</span>
                </button>

                <a
                  href="https://play.google.com/store/apps/details?id=digi.coders.drrkpatel&hl=en_IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0c2340] font-extrabold text-base shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FaGooglePlay className="w-5 h-5 text-[#0a8543]" />
                  <span>Play Store ऐप देखें</span>
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-slate-400" />
                </a>

                <a
                  href="https://election-app-pwa.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0c2340] font-bold text-base transition-all flex items-center gap-2 cursor-pointer"
                >
                  <HiOutlineGlobeAlt className="w-5 h-5 text-sky-600" />
                  <span>ऑनलाइन PWA ऐप</span>
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ZIG-ZAG SHOWCASE 2: Admin Panel Recording (Features Left, Laptop Right) */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0c2340] to-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left: Admin Panel Info & Key Features */}
            <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-amber-300 font-bold text-sm border border-white/20">
                <HiOutlineComputerDesktop className="w-4 h-4 text-[#f26522]" />
                कंट्रोल एडमिन पैनल
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                संपूर्ण चुनावी व संगठनात्मक नियंत्रण — एक केंद्रीय एडमिन डैशबोर्ड
              </h3>

              <p className="text-lg text-slate-200 font-medium leading-relaxed">
                अपने पूरे क्षेत्र की गतिविधियों को कंप्यूटर या मोबाइल से आसानी से मॉनिटर करें। कार्यकर्ताओं को काम सौंपें, समस्याओं के निस्तारण की लाइव स्थिति देखें और डेटा-आधारित रणनीति बनाएं।
              </p>

              {/* 4 Key Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  { title: "बूथ एवं वार्ड प्रबंधन", desc: "हर बूथ स्तर पर कार्यकर्ताओं और वोटर्स का सुरक्षित डेटाबेस" },
                  { title: "लाइव शिकायत SLA ट्रैकर", desc: "नागरिक शिकायतों को टीम को सौंपना व 24 घंटे में समाधान" },
                  { title: "विकास कार्य अपलोड व ट्रैकिंग", desc: "स्वीकृत बजट, कार्य प्रगति और फोटो सीधे पोर्टल पर जोड़ें" },
                  { title: "डायरेक्ट ब्रॉडकास्ट व सर्वे", desc: "एक क्लिक में सभी नागरिकों को पुश नोटिफिकेशन व व्हाट्सएप अलर्ट" }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-300 font-medium mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  onClick={onOpenDemoModal}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-lg shadow-lg hover:shadow-orange-500/30 transition-all flex items-center gap-2 transform hover:scale-102 cursor-pointer"
                >
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>एडमिन डेमो अभी बुक करें</span>
                </button>

                <a
                  href="https://admin-panel-beta-taupe.vercel.app/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-base shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <HiOutlineComputerDesktop className="w-5 h-5 text-amber-300" />
                  <span>लाइव एडमिन पोर्टल लॉगिन</span>
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right: Realistic Apple/Modern Laptop Device Mockup with Admin Video Recording */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="w-full max-w-[540px] flex flex-col items-center">

                {/* Laptop Display Lid */}
                <div className="w-full rounded-t-2xl sm:rounded-t-[20px] bg-[#1a202c] p-2.5 sm:p-3 border-2 border-slate-700 shadow-2xl relative">
                  {/* Web Camera Dot */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center">
                    <span className="w-0.5 h-0.5 rounded-full bg-sky-400"></span>
                  </div>

                  {/* Browser Window Header */}
                  <div className="bg-slate-900 rounded-t-lg px-3 py-1.5 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                    </div>
                    <div className="bg-slate-800/80 px-4 py-0.5 rounded-md text-[11px] font-medium text-slate-300 border border-slate-700/60 max-w-[200px] truncate">

                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                      लाइव रिकॉर्डिंग
                    </span>
                  </div>

                  {/* Screen Display Frame */}
                  <div className="aspect-[16/10] bg-black overflow-hidden relative rounded-b-lg">
                    <video
                      src={adminPromoVideo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md text-amber-300 text-[11px] font-bold border border-white/10 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>एडमिन पैनल स्क्रीन रिकॉर्डिंग</span>
                    </div>
                  </div>
                </div>

                {/* Laptop Base / Keyboard Hinge Bottom */}
                <div className="w-[106%] h-3.5 sm:h-4.5 bg-gradient-to-b from-[#2d3748] to-[#1a202c] rounded-b-xl border-t border-slate-600/70 shadow-2xl relative flex justify-center">
                  {/* Laptop Opening Notch */}
                  <div className="w-16 h-1 bg-[#1a202c] rounded-b-md"></div>
                </div>
                {/* Bottom Shadow Footprint */}
                <div className="w-[88%] h-3 bg-black/60 blur-md rounded-full mt-0.5"></div>

              </div>
            </div>

          </div>
        </div>

      </section>

      {/* ========================================================
          10. FREQUENTLY ASKED QUESTIONS (FAQ Accordion)
      ======================================================== */}
      <section id="contact-faq" className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-base">
            <HiOutlineQuestionMarkCircle className="w-5 h-5" />
            <span>प्रश्नोत्तरी</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            आपके सवाल, हमारे जवाब।
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 font-medium">
            प्लेटफॉर्म से संबंधित अक्सर पूछे जाने वाले जरूरी सवाल।
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="premium-card overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-extrabold text-xl sm:text-2xl text-[#0c2340] hover:text-[#f26522] transition-colors"
                >
                  <span>{faq.q}</span>
                  <div className={`p-2 rounded-full bg-slate-100 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-orange-100 text-[#f26522]' : 'text-slate-600'}`}>
                    <HiOutlineChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-lg sm:text-xl text-slate-600 font-medium border-t border-slate-100 pt-4 leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          11. FINAL CTA SECTION (Mission 2027)
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#0c2340] via-[#103058] to-[#040f1c] text-white p-8 sm:p-16 shadow-2xl relative overflow-hidden text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-amber-300 font-bold text-base border border-white/15">
            <HiOutlineSparkles className="w-5 h-5 text-[#f26522]" />
            <span>मिशन 2027</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white">
            नेतृत्व आपका, तकनीक हमारी।
          </h2>

          <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">
            जनता से सीधा जुड़ाव, डिजिटल नेतृत्व की नई शुरुआत।
          </div>

          <div className="inline-block px-5 py-2 rounded-xl bg-white/10 border border-white/20 text-orange-200 font-bold text-base sm:text-lg">
            Your Leadership. Your Community. Your Digital Platform.
          </div>

          <p className="text-lg sm:text-2xl text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
            अपने क्षेत्र की जानकारी, जनता की समस्याएं, विकास कार्य और सार्वजनिक सूचनाएं — सब कुछ एक ही डिजिटल प्लेटफॉर्म पर।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onOpenDemoModal}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xl shadow-lg transition-all transform hover:scale-103"
            >
              आज ही फ्री डेमो बुक करें
            </button>

            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#0c2340] font-extrabold text-xl shadow-lg transition-all flex items-center gap-2"
            >
              <HiOutlinePhone className="w-6 h-6 text-[#f26522]" />
              <span>हमारी टीम से बात करें</span>
            </a>

            <button
              onClick={() => handleScrollTo('#live-demo')}
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xl border border-white/20 transition-all flex items-center gap-2"
            >
              <HiOutlineGlobeAlt className="w-6 h-6 text-emerald-400" />
              <span>लाइव ऐप देखें</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
