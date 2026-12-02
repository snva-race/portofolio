export interface ProjectWorkStep {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  problem: string;
  workSteps: ProjectWorkStep[];
  resultAndTools: string;
  image: string;
  imageCaption: string;
}

export interface ProjectsContent {
  title: string;
  viewDetailsLabel: string;
  closeLabel: string;
  problemHeading: string;
  workHeading: string;
  resultHeading: string;
  items: ProjectItem[];
}

export const PROJECTS_DATA: Record<'id' | 'en', ProjectsContent> = {
  id: {
    title: 'Proyek Unggulan',
    viewDetailsLabel: 'Lihat Detail',
    closeLabel: 'Tutup',
    problemHeading: 'MASALAH',
    workHeading: 'PEKERJAAN SAYA',
    resultHeading: 'HASIL & PERALATAN',
    items: [
      {
        id: 'ftth-maintenance',
        category: 'Infrastruktur FTTH',
        title: 'Maintenance & Instalasi FTTH',
        shortDescription:
          'Penanganan gangguan putus kabel fiber optik serta instalasi jalur pelanggan baru dari ODP ke rumah.',
        problem:
          'Gangguan putus kabel distribusi fiber optik serta kebutuhan instalasi jalur pelanggan baru dari ODP ke rumah.',
        workSteps: [
          {
            label: 'Deteksi Jalur',
            detail: 'Memeriksa redaman dan titik putus kabel.',
          },
          {
            label: 'Penarikan Kabel',
            detail: 'Menarik jalur dropcore dari ODP ke pelanggan.',
          },
          {
            label: 'Penyambungan Inti',
            detail: 'Penyambungan dan perapian jalur kabel fiber optik.',
          },
        ],
        resultAndTools:
          'Koneksi pelanggan normal kembali pada jalur kabel fiber optik menggunakan Fusion Splicer, Cleaver, OPM, dan OTDR.',
        image: '/user/p1.jpeg',
        imageCaption:
          'Dokumentasi penyambungan kabel fiber optik dan pengukuran redaman jalur FTTH.',
      },
      {
        id: 'mikrotik-hotspot',
        category: 'Network Engineering',
        title: 'Konfigurasi Hotspot MikroTik',
        shortDescription:
          'Pembagian akses internet nirkabel yang terkontrol dengan autentikasi pengguna pada jaringan lokal.',
        problem:
          'Kebutuhan pembagian akses internet nirkabel yang terkontrol dengan autentikasi pengguna pada jaringan lokal.',
        workSteps: [
          {
            label: 'Konfigurasi Dasar',
            detail: 'Mengatur IP address, gateway, dan DNS router.',
          },
          {
            label: 'Setup Hotspot',
            detail: 'Mengaktifkan server hotspot dan halaman login klien.',
          },
          {
            label: 'Manajemen User',
            detail: 'Membuat akun akses dan pengujian koneksi perangkat.',
          },
        ],
        resultAndTools:
          'Layanan hotspot aktif dan klien berhasil login menggunakan Router MikroTik, Winbox, dan kabel UTP RJ45.',
        image: '/user/p2.jpg',
        imageCaption:
          'Perangkat RouterBoard MikroTik dan topologi kabel UTP untuk layanan hotspot lokal.',
      },
      {
        id: 'iot-esp8266',
        category: 'IoT & Elektronika',
        title: 'Otomasi Lampu IoT Berbasis ESP8266',
        shortDescription:
          'Pengendalian sakelar lampu ruangan jarak jauh berbasis jaringan Wi-Fi menggunakan mikrokontroler ESP8266.',
        problem:
          'Pengendalian sakelar lampu ruangan secara manual kurang efisien untuk pemantauan jarak jauh berbasis jaringan Wi-Fi.',
        workSteps: [
          {
            label: 'Perakitan Rangkaian',
            detail: 'Menghubungkan ESP8266 dengan modul 1-channel relay.',
          },
          {
            label: 'Pemrograman C++',
            detail: 'Menulis logika kontrol pin relay pada Arduino IDE.',
          },
          {
            label: 'Integrasi Aplikasi',
            detail: 'Menghubungkan mikrokontroler ke antarmuka Blynk.',
          },
        ],
        resultAndTools:
          'Jalur lampu dapat dikendalikan otomatis dan real-time via Wi-Fi menggunakan ESP8266, Relay, Arduino IDE, dan Blynk.',
        image: '/user/p3.jpeg',
        imageCaption:
          'Rangkaian mikrokontroler ESP8266 dan modul relay untuk kontrol otomatis saluran lampu.',
      },
    ],
  },
  en: {
    title: 'Featured Projects',
    viewDetailsLabel: 'View Details',
    closeLabel: 'Close',
    problemHeading: 'PROBLEM',
    workHeading: 'MY WORK',
    resultHeading: 'RESULT & TOOLS',
    items: [
      {
        id: 'ftth-maintenance',
        category: 'FTTH Infrastructure',
        title: 'FTTH Maintenance & Installation',
        shortDescription:
          'Resolved fiber optic distribution cable breaks and installed new subscriber lines from ODP to customer homes.',
        problem:
          'Fiber optic distribution cable breaks and the need for new subscriber dropcore installations from ODP to customer premises.',
        workSteps: [
          {
            label: 'Line Detection',
            detail: 'Checked optical attenuation and located cable break points.',
          },
          {
            label: 'Cable Routing',
            detail: 'Pulled dropcore lines from the ODP to customer premises.',
          },
          {
            label: 'Core Splicing',
            detail: 'Spliced and organized fiber optic cable lines.',
          },
        ],
        resultAndTools:
          'Subscriber connectivity restored on the fiber optic cable line using Fusion Splicer, Cleaver, OPM, and OTDR.',
        image: '/user/p1.jpeg',
        imageCaption:
          'Documentation of fiber optic cable splicing and optical attenuation testing on FTTH lines.',
      },
      {
        id: 'mikrotik-hotspot',
        category: 'Network Engineering',
        title: 'MikroTik Hotspot Configuration',
        shortDescription:
          'Controlled wireless internet access distribution with user authentication on a local area network.',
        problem:
          'Need for controlled wireless internet access distribution with user authentication across a local network.',
        workSteps: [
          {
            label: 'Basic Setup',
            detail: 'Configured IP addresses, gateway, and router DNS.',
          },
          {
            label: 'Hotspot Setup',
            detail: 'Enabled the hotspot server and client login portal.',
          },
          {
            label: 'User Management',
            detail: 'Created user access accounts and verified client connectivity.',
          },
        ],
        resultAndTools:
          'Hotspot service active with successful client logins using MikroTik Router, Winbox, and RJ45 UTP cabling.',
        image: '/user/p2.jpg',
        imageCaption:
          'MikroTik RouterBoard hardware and UTP cabling topology for local hotspot service.',
      },
      {
        id: 'iot-esp8266',
        category: 'IoT & Electronics',
        title: 'ESP8266-Based IoT Lamp Automation',
        shortDescription:
          'Remote Wi-Fi room lighting switch control built on an ESP8266 microcontroller and relay module.',
        problem:
          'Manual room light switches were inefficient for remote monitoring and control over a Wi-Fi network.',
        workSteps: [
          {
            label: 'Circuit Assembly',
            detail: 'Wired the ESP8266 microcontroller with a relay module.',
          },
          {
            label: 'C++ Programming',
            detail: 'Wrote relay pin control logic in Arduino IDE.',
          },
          {
            label: 'App Integration',
            detail: 'Connected the microcontroller to the Blynk interface.',
          },
        ],
        resultAndTools:
          'Lighting circuits controlled automatically in real time via Wi-Fi using ESP8266, Relay, Arduino IDE, and Blynk.',
        image: '/user/p3.jpeg',
        imageCaption:
          'ESP8266 microcontroller and relay module circuit for automated lighting control.',
      },
    ],
  },
};