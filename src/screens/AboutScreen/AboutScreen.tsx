import { IoArrowForward } from 'react-icons/io5';
import { aboutStyles } from './AboutStyle';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function AboutScreen() {
  const { lang } = useLanguage();

  const [ref1, isVisible1] = useScrollReveal(0.2);
  const [ref2, isVisible2] = useScrollReveal(0.2);
  const [ref3, isVisible3] = useScrollReveal(0.15);

  const content = {
    id: {
      eyebrow: 'TENTANG SAYA',
      leadMain: 'Membangun dan menjaga koneksi jaringan tetap stabil, ',
      leadSub: 'mulai dari jalur kabel lapangan hingga konfigurasi perangkat di sisi pengguna.',
      storyTitle: 'Berangkat dari Praktik Lapangan',
      storyP1:
        'Saya Akhmad Dwi Prasetyo, siswa Teknik Komputer dan Jaringan di SMKN 2 Kudus. Ketertarikan saya di bidang jaringan berawal dari rasa ingin tahu tentang bagaimana koneksi internet diantar dari tiang distribusi hingga bisa dipakai lancar di rumah.',
      storyP2:
        'Saat menjalani praktik kerja lapangan di LOKA.NET, saya terjun langsung memasang jaringan baru, menarik kabel dropcore, menyambung jalur fiber optik yang putus, hingga mengaktifkan perangkat router dan ONT di lokasi pelanggan.',
      pillars: [
        {
          num: '01',
          title: 'Instalasi & Perawatan FTTH',
          desc: 'Penarikan kabel dropcore dari ODP, perapian jalur distribusi udara, penyambungan serat optik, dan pengecekan redaman sinyal hingga aktivasi ONT pelanggan.',
        },
        {
          num: '02',
          title: 'Konfigurasi MikroTik & LAN',
          desc: 'Pengaturan gateway IP, DNS, manajemen bandwidth dan user hotspot pada RouterBoard MikroTik, serta pengkabelan UTP RJ45 dan server Linux lokal.',
        },
        {
          num: '03',
          title: 'Eksperimen Otomasi IoT',
          desc: 'Merakit modul mikrokontroler ESP8266 dan relay berbasis Wi-Fi untuk kendali perangkat kelistrikan jarak jauh.',
        },
      ],
      location: 'KUDUS, JAWA TENGAH • SMKN 2 KUDUS',
      cta: 'Lihat Riwayat Pengalaman',
    },
    en: {
      eyebrow: 'ABOUT ME',
      leadMain: 'Building and keeping network connections reliable, ',
      leadSub: 'from outdoor fiber lines down to local router configurations.',
      storyTitle: 'Grounded in Field Experience',
      storyP1:
        "I'm Akhmad Dwi Prasetyo, a Computer and Network Engineering student at SMKN 2 Kudus. My interest in networking started with understanding how internet connectivity travels from distribution poles straight into a user's home.",
      storyP2:
        'During my field internship at LOKA.NET, I worked on-site deploying new customer lines, routing dropcore cables, splicing damaged fiber links, and provisioning ONT and router devices.',
      pillars: [
        {
          num: '01',
          title: 'FTTH Deployment & Maintenance',
          desc: 'Dropcore routing from ODP boxes, aerial cable management, optical fiber splicing, signal attenuation checks, and customer ONT activation.',
        },
        {
          num: '02',
          title: 'MikroTik & LAN Setup',
          desc: 'IP gateway, DNS, hotspot user management on MikroTik RouterBoard, structured UTP RJ45 cabling, and local Linux server environments.',
        },
        {
          num: '03',
          title: 'IoT Automation Prototypes',
          desc: 'Building Wi-Fi enabled ESP8266 microcontroller and relay circuits for remote electrical switching and control.',
        },
      ],
      location: 'KUDUS, CENTRAL JAVA • SMKN 2 KUDUS',
      cta: 'View Experience Timeline',
    },
  }[lang] ?? {
    eyebrow: 'TENTANG SAYA',
    leadMain: 'Membangun dan menjaga koneksi jaringan tetap stabil, ',
    leadSub: 'mulai dari jalur kabel lapangan hingga konfigurasi perangkat di sisi pengguna.',
    storyTitle: 'Berangkat dari Praktik Lapangan',
    storyP1:
      'Saya Akhmad Dwi Prasetyo, siswa Teknik Komputer dan Jaringan di SMKN 2 Kudus. Ketertarikan saya di bidang jaringan berawal dari rasa ingin tahu tentang bagaimana koneksi internet diantar dari tiang distribusi hingga bisa dipakai lancar di rumah.',
    storyP2:
      'Saat menjalani praktik kerja lapangan di LOKA.NET, saya terjun langsung memasang jaringan baru, menarik kabel dropcore, menyambung jalur fiber optik yang putus, hingga mengaktifkan perangkat router dan ONT di lokasi pelanggan.',
    pillars: [
      {
        num: '01',
        title: 'Instalasi & Perawatan FTTH',
        desc: 'Penarikan kabel dropcore dari ODP, perapian jalur distribusi udara, penyambungan serat optik, dan pengecekan redaman sinyal hingga aktivasi ONT pelanggan.',
      },
      {
        num: '02',
        title: 'Konfigurasi MikroTik & LAN',
        desc: 'Pengaturan gateway IP, DNS, manajemen bandwidth dan user hotspot pada RouterBoard MikroTik, serta pengkabelan UTP RJ45 dan server Linux lokal.',
      },
      {
        num: '03',
        title: 'Eksperimen Otomasi IoT',
        desc: 'Merakit modul mikrokontroler ESP8266 dan relay berbasis Wi-Fi untuk kendali perangkat kelistrikan jarak jauh.',
      },
    ],
    location: 'KUDUS, JAWA TENGAH • SMKN 2 KUDUS',
    cta: 'Lihat Riwayat Pengalaman',
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className={aboutStyles.section}>
      <div className={aboutStyles.container}>
        {/* Babak 1: Pernyataan Pembuka */}
        <div
          ref={ref1}
          className={`${aboutStyles.introBlock} ${aboutStyles.revealBase} ${
            isVisible1 ? aboutStyles.revealIn : aboutStyles.revealOut
          }`}
        >
          <span translate="no" className={`${aboutStyles.eyebrow} notranslate`}>
            {content.eyebrow}
          </span>
          <h2 translate="no" className={`${aboutStyles.leadHeading} notranslate`}>
            {content.leadMain}
            <span className={aboutStyles.leadMuted}>{content.leadSub}</span>
          </h2>
        </div>

        {/* Babak 2: Ilustrasi Topologi Jaringan + Cerita Lapangan */}
        <div
          ref={ref2}
          className={`${aboutStyles.storyGrid} ${aboutStyles.revealBase} ${
            isVisible2 ? aboutStyles.revealIn : aboutStyles.revealOut
          }`}
        >
          {/* Ilustrasi Vektor Arsitektural */}
          <div className={aboutStyles.illustrationCol}>
            <div className={aboutStyles.illustrationGlow} />
            <div className={aboutStyles.illustrationWrap}>
              <svg
                viewBox="0 0 420 280"
                className="w-full h-auto"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Ilustrasi Jalur Jaringan FTTH ke Perangkat"
              >
                <g stroke="currentColor" strokeOpacity="0.07" strokeWidth="1">
                  <line x1="0" y1="70" x2="420" y2="70" />
                  <line x1="0" y1="140" x2="420" y2="140" />
                  <line x1="0" y1="210" x2="420" y2="210" />
                  <line x1="105" y1="0" x2="105" y2="280" />
                  <line x1="210" y1="0" x2="210" y2="280" />
                  <line x1="315" y1="0" x2="315" y2="280" />
                </g>

                <path
                  d="M 65 75 C 145 75, 145 140, 210 140"
                  stroke="#2B59FF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 210 140 C 275 140, 275 75, 355 75"
                  stroke="#2B59FF"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <path
                  d="M 210 140 C 275 140, 275 205, 355 205"
                  stroke="#FF7A1A"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                <rect
                  x="25"
                  y="47"
                  width="80"
                  height="56"
                  rx="14"
                  fill="var(--bg-canvas)"
                  stroke="#2B59FF"
                  strokeWidth="1.5"
                />
                <circle cx="45" cy="67" r="4" fill="#2B59FF" />
                <text
                  x="38"
                  y="89"
                  fill="currentColor"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  ODP-FTTH
                </text>

                <rect
                  x="162"
                  y="108"
                  width="96"
                  height="64"
                  rx="16"
                  fill="#2B59FF"
                />
                <circle cx="182" cy="128" r="4" fill="#FF7A1A" />
                <circle cx="195" cy="128" r="4" fill="#FFFFFF" fillOpacity="0.8" />
                <text
                  x="178"
                  y="153"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  MIKROTIK
                </text>

                <rect
                  x="315"
                  y="47"
                  width="82"
                  height="56"
                  rx="14"
                  fill="var(--bg-canvas)"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth="1.5"
                />
                <circle cx="333" cy="67" r="4" fill="#2B59FF" />
                <text
                  x="328"
                  y="89"
                  fill="currentColor"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  LAN/SRV
                </text>

                <rect
                  x="315"
                  y="177"
                  width="82"
                  height="56"
                  rx="14"
                  fill="var(--bg-canvas)"
                  stroke="#FF7A1A"
                  strokeWidth="1.5"
                />
                <circle cx="333" cy="197" r="4" fill="#FF7A1A" />
                <text
                  x="328"
                  y="219"
                  fill="currentColor"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  ESP-IOT
                </text>

                <text
                  x="25"
                  y="255"
                  fill="currentColor"
                  fillOpacity="0.45"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  TOPOLOGY // OPTICAL TO ENDPOINT
                </text>
              </svg>
            </div>
          </div>

          {/* Narasi Lapangan */}
          <div translate="no" className={`${aboutStyles.narrativeCol} notranslate`}>
            <h3 className={aboutStyles.narrativeTitle}>{content.storyTitle}</h3>
            <p className={aboutStyles.narrativeText}>{content.storyP1}</p>
            <p className={aboutStyles.narrativeText}>{content.storyP2}</p>
          </div>
        </div>

        {/* Babak 3: 3 Pilar Kerja Editorial */}
        <div
          ref={ref3}
          className={`${aboutStyles.revealBase} ${
            isVisible3 ? aboutStyles.revealIn : aboutStyles.revealOut
          }`}
        >
          <div translate="no" className={`${aboutStyles.pillarsWrap} notranslate`}>
            {content.pillars.map((item) => (
              <div key={item.num} className={aboutStyles.pillarRow}>
                <span className={aboutStyles.pillarIndex}>{item.num}</span>
                <h4 className={aboutStyles.pillarTitle}>{item.title}</h4>
                <p className={aboutStyles.pillarDesc}>{item.desc}</p>
              </div>
            ))}
          </div>

          <div className={aboutStyles.footerAction}>
            <span translate="no" className={`${aboutStyles.locationNote} notranslate`}>
              {content.location}
            </span>
            <button
              onClick={() => scrollTo('experience')}
              className={aboutStyles.ctaBtn}
            >
              <span translate="no" className="notranslate">{content.cta}</span>
              <IoArrowForward size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}