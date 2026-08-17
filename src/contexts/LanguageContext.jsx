import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      projects: "Proyek",
      skills: "Keahlian",
      contact: "Kontak"
    },
    action: {
      downloadCV: "Unduh CV"
    },
    hero: {
      status: "Berbasis di Palembang, Indonesia · Open for Work",
      phrases: [
        "Seorang Web3 Developer.",
        "Pengembangan Blockchain.",
        "Pembuatan Smart Contract.",
        "Seorang Solidity Engineer."
      ],
      subtitle: "Saya Ega Pratama. Saya membangun aplikasi terdesentralisasi dan smart contract on-chain, mulai dari desain protokol hingga frontend dApp yang memukau.",
      btnWork: "Lihat Proyek →",
      btnTalk: "Mari Diskusi"
    },
    skillsPanel: {
      title: "SKILL STACK",
      hover: "🔊 Sorot untuk interaksi",
      activity: "Aktivitas",
      items: [
        { name: "Blockchain Dev", percent: 92, icon: "box" },
        { name: "Smart Contracts", percent: 90, icon: "file-code" },
        { name: "Web3 Dev", percent: 88, icon: "globe" },
        { name: "Solidity Security", percent: 85, icon: "shield" }
      ]
    },
    skillsData: {
      label: "Keahlian Teknis",
      title: "Teknologi yang",
      titleAccent: "saya kuasai.",
      desc: "Sebagai seorang engineer yang berfokus pada Web3, saya memiliki fondasi kuat di antarmuka (frontend) modern dan pengembangan smart contract. Berikut adalah tech-stack utama yang saya gunakan untuk membangun ekosistem desentralisasi.",
      items: [
        { name: "Blockchain Dev", percent: 92, icon: "box" },
        { name: "Smart Contracts", percent: 90, icon: "file-code" },
        { name: "Web3 Dev", percent: 88, icon: "globe" },
        { name: "Solidity Security", percent: 85, icon: "shield" },
        { name: "React & Next.js", percent: 82, icon: "code" },
        { name: "TypeScript", percent: 80, icon: "braces" },
        { name: "Node.js Backend", percent: 78, icon: "server" },
        { name: "UI/UX Design", percent: 75, icon: "layout" }
      ]
    },
    marquee: [
      { name: "Blockchain Development", sub: "EVM · Layer 2 · DeFi" },
      { name: "Smart Contract", sub: "Solidity · Hardhat · Security" },
      { name: "Web3 Development", sub: "dApps · Ethers.js · Wagmi" },
      { name: "Smart Contract Auditing", sub: "Security · Foundry · Gas" }
    ],
    about: {
      label: "Tentang Saya",
      hello: "Halo, saya",
      description: "Saya adalah <strong>Web3-focused engineer</strong>. Saya membangun web terdesentralisasi melalui <strong>pengembangan blockchain & smart contract</strong> serta <strong>aplikasi Web3</strong>, mulai dari protokol on-chain hingga dApp yang benar-benar digunakan oleh pengguna.",
      btnContact: "Hubungi Saya",
      btnProjects: "Lihat Proyek",
      stats: [
        { value: "3⁺", label: "Tahun Pengalaman" },
        { value: "7⁺", label: "Proyek Selesai" },
        { value: "6⁺", label: "Klien Terlayani" }
      ]
    },
    work: {
      label: "Pengalaman & Karya",
      title: "Karya Terpilih",
      titleAccent: "& Sertifikat.",
      tabProjects: "Proyek",
      tabCertificates: "Sertifikat",
      hintClick: "Klik untuk melihat detail ↗",
      githubBanner: "Ingin melihat lebih banyak?",
      githubExplore: "Jelajahi proyek lainnya di ",
      modalVisit: "Kunjungi Situs ↗",
      modalCTA: "Hubungi Saya →",
      btnShowMore: "Tampilkan Lebih Banyak ↓", 
      btnShowLess: "Tampilkan Lebih Sedikit ↑",
      projectsData: [
        {
          id: "p1", name: "Modern E-Commerce", cat: "Web Development", tag: "Web App", yr: "2026", cover: "/assets/sertifikat-dicoding.jpg", size: "large", link: "https://github.com/",
          desc: "Platform e-commerce dengan fitur keranjang belanja dan pembayaran terintegrasi secara real-time. Dibangun menggunakan teknologi modern untuk memastikan kecepatan dan keamanan transaksi pengguna.",
          tags: ["React", "Node.js", "Tailwind", "API"]
        },
        {
          id: "p2", name: "Dashboard Analitik", cat: "UI/UX Design", tag: "UI Design", yr: "2025", cover: "/assets/id-card.jpg", size: "med-r", link: "#",
          desc: "Desain antarmuka panel admin untuk memantau data dan statistik pengguna secara mendalam. Dilengkapi dengan grafik interaktif dan laporan otomatis.",
          tags: ["Figma", "Prototyping", "Wireframing"]
        },
        {
          id: "p3", name: "Web3 NFT Marketplace", cat: "Web3 Development", tag: "DApp", yr: "2026", cover: "/assets/id-card.jpg", size: "med-l", link: "#",
          desc: "Platform jual beli NFT berbasis Ethereum dengan fitur lazy minting dan smart contract terdesentralisasi. Pengguna dapat melakukan minting, lelang, dan penawaran tanpa biaya gas di awal.",
          tags: ["Solidity", "Web3.js", "React", "Ethereum"]
        },
        {
          id: "p4", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "Aplikasi pencatatan keuangan pribadi dengan grafik interaktif dan sinkronisasi cloud real-time. Membantu pengguna melacak pengeluaran dan pemasukan harian.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p5", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "Aplikasi pencatatan keuangan pribadi dengan grafik interaktif dan sinkronisasi cloud real-time. Membantu pengguna melacak pengeluaran dan pemasukan harian.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p6", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "Aplikasi pencatatan keuangan pribadi dengan grafik interaktif dan sinkronisasi cloud real-time. Membantu pengguna melacak pengeluaran dan pemasukan harian.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p7", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "Aplikasi pencatatan keuangan pribadi dengan grafik interaktif dan sinkronisasi cloud real-time. Membantu pengguna melacak pengeluaran dan pemasukan harian.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p8", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "Aplikasi pencatatan keuangan pribadi dengan grafik interaktif dan sinkronisasi cloud real-time. Membantu pengguna melacak pengeluaran dan pemasukan harian.",
          tags: ["Flutter", "Firebase", "Dart"]
        }
      ],
      certificatesData: [
        {
          id: "c1", name: "Frontend Web Developer", cat: "Sertifikasi Profesional", tag: "Certificate", yr: "2026", cover: "/assets/sertifikat-dicoding.jpg", size: "large", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi kelulusan program intensif pengembangan antarmuka web modern dari lembaga ternama. Menguji kemampuan dalam membangun web responsif dan interaktif.",
          tags: ["HTML", "CSS", "JavaScript", "React"]
        },
        {
          id: "c2", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c3", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c4", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c5", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c6", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c7", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c8", name: "Solidity Smart Contract", cat: "Sertifikasi Web3", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "/assets/sertifikat-dicoding.pdf",
          desc: "Sertifikasi pengembangan dan audit keamanan smart contract berbasis bahasa Solidity. Menjamin pemahaman mendalam tentang standar keamanan Web3.",
          tags: ["Solidity", "Blockchain", "Security"]
        }
      ]
    },
    contact: {
      label: "Kontak",
      title: "Mari bangun sesuatu",
      titleAccent: "bersama.",
      desc: "Punya ide proyek Web3, peluang kolaborasi, atau sekadar ingin menyapa? Jangan ragu untuk mengirim pesan. Saya selalu terbuka untuk diskusi teknologi baru.",
      bentoTitle: "Mari Terhubung",
      namePlace: "Nama Anda",
      emailPlace: "Alamat Email",
      msgPlace: "Ketik pesan Anda di sini...",
      btnSubmit: "Kirim Pesan",
      btnSent: "Pesan Terkirim!",
      infoTitle: "Hubungi Langsung",
      location: "Palembang, Indonesia"
    },

    footer: {
      copyright: "Didesain dan dibangun oleh Ega Pratama.",
      rights: "Seluruh hak cipta dilindungi.",
      backToTop: "Kembali ke Atas"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About Me",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact"
    },
    action: {
      downloadCV: "Download CV"
    },
    hero: {
      status: "Based in Palembang, Indonesia · Open for Work",
      phrases: [
        "A Web3 Developer.",
        "Blockchain Development.",
        "Smart Contract Development.",
        "A Solidity Engineer."
      ],
      subtitle: "I'm Ega Pratama. I build decentralized applications and smart contracts that live on-chain, from protocol design to polished dApp frontends.",
      btnWork: "View Work →",
      btnTalk: "Let's Talk"
    },
    skillsPanel: {
      title: "SKILL STACK",
      hover: "🔊 Hover to explore",
      activity: "Activity",
      items: [
        { name: "Blockchain Dev", percent: 92, icon: "box" },
        { name: "Smart Contracts", percent: 90, icon: "file-code" },
        { name: "Web3 Dev", percent: 88, icon: "globe" },
        { name: "Solidity Security", percent: 85, icon: "shield" },
      ]
    },
    skillsData: {
      label: "Technical Skills",
      title: "Technologies I",
      titleAccent: "master.",
      desc: "As a Web3-focused engineer, I have a strong foundation in modern frontend and smart contract development. Here is the core tech stack I use daily to build decentralized ecosystems.",
      items: [
        { name: "Blockchain Dev", percent: 92, icon: "box" },
        { name: "Smart Contracts", percent: 90, icon: "file-code" },
        { name: "Web3 Dev", percent: 88, icon: "globe" },
        { name: "Solidity Security", percent: 85, icon: "shield" },
        { name: "React & Next.js", percent: 82, icon: "code" },
        { name: "TypeScript", percent: 80, icon: "braces" },
        { name: "Node.js Backend", percent: 78, icon: "server" },
        { name: "UI/UX Design", percent: 75, icon: "layout" }
      ]
    },
    marquee: [
      { name: "Blockchain Development", sub: "EVM · Layer 2 · DeFi" },
      { name: "Smart Contract", sub: "Solidity · Hardhat · Security" },
      { name: "Web3 Development", sub: "dApps · Ethers.js · Wagmi" },
      { name: "Smart Contract Auditing", sub: "Security · Foundry · Gas" }
    ],
    about: {
      label: "About Me",
      hello: "Hello, I'm",
      description: "I'm a <strong>Web3-focused engineer</strong>. I build the decentralized web through <strong>blockchain & smart contract development</strong> and <strong>Web3 applications</strong>, from on-chain protocols to the dApps people actually use.",
      btnContact: "Get in touch",
      btnProjects: "View Projects",
      stats: [
        { value: "3⁺", label: "Years Exp." },
        { value: "7⁺", label: "Projects Shipped" },
        { value: "6⁺", label: "Clients Served" }
      ]
    },
    work: {
      label: "Experience & Work",
      title: "Selected Works",
      titleAccent: "& Certificates.",
      tabProjects: "Projects",
      tabCertificates: "Certificates",
      hintClick: "Click to view details ↗",
      githubBanner: "Want to see more?",
      githubExplore: "Explore more projects on ",
      modalVisit: "Visit Site ↗",
      modalCTA: "Get in touch →",
      btnShowMore: "Show More ↓", 
      btnShowLess: "Show Less ↑", 
      projectsData: [
        {
          id: "p1", name: "Modern E-Commerce", cat: "Web Development", tag: "Web App", yr: "2026", cover: "/assets/sertifikat-dicoding.jpg", size: "large", link: "https://github.com/",
          desc: "An e-commerce platform with real-time integrated shopping cart and payment features. Built using modern technologies to ensure speed and secure user transactions.",
          tags: ["React", "Node.js", "Tailwind", "API"]
        },
        {
          id: "p2", name: "Analytics Dashboard", cat: "UI/UX Design", tag: "UI Design", yr: "2025", cover: "/assets/id-card.jpg", size: "med-r", link: "#",
          desc: "An admin panel interface design for in-depth monitoring of user data and statistics. Equipped with interactive charts and automated reports.",
          tags: ["Figma", "Prototyping", "Wireframing"]
        },
        {
          id: "p3", name: "Web3 NFT Marketplace", cat: "Web3 Development", tag: "DApp", yr: "2026", cover: "/assets/id-card.jpg", size: "med-l", link: "#",
          desc: "An Ethereum-based NFT marketplace platform featuring lazy minting and decentralized smart contracts. Users can mint, auction, and offer without upfront gas fees.",
          tags: ["Solidity", "Web3.js", "React", "Ethereum"]
        },
        {
          id: "p4", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "A personal finance tracking application with interactive charts and real-time cloud synchronization. Helps users track daily expenses and income.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p5", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "A personal finance tracking application with interactive charts and real-time cloud synchronization. Helps users track daily expenses and income.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p6", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "A personal finance tracking application with interactive charts and real-time cloud synchronization. Helps users track daily expenses and income.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p7", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "A personal finance tracking application with interactive charts and real-time cloud synchronization. Helps users track daily expenses and income.",
          tags: ["Flutter", "Firebase", "Dart"]
        },
        {
          id: "p8", name: "Finance Tracker", cat: "Mobile App", tag: "App Dev", yr: "2025", cover: "/assets/id-card.jpg", size: "small", link: "#",
          desc: "A personal finance tracking application with interactive charts and real-time cloud synchronization. Helps users track daily expenses and income.",
          tags: ["Flutter", "Firebase", "Dart"]
        }
      ],
      certificatesData: [
        {
          id: "c1", name: "Frontend Web Developer", cat: "Professional Certification", tag: "Certificate", yr: "2026", cover: "/assets/sertifikat-dicoding.jpg", size: "large", link: "sertifikat-dicoding.pdf",
          desc: "Certification of completion for an intensive modern web interface development program from a reputable institution. Tests skills in building responsive and interactive webs.",
          tags: ["HTML", "CSS", "JavaScript", "React"]
        },
        {
          id: "c2", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c3", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c4", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c5", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c6", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c7", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
        {
          id: "c8", name: "Solidity Smart Contract", cat: "Web3 Certification", tag: "Certificate", yr: "2025", cover: "/assets/sertifikat-dicoding.jpg", size: "med-r", link: "sertifikat-dicoding.pdf",
          desc: "Certification for developing and auditing smart contract security based on Solidity. Ensures in-depth understanding of Web3 security standards.",
          tags: ["Solidity", "Blockchain", "Security"]
        },
      ]
    },
    contact: {
      label: "Contact",
      title: "Let's build something",
      titleAccent: "together.",
      desc: "Have a Web3 project idea, collaboration opportunity, or just want to say hi? Don't hesitate to reach out. I'm always open to discussing new tech.",
      bentoTitle: "Connect With Me",
      namePlace: "Your Name",
      emailPlace: "Email Address",
      msgPlace: "Type your message here...",
      btnSubmit: "Send Message",
      btnSent: "Message Sent!",
      infoTitle: "Direct Contact",
      location: "Palembang, Indonesia"
    },

    footer: {
      copyright: "Designed and built by Ega Pratama.",
      rights: "All rights reserved.",
      backToTop: "Back to Top"
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('id');

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);