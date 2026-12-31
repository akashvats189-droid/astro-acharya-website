# Astro Acharya Akash Website

✨ **Your Guide to Celestial Wisdom and Cosmic Destiny** ✨

**Live Website:** [https://www.shribalajisevadham.com](https://www.shribalajisevadham.com)

## 📌 About

Astro Acharya Akash (श्री बालाजी ज्योतिष कार्यालय एवम् सेवा धाम) is a professional astrology and celestial guidance website built with [Astro](https://astro.build), a modern static site builder. We provide accurate astrological readings, personalized guidance, and spiritual insights based on Vedic principles.

## 🌟 Features

- **Birth Chart Analysis** - Comprehensive natal chart readings (कुंडली विश्लेषण)
- **Horoscope Readings** - Daily, weekly, and yearly predictions (दैनिक राशिफल)
- **Gemstone Guidance** - Personalized stone recommendations (रत्न परामर्श)
- **Relationship Compatibility** - Love and relationship insights (कुंडली मिलान)
- **Vastu Consultation** - Harmonize your living spaces (वास्तु परामर्श)
- **Career Guidance** - Professional astrological insights (करियर एवं व्यापार मार्गदर्शन)
- **Panchang & Remedies** - Daily Panchang and Vedic remedies (पंचांग एवं उपाय)

## 🏗️ Project Structure

```text
├── public/
│   └── sitemap.xml          # XML sitemap for search engines
├── src/
│   ├── pages/
│   │   ├── index.astro      # Homepage
│   │   ├── about.astro      # About us page
│   │   ├── services.astro   # Services listing
│   │   ├── contact.astro    # Contact form
│   │   ├── dakshina.astro   # Dakshina / consultation fees
│   │   ├── panchang.astro   # Panchang details
│   │   └── remedies.astro   # Astrological remedies
│   ├── components/
│   │   ├── Hero.astro       # Hero section
│   │   ├── Services.astro   # Services showcase
│   │   └── ServiceCard.astro # Service card component
│   ├── layouts/
│   │   └── Layout.astro     # Main layout with navigation & SEO meta tags
│   └── styles/
│       └── global.css       # Global styles
├── aaj-ka-rashifal.html     # Daily horoscope page
├── astro.config.mjs         # Astro configuration
└── vercel.json              # Vercel build & deployment configuration 
