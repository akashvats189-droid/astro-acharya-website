---
// src/pages/index.astro
const siteTitle = "श्री बालाजी सेवा धाम | आचार्य आकाश शास्त्री";
const phone = "8958892468";
const whatsappLink = `https://wa.me/91${phone}?text=${encodeURIComponent("नमस्ते आचार्य जी, मुझे ज्योतिष परामर्श लेना है।")}`;

const services = [
  {
    icon: "🪐",
    title: "जन्म कुंडली विश्लेषण",
    desc: "ग्रहों की स्थिति, दशा-महादशा, राजयोग, और दोषों का सटीक एवं विस्तृत वैदिक विश्लेषण।"
  },
  {
    icon: "💍",
    title: "विवाह एवं गुण मिलान",
    desc: "सुखी दांपत्य जीवन के लिए अष्टकूट मिलान, मांगलिक दोष विचार और सटीक विवाह मुहूर्त।"
  },
  {
    icon: "💼",
    title: "करियर एवं व्यापार",
    desc: "नौकरी, पदोन्नति, व्यापार में वृद्धि और आर्थिक समस्याओं से मुक्ति के प्रभावी ज्योतिषीय उपाय।"
  },
  {
    icon: "🧭",
    title: "वास्तु शास्त्र परामर्श",
    desc: "घर, दुकान, ऑफिस और फैक्ट्री के वास्तु दोषों का बिना तोड़-फोड़ सटीक समाधान।"
  },
  {
    icon: "🪔",
    title: "पूजा-पाठ एवं उपाय",
    desc: "कालसर्प, पितृ दोष, नवग्रह शांति, रुद्राभिषेक और सभी प्रकार के वैदिक अनुष्ठान।"
  },
  {
    icon: "✨",
    title: "दैनिक राशिफल एवं पंचांग",
    desc: "आपकी चंद्र राशि के अनुसार आज का भविष्यफल, शुभ मुहूर्त, राहुकाल और चौघड़िया।"
  }
];

const zodiacs = [
  { name: "मेष", en: "Aries", symbol: "♈" },
  { name: "वृषभ", en: "Taurus", symbol: "♉" },
  { name: "मिथुन", en: "Gemini", symbol: "♊" },
  { name: "कर्क", en: "Cancer", symbol: "♋" },
  { name: "सिंह", en: "Leo", symbol: "♌" },
  { name: "कन्या", en: "Virgo", symbol: "♍" },
  { name: "तुला", en: "Libra", symbol: "♎" },
  { name: "वृश्चिक", en: "Scorpio", symbol: "♏" },
  { name: "धनु", en: "Sagittarius", symbol: "♐" },
  { name: "मकर", en: "Capricorn", symbol: "♑" },
  { name: "कुंभ", en: "Aquarius", symbol: "♒" },
  { name: "मीन", en: "Pisces", symbol: "♓" }
];
---

<!DOCTYPE html>
<html lang="hi" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{siteTitle}</title>
  <meta name="description" content="आचार्य आकाश शास्त्री (साहित्य एवं ज्योतिष आचार्य) - 15 वर्षों का अनुभव। कुंडली विश्लेषण, वास्तु शास्त्र, विवाह मिलान और वैदिक उपाय।" />
</head>
<body class="bg-dark text-gray-100 font-sans antialiased selection:bg-primary selection:text-dark">

  <!-- Header / Navbar -->
  <header class="sticky top-0 z-50 bg-dark/90 backdrop-blur-md border-b border-secondary/60">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2">
        <span class="text-2xl">ॐ</span>
        <div>
          <span class="text-lg sm:text-xl font-bold text-primary block leading-tight">श्री बालाजी सेवा धाम</span>
          <span class="text-[11px] text-gray-400 block leading-none">Astro आचार्य • ज्योतिष कार्यालय</span>
        </div>
      </a>

      <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
        <a href="#services" class="hover:text-primary transition">सेवाएँ</a>
        <a href="#rashifal" class="hover:text-primary transition">राशिफल</a>
        <a href="#about" class="hover:text-primary transition">परिचय</a>
        <a href="#contact" class="hover:text-primary transition">संपर्क</a>
      </nav>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        class="bg-primary text-dark font-semibold px-4 py-2 rounded-lg text-sm hover:opacity-90 transition shadow-lg shadow-primary/20"
      >
        परामर्श बुक करें
      </a>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-secondary/40">
    <div class="absolute inset-0 bg-gradient-to-b from-secondary/40 via-dark to-dark pointer-events-none"></div>
    <div class="relative max-w-4xl mx-auto text-center">
      <span class="inline-block bg-surface border border-primary/40 text-primary text-xs sm:text-sm font-medium px-4 py-1.5 rounded-full mb-6">
        15 वर्षों से निरंतर ज्योतिष एवं वास्तु सेवा
      </span>
      <h1 class="text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
        सटीक वैदिक ज्योतिष द्वारा <br />
        <span class="text-primary">जीवन की दिशा और समाधान</span>
      </h1>
      <p class="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
        आचार्य आकाश शास्त्री (साहित्य एवं ज्योतिष आचार्य) के मार्गदर्शन में अपनी जन्म कुंडली, विवाह, करियर, व्यापार और वास्तु से जुड़ी हर समस्या का प्रामाणिक समाधान पाएँ।
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href={`tel:+91${phone}`}
          class="w-full sm:w-auto bg-primary text-dark font-bold px-8 py-3.5 rounded-xl hover:opacity-90 transition shadow-lg shadow-primary/25 text-base"
        >
          📞 कॉल करें: {phone}
        </a>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          class="w-full sm:w-auto bg-surface border border-primary/50 text-primary font-semibold px-8 py-3.5 rounded-xl hover:bg-secondary/50 transition text-base"
        >
          💬 WhatsApp पर बात करें
        </a>
      </div>
    </div>
  </section>

  <!-- Services Section -->
  <section id="services" class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <div class="text-center mb-12">
      <h2 class="text-2xl sm:text-4xl font-bold text-primary mb-3">हमारी प्रमुख सेवाएँ</h2>
      <p class="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
        वैदिक सिद्धांतों पर आधारित सटीक गणना और सरल, प्रभावी उपाय।
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map((service) => (
        <div class="bg-surface border border-secondary hover:border-primary/60 rounded-2xl p-6 transition duration-300 shadow-lg">
          <div class="text-3xl mb-4 bg-secondary/50 w-14 h-14 flex items-center justify-center rounded-xl border border-primary/20">
            {service.icon}
          </div>
          <h3 class="text-xl font-bold text-white mb-2">{service.title}</h3>
          <p class="text-gray-300 text-sm leading-relaxed">{service.desc}</p>
        </div>
      ))}
    </div>
  </section>

  <!-- Zodiac / Rashifal Section -->
  <section id="rashifal" class="py-16 px-4 sm:px-6 lg:px-8 bg-surface/40 border-y border-secondary/40">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-10">
        <h2 class="text-2xl sm:text-4xl font-bold text-primary mb-3">आज का राशिफल</h2>
        <p class="text-gray-400 text-sm sm:text-base">अपनी राशि चुनकर दैनिक भविष्यफल और शुभ समय जानें।</p>
      </div>

      <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {zodiacs.map((z) => (
          <a
            href="/aaj-ka-rashifal.html"
            class="bg-surface border border-secondary hover:border-primary hover:bg-secondary/40 rounded-xl p-4 text-center transition group"
          >
            <span class="text-2xl sm:text-3xl block mb-1 text-primary group-hover:scale-110 transition-transform">
              {z.symbol}
            </span>
            <span class="font-bold text-white text-sm block">{z.name}</span>
            <span class="text-[11px] text-gray-400 block">{z.en}</span>
          </a>
        ))}
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section id="about" class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
    <div class="bg-surface border border-secondary rounded-3xl p-8 sm:p-12 shadow-xl">
      <div class="text-center sm:text-left">
        <span class="text-primary text-sm font-semibold uppercase tracking-wider">परिचय</span>
        <h2 class="text-2xl sm:text-4xl font-bold text-white mt-2 mb-4">आचार्य आकाश शास्त्री</h2>
        <p class="text-gray-300 leading-relaxed mb-6 text-sm sm:text-base">
          साहित्य आचार्य एवं ज्योतिष आचार्य के रूप में पिछले 15 वर्षों से निरंतर ज्योतिष, वास्तु और वैदिक कर्मकांड की सेवा प्रदान कर रहे हैं। भारत सरकार से उद्यम रजिस्टर्ड <strong class="text-primary">श्री बालाजी ज्योतिष कार्यालय एवम् सेवा धाम</strong> के माध्यम से देश-विदेश के हजारों लोगों को सटीक मार्गदर्शन मिल चुका है।
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-secondary/60 text-sm text-gray-300">
          <div class="bg-dark/60 p-4 rounded-xl border border-secondary/50">
            <strong class="text-primary block mb-1">📍 मुख्य कार्यालय (मेरठ)</strong>
            सरधना रोड, पोहल्ली, मेरठ, उत्तर प्रदेश
          </div>
          <div class="bg-dark/60 p-4 rounded-xl border border-secondary/50">
            <strong class="text-primary block mb-1">📍 दूसरा कार्यालय (ग्रेटर नोएडा वेस्ट)</strong>
            Plot No. 297, Sector 12, Greater Noida West<br />
            <span class="text-xs text-gray-400">(हर महीने के आखिरी शनिवार को उपलब्ध)</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer / Contact -->
  <footer id="contact" class="bg-dark border-t border-secondary/60 py-10 px-4 sm:px-6 lg:px-8 text-center">
    <div class="max-w-4xl mx-auto">
      <h3 class="text-xl font-bold text-primary mb-2">श्री बालाजी सेवा धाम | Astro आचार्य</h3>
      <p class="text-gray-400 text-sm mb-4">परामर्श हेतु संपर्क करें: <a href={`tel:+91${phone}`} class="text-white hover:text-primary font-semibold">{phone}</a></p>
      <p class="text-xs text-gray-500">
        © {new Date().getFullYear()} आचार्य आकाश शास्त्री। सर्वाधिकार सुरक्षित।
      </p>
    </div>
  </footer>

</body>
</html>
