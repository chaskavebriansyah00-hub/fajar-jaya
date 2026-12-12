
export const businessConfig = {
  name: 'PERATAMA JAYA TEKNIK',
  shortName: 'PJT',
  category: 'Home Appliance Repair and Maintenance Services',
  whatsappDisplay: '+62 823-1588-1083',
  whatsappInternational: '6282315881083',
  whatsappUrl: 'https://wa.me/6282315881083',
  phone: '+6282315881083',
  telUrl: 'tel:+6282315881083',
  whatsappLogo: '/Logo-WhatsApp.png',
  email: 'info@peratamajayateknik.co.id',
  canonicalUrl: 'https://peratamajayateknik.co.id/',
  brandTagline: 'Solusi Terpercaya untuk Perawatan dan Perbaikan Peralatan Rumah Anda.',
} as const;

export type NavItem = {
  id: string;
  label: string;
};

export const navItems: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang Kami' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'harga-layanan', label: 'Harga Layanan' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'area', label: 'Area Layanan' },
  { id: 'faq', label: 'FAQ' },
  { id: 'kontak', label: 'Kontak' },
];

export type ServiceItem = {
  number: string;
  slug: 'kulkas' | 'mesin-cuci' | 'pompa-air';
  title: string;
  shortTitle: string;
  description: string;
  problems: string[];
  image: string;
  whatsappMessage: string;
};

export const services: ServiceItem[] = [
  {
    number: '01',
    slug: 'kulkas',
    title: 'Service Kulkas',
    shortTitle: 'Kulkas',
    description:
      'Penanganan berbagai masalah kulkas agar fungsi pendinginan dapat kembali bekerja sebagaimana mestinya.',
    problems: [
      'Kulkas tidak dingin.',
      'Kulkas kurang dingin.',
      'Freezer tidak membeku.',
      'Kulkas mengalami kebocoran.',
      'Kulkas mengeluarkan suara tidak normal.',
    ],
    image: '/service-kulkas.jpg',
    whatsappMessage:
      'Halo PERATAMA JAYA TEKNIK, saya ingin berkonsultasi mengenai layanan service kulkas.',
  },
  {
    number: '02',
    slug: 'mesin-cuci',
    title: 'Service Mesin Cuci',
    shortTitle: 'Mesin Cuci',
    description:
      'Perbaikan berbagai kendala mesin cuci untuk membantu mengembalikan fungsi pencucian secara optimal.',
    problems: [
      'Mesin cuci tidak berputar.',
      'Mesin cuci tidak bisa membuang air.',
      'Mesin cuci tidak menyala.',
      'Mesin cuci mengalami kebocoran.',
      'Mesin cuci berisik.',
    ],
    image:
      'https://images.pexels.com/photos/4386143/pexels-photo-4386143.jpeg?auto=compress&cs=tinysrgb&w=900',
    whatsappMessage:
      'Halo PERATAMA JAYA TEKNIK, saya ingin berkonsultasi mengenai layanan service mesin cuci.',
  },
  {
    number: '03',
    slug: 'pompa-air',
    title: 'Service Pompa Air',
    shortTitle: 'Pompa Air',
    description:
      'Penanganan masalah pompa air untuk membantu memenuhi kebutuhan distribusi air di rumah.',
    problems: [
      'Pompa air tidak menyala.',
      'Pompa air tidak mengeluarkan air.',
      'Pompa air kehilangan tekanan.',
      'Pompa air sering hidup dan mati.',
      'Pompa air mengeluarkan suara tidak normal.',
    ],
    image: '/service-pompa.jpg',
    whatsappMessage:
      'Halo PERATAMA JAYA TEKNIK, saya ingin berkonsultasi mengenai layanan service pompa air.',
  },
];

export type Advantage = {
  number: string;
  title: string;
  description: string;
  icon: 'phone' | 'wrench' | 'messages' | 'shield';
};

export const advantages: Advantage[] = [
  {
    number: '01',
    title: 'Pelayanan Responsif',
    description:
      'Membantu pelanggan mendapatkan informasi dan konsultasi mengenai kebutuhan perbaikan.',
    icon: 'phone',
  },
  {
    number: '02',
    title: 'Penanganan Profesional',
    description:
      'Setiap permasalahan diperhatikan berdasarkan kondisi dan kebutuhan peralatan.',
    icon: 'wrench',
  },
  {
    number: '03',
    title: 'Komunikasi Transparan',
    description:
      'Informasi mengenai kondisi kerusakan dan tindakan perbaikan disampaikan dengan jelas.',
    icon: 'messages',
  },
  {
    number: '04',
    title: 'Garansi Sesuai Jenis Perbaikan',
    description:
      'Ketentuan garansi menyesuaikan jenis pekerjaan dan kesepakatan perbaikan.',
    icon: 'shield',
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Hubungi Kami',
    description: 'Pelanggan menghubungi PERATAMA JAYA TEKNIK melalui WhatsApp.',
  },
  {
    number: '02',
    title: 'Sampaikan Keluhan',
    description: 'Jelaskan jenis peralatan dan kendala yang sedang dialami.',
  },
  {
    number: '03',
    title: 'Konsultasi dan Penjadwalan',
    description: 'Diskusikan kebutuhan penanganan serta jadwal pelayanan.',
  },
  {
    number: '04',
    title: 'Pemeriksaan dan Perbaikan',
    description: 'Teknisi melakukan pemeriksaan dan tindakan perbaikan sesuai kesepakatan.',
  },
  {
    number: '05',
    title: 'Penyelesaian',
    description:
      'Pelanggan menerima informasi hasil pekerjaan dan ketentuan garansi jika berlaku.',
  },
];

export type GalleryImage = {
  id: number;
  src: string;
  alt: string;
  category: 'Kulkas' | 'Mesin Cuci' | 'Pompa Air';
};

export const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/32391499/pexels-photo-32391499/free-photo-of-repair-technicians-fixing-industrial-freezer.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Teknisi memperbaiki freezer di lokasi kerja',
    category: 'Kulkas',
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/38709544/pexels-photo-38709544/free-photo-of-technician-handling-refrigerant-in-workshop-setting.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Penanganan refrigeran pada unit kulkas',
    category: 'Kulkas',
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/4386143/pexels-photo-4386143.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Perbaikan mesin cuci oleh teknisi',
    category: 'Mesin Cuci',
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/19493018/pexels-photo-19493018.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Penanganan mesin cuci yang bermasalah',
    category: 'Mesin Cuci',
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/35290675/pexels-photo-35290675/free-photo-of-focused-technician-working-with-water-pump.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Teknisi memeriksa pompa air',
    category: 'Pompa Air',
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/33388391/pexels-photo-33388391.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Perbaikan motor pompa air di bengkel',
    category: 'Pompa Air',
  },
  {
    id: 7,
    src: 'https://images.pexels.com/photos/37492290/pexels-photo-37492290.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Teknisi memperbaiki peralatan di bengkel',
    category: 'Kulkas',
  },
  {
    id: 8,
    src: 'https://images.pexels.com/photos/35290689/pexels-photo-35290689.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Perbaikan peralatan rumah tangga di workshop',
    category: 'Mesin Cuci',
  },
  {
    id: 9,
    src: 'https://images.pexels.com/photos/32588545/pexels-photo-32588545/free-photo-of-technician-repairing-appliance-in-workshop.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Penanganan pompa air oleh teknisi',
    category: 'Pompa Air',
  },
];

export const galleryCategories = ['Semua', 'Kulkas', 'Mesin Cuci', 'Pompa Air'] as const;

export type ServiceArea = {
  region: string;
  areas: string[];
};

export const serviceAreas: ServiceArea[] = [
  {
    region: 'Tangerang',
    areas: ['Tangerang Selatan', 'Kota Tangerang', 'Kabupaten Tangerang'],
  },
  {
    region: 'Jakarta',
    areas: [
      'Jakarta Selatan',
      'Jakarta Barat',
      'Jakarta Utara',
      'Jakarta Pusat',
      'Jakarta Timur',
    ],
  },
];

export type ServicePriceCategory =
  | 'Service Kulkas'
  | 'Service Mesin Cuci'
  | 'Service Pompa Air'
  | 'Jasa Teknisi & Kunjungan';

export type ServicePrice = {
  id: number;
  category: ServicePriceCategory;
  name: string;
  price: number;
  priceLabel: string;
  priceUnit?: string;
};

export const servicePrices: ServicePrice[] = [
  { id: 1, category: 'Service Kulkas', name: 'Motor Fan', price: 500000, priceLabel: 'Rp500.000' },
  { id: 2, category: 'Service Kulkas', name: 'Defrost Heater', price: 275000, priceLabel: 'Rp275.000' },
  { id: 3, category: 'Service Kulkas', name: 'Sensor Plus / Termistor', price: 200000, priceLabel: 'Rp200.000' },
  { id: 4, category: 'Service Kulkas', name: 'Termostat', price: 300000, priceLabel: 'Rp300.000' },
  { id: 5, category: 'Service Kulkas', name: 'Timer', price: 375000, priceLabel: 'Rp375.000' },
  { id: 6, category: 'Service Kulkas', name: 'Service Modul Inverter', price: 1425000, priceLabel: 'Rp1.425.000' },
  { id: 7, category: 'Service Kulkas', name: 'Kompresor Inverter', price: 3375000, priceLabel: 'Rp3.375.000' },
  { id: 8, category: 'Service Kulkas', name: 'Kompresor Non-Inverter', price: 2750000, priceLabel: 'Rp2.750.000' },
  { id: 9, category: 'Service Kulkas', name: 'Ganti Kondensor', price: 175000, priceLabel: 'Rp175.000', priceUnit: '/ unit' },
  { id: 10, category: 'Service Kulkas', name: 'Perbaikan Kebocoran / Filter + Pentil', price: 395000, priceLabel: 'Rp395.000' },
  { id: 11, category: 'Service Kulkas', name: 'Cairan R11', price: 275000, priceLabel: 'Rp275.000' },
  { id: 12, category: 'Service Kulkas', name: 'Isi Ulang Freon', price: 400000, priceLabel: 'Rp400.000' },
  { id: 13, category: 'Service Kulkas', name: 'Las per Titik', price: 175000, priceLabel: 'Rp175.000' },
  { id: 14, category: 'Service Kulkas', name: 'Vacuum / Flushing', price: 475000, priceLabel: 'Rp475.000' },
  { id: 15, category: 'Service Mesin Cuci', name: 'Ganti Bearing + Seal', price: 375000, priceLabel: 'Rp375.000' },
  { id: 16, category: 'Service Mesin Cuci', name: 'Sensor W Inlet', price: 625000, priceLabel: 'Rp625.000' },
  { id: 17, category: 'Service Mesin Cuci', name: 'Dinamo Motor Drain', price: 755000, priceLabel: 'Rp755.000' },
  { id: 18, category: 'Service Mesin Cuci', name: 'Dinamo Mesin Cuci', price: 2425000, priceLabel: 'Rp2.425.000' },
  { id: 19, category: 'Service Mesin Cuci', name: 'Gear Box', price: 875000, priceLabel: 'Rp875.000' },
  { id: 20, category: 'Service Mesin Cuci', name: 'Ganti Segitiga', price: 1375000, priceLabel: 'Rp1.375.000' },
  { id: 21, category: 'Service Mesin Cuci', name: 'Selang Mesin Cuci Front Loading', price: 255000, priceLabel: 'Rp255.000' },
  { id: 22, category: 'Service Pompa Air', name: 'Service Dinamo', price: 1725000, priceLabel: 'Rp1.725.000' },
  { id: 23, category: 'Service Pompa Air', name: 'Ganti Otomatis Digital', price: 1375000, priceLabel: 'Rp1.375.000' },
  { id: 24, category: 'Service Pompa Air', name: 'Ganti Otomatis Toren', price: 475000, priceLabel: 'Rp475.000' },
  { id: 25, category: 'Service Pompa Air', name: 'Mata Jet', price: 550000, priceLabel: 'Rp550.000' },
  { id: 26, category: 'Service Pompa Air', name: 'Jasa Tarik Pipa / Meter', price: 175000, priceLabel: 'Rp175.000', priceUnit: '/ meter' },
  { id: 27, category: 'Service Pompa Air', name: 'Instalasi Pipa', price: 175000, priceLabel: 'Rp175.000' },
  { id: 28, category: 'Service Pompa Air', name: 'Ganti Mesin Jet Pump', price: 3750000, priceLabel: 'Rp3.750.000' },
  { id: 29, category: 'Service Pompa Air', name: 'Sensor WL', price: 475000, priceLabel: 'Rp475.000' },
  { id: 30, category: 'Jasa Teknisi & Kunjungan', name: 'Jasa Teknisi Ringan', price: 375000, priceLabel: 'Rp375.000' },
  { id: 31, category: 'Jasa Teknisi & Kunjungan', name: 'Jasa Teknisi Berat', price: 550000, priceLabel: 'Rp550.000' },
  { id: 32, category: 'Jasa Teknisi & Kunjungan', name: 'Jasa Pengecekan', price: 175000, priceLabel: 'Rp175.000' },
  { id: 33, category: 'Jasa Teknisi & Kunjungan', name: 'Jasa Kunjungan Lapangan', price: 75000, priceLabel: 'Rp75.000' },
];

export const priceCategoryOrder: ServicePriceCategory[] = [
  'Service Kulkas',
  'Service Mesin Cuci',
  'Service Pompa Air',
  'Jasa Teknisi & Kunjungan',
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: 'Apakah PERATAMA JAYA TEKNIK melayani panggilan ke rumah?',
    answer: 'Silakan hubungi kami untuk mengonfirmasi ketersediaan layanan di lokasi Anda.',
  },
  {
    question: 'Apa saja peralatan yang bisa diperbaiki?',
    answer: 'Kami melayani perbaikan kulkas, mesin cuci, dan pompa air.',
  },
  {
    question: 'Apakah bisa berkonsultasi terlebih dahulu?',
    answer:
      'Ya, Anda dapat menghubungi kami melalui WhatsApp untuk menyampaikan keluhan dan berkonsultasi.',
  },
  {
    question: 'Apakah tersedia garansi service?',
    answer:
      'Garansi diberikan sesuai jenis perbaikan dan ketentuan pekerjaan yang disepakati.',
  },
  {
    question: 'Berapa biaya service?',
    answer:
      'Biaya bergantung pada jenis kerusakan dan kebutuhan penanganan. Silakan konsultasikan terlebih dahulu.',
  },
  {
    question: 'Apakah melayani wilayah Jakarta dan Tangerang?',
    answer:
      'Ya, kami melayani wilayah Tangerang dan berbagai wilayah Jakarta sesuai ketersediaan layanan.',
  },
];
