
import { motion } from 'framer-motion';
import { Settings } from 'lucide-react';
import { fadeUp } from '@/utils/animations';

type Service = {
  name: string;
  price: string;
  unit?: string;
  description: string;
  details: string[];
};

const services: Service[] = [
  {
    name: 'Cuci AC 0,5–1 PK',
    price: 'Rp 100.000',
    unit: 'Ukuran 0,5–1 PK',
    description: 'Pembersihan AC untuk membantu menjaga kebersihan unit dan sirkulasi udara agar tetap optimal.',
    details: [
      'Pembersihan filter udara',
      'Pembersihan evaporator',
      'Pembersihan blower indoor',
      'Pembersihan saluran pembuangan',
      'Pemeriksaan kondisi unit',
    ],
  },
  {
    name: 'Cuci AC 1,5–2 PK',
    price: 'Rp 150.000',
    unit: 'Ukuran 1,5–2 PK',
    description: 'Perawatan kebersihan AC berkapasitas besar untuk membantu menjaga performa pendinginan.',
    details: [
      'Pembersihan filter udara',
      'Pembersihan evaporator',
      'Pembersihan blower indoor',
      'Pembersihan saluran pembuangan',
      'Pemeriksaan kondisi unit',
    ],
  },
  {
    name: 'Cuci AC Inverter 0,5–2 PK',
    price: 'Rp 200.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pembersihan unit AC inverter dengan memperhatikan komponen dan sistem elektroniknya.',
    details: [
      'Pembersihan filter udara',
      'Pembersihan evaporator',
      'Pembersihan blower indoor',
      'Pemeriksaan saluran pembuangan',
      'Pemeriksaan kondisi unit inverter',
    ],
  },
  {
    name: 'Cuci AC Standing 0,5–2 PK',
    price: 'Rp 200.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pembersihan AC standing untuk membantu menjaga kebersihan komponen dan aliran udara.',
    details: [
      'Pembersihan filter udara',
      'Pembersihan evaporator',
      'Pembersihan blower',
      'Pemeriksaan saluran pembuangan',
      'Pemeriksaan fungsi pendinginan',
    ],
  },
  {
    name: 'Cuci AC Cassette 0,5–2 PK',
    price: 'Rp 250.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pembersihan AC cassette yang terpasang di plafon agar aliran udara tetap bersih dan lancar.',
    details: [
      'Pembersihan panel dan filter',
      'Pembersihan evaporator',
      'Pembersihan blower',
      'Pemeriksaan saluran pembuangan',
      'Pemeriksaan fungsi unit',
    ],
  },
  {
    name: 'Cuci AC Central 0,5–2 PK',
    price: 'Rp 275.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pembersihan unit AC central sesuai kondisi dan akses komponen pada lokasi pengerjaan.',
    details: [
      'Pemeriksaan kondisi unit',
      'Pembersihan bagian filter',
      'Pembersihan komponen evaporator',
      'Pemeriksaan aliran udara',
      'Pemeriksaan fungsi pendinginan',
    ],
  },
  {
    name: 'Cuci Besar AC Split (Overhaul)',
    price: 'Rp 500.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pembersihan menyeluruh pada bagian AC split untuk menangani kotoran yang menumpuk.',
    details: [
      'Pemeriksaan kondisi AC',
      'Pembongkaran bagian sesuai kebutuhan',
      'Pembersihan evaporator dan blower',
      'Pembersihan komponen unit',
      'Pemasangan kembali dan pengecekan',
    ],
  },
  {
    name: 'Jasa Pasang AC 0,5–1 PK',
    price: 'Rp 450.000',
    unit: 'Ukuran 0,5–1 PK',
    description: 'Jasa pemasangan AC baru dengan memperhatikan posisi unit indoor dan outdoor.',
    details: [
      'Pemasangan unit indoor',
      'Pemasangan unit outdoor',
      'Penyambungan instalasi pipa',
      'Pemeriksaan sambungan',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Jasa Pasang AC 1,5–2 PK',
    price: 'Rp 550.000',
    unit: 'Ukuran 1,5–2 PK',
    description: 'Pemasangan AC kapasitas besar dengan penyesuaian posisi dan instalasi unit.',
    details: [
      'Pemasangan unit indoor',
      'Pemasangan unit outdoor',
      'Penyambungan instalasi pipa',
      'Pemeriksaan sambungan',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Bongkar Pasang AC 0,5–1 PK',
    price: 'Rp 750.000',
    unit: 'Ukuran 0,5–1 PK',
    description: 'Layanan pembongkaran dan pemasangan kembali AC untuk kebutuhan pindah lokasi.',
    details: [
      'Pemeriksaan kondisi unit',
      'Pembongkaran indoor dan outdoor',
      'Pemindahan dan pemasangan kembali',
      'Penyambungan instalasi',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Bongkar Pasang AC 1,5–2 PK',
    price: 'Rp 850.000',
    unit: 'Ukuran 1,5–2 PK',
    description: 'Pembongkaran dan pemasangan kembali AC berkapasitas besar sesuai kebutuhan lokasi.',
    details: [
      'Pemeriksaan kondisi unit',
      'Pembongkaran indoor dan outdoor',
      'Pemindahan dan pemasangan kembali',
      'Penyambungan instalasi',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Bongkar AC',
    price: 'Rp 400.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Jasa pembongkaran unit AC indoor dan outdoor secara terencana.',
    details: [
      'Pemeriksaan kondisi unit',
      'Pembongkaran unit indoor',
      'Pembongkaran unit outdoor',
      'Pelepasan sambungan instalasi',
      'Pemeriksaan hasil pembongkaran',
    ],
  },
  {
    name: 'Penambahan Freon 0,5–1 PK',
    price: 'Rp 400.000',
    unit: 'Ukuran 0,5–1 PK',
    description: 'Penambahan refrigerant sesuai kebutuhan setelah pemeriksaan kondisi sistem AC.',
    details: [
      'Pemeriksaan tekanan refrigerant',
      'Pemeriksaan kondisi instalasi',
      'Penambahan refrigerant',
      'Pemeriksaan tekanan kembali',
      'Pengecekan pendinginan',
    ],
  },
  {
    name: 'Penambahan Freon 1,5–2 PK',
    price: 'Rp 500.000',
    unit: 'Ukuran 1,5–2 PK',
    description: 'Penambahan refrigerant untuk AC kapasitas besar sesuai hasil pemeriksaan teknisi.',
    details: [
      'Pemeriksaan tekanan refrigerant',
      'Pemeriksaan kondisi instalasi',
      'Penambahan refrigerant',
      'Pemeriksaan tekanan kembali',
      'Pengecekan pendinginan',
    ],
  },
  {
    name: 'Pengisian Freon 0,5–1 PK',
    price: 'Rp 550.000',
    unit: 'Ukuran 0,5–1 PK',
    description: 'Pengisian refrigerant sesuai spesifikasi unit setelah pemeriksaan sistem pendingin.',
    details: [
      'Pemeriksaan sistem AC',
      'Pemeriksaan kebocoran',
      'Persiapan pengisian refrigerant',
      'Pengisian sesuai kebutuhan unit',
      'Pengecekan tekanan dan pendinginan',
    ],
  },
  {
    name: 'Pengisian Freon 1,5–2 PK',
    price: 'Rp 650.000',
    unit: 'Ukuran 1,5–2 PK',
    description: 'Pengisian refrigerant untuk AC kapasitas besar berdasarkan spesifikasi dan kondisi unit.',
    details: [
      'Pemeriksaan sistem AC',
      'Pemeriksaan kebocoran',
      'Persiapan pengisian refrigerant',
      'Pengisian sesuai kebutuhan unit',
      'Pengecekan tekanan dan pendinginan',
    ],
  },
  {
    name: 'Cairan R11',
    price: 'Rp 350.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penggunaan cairan R11 untuk kebutuhan pembersihan sistem sesuai kondisi pengerjaan.',
    details: [
      'Pemeriksaan kondisi sistem',
      'Persiapan proses pembersihan',
      'Penggunaan cairan R11',
      'Pemeriksaan hasil pengerjaan',
      'Pengecekan sistem kembali',
    ],
  },
  {
    name: 'Cairan Metil',
    price: 'Rp 350.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penggunaan cairan metil untuk kebutuhan pengerjaan dan pembersihan sesuai kondisi unit.',
    details: [
      'Pemeriksaan kondisi unit',
      'Persiapan area pengerjaan',
      'Penggunaan cairan sesuai kebutuhan',
      'Pemeriksaan hasil pengerjaan',
      'Pengecekan kembali',
    ],
  },
  {
    name: 'Vacuum AC',
    price: 'Rp 400.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Proses vacuum untuk membantu mengeluarkan udara dan kelembapan dari jalur instalasi AC.',
    details: [
      'Pemeriksaan sambungan pipa',
      'Persiapan alat vacuum',
      'Proses vacuum instalasi',
      'Pemeriksaan hasil vacuum',
      'Persiapan sistem untuk pengisian',
    ],
  },
  {
    name: 'Flushing Evaporator',
    price: 'Rp 300.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pembersihan jalur evaporator untuk membantu mengatasi kotoran pada bagian sistem.',
    details: [
      'Pemeriksaan kondisi evaporator',
      'Persiapan proses flushing',
      'Pembersihan jalur evaporator',
      'Pemeriksaan hasil flushing',
      'Pengecekan kondisi sistem',
    ],
  },
  {
    name: 'Vacuum & Flushing',
    price: 'Rp 650.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Kombinasi proses flushing dan vacuum untuk kebutuhan pembersihan jalur sistem AC.',
    details: [
      'Pemeriksaan instalasi AC',
      'Proses flushing sesuai kebutuhan',
      'Pembersihan jalur sistem',
      'Proses vacuum instalasi',
      'Pemeriksaan hasil pengerjaan',
    ],
  },
  {
    name: 'Pengecekan AC Split',
    price: 'Rp 200.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pemeriksaan kondisi AC split untuk membantu mengetahui penyebab gangguan pada unit.',
    details: [
      'Pemeriksaan tekanan refrigerant',
      'Pemeriksaan kebocoran',
      'Pemeriksaan kompresor dan ampere',
      'Pemeriksaan aliran udara',
      'Informasi hasil pemeriksaan',
    ],
  },
  {
    name: 'Pengecekan AC Cassette / Standing / Central',
    price: 'Rp 350.000',
    unit: 'Sesuai jenis unit',
    description: 'Pemeriksaan AC cassette, standing, atau central untuk mengetahui kondisi dan kendala unit.',
    details: [
      'Pemeriksaan kondisi unit',
      'Pemeriksaan sistem pendingin',
      'Pemeriksaan komponen utama',
      'Pemeriksaan aliran udara',
      'Informasi hasil pemeriksaan',
    ],
  },
  {
    name: 'Reset Modul Inverter',
    price: 'Rp 800.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pemeriksaan dan penanganan modul inverter sesuai kondisi gangguan pada unit AC.',
    details: [
      'Pemeriksaan modul inverter',
      'Pemeriksaan kode error',
      'Pemeriksaan koneksi kelistrikan',
      'Proses reset sesuai kondisi',
      'Pengecekan fungsi unit',
    ],
  },
  {
    name: 'Perbaikan Instalasi',
    price: 'Rp 395.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penanganan masalah pada instalasi AC agar sambungan dan jalur sistem dapat berfungsi dengan baik.',
    details: [
      'Pemeriksaan jalur instalasi',
      'Pemeriksaan sambungan pipa',
      'Identifikasi kerusakan',
      'Perbaikan bagian bermasalah',
      'Pengecekan hasil perbaikan',
    ],
  },
  {
    name: 'Perbaikan Modul PCB',
    price: 'Rp 650.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pemeriksaan dan perbaikan modul PCB AC sesuai jenis kerusakan yang ditemukan.',
    details: [
      'Pemeriksaan modul PCB',
      'Pemeriksaan komponen elektronik',
      'Identifikasi kerusakan',
      'Penanganan sesuai kondisi',
      'Pengecekan fungsi unit',
    ],
  },
  {
    name: 'Ganti Kapasitor 0,5–1 PK',
    price: 'Rp 350.000',
    unit: 'Ukuran 0,5–1 PK',
    description: 'Penggantian kapasitor AC apabila komponen mengalami kerusakan atau penurunan fungsi.',
    details: [
      'Pemeriksaan kapasitor',
      'Pemeriksaan kelistrikan',
      'Penggantian kapasitor',
      'Pemeriksaan sambungan',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Ganti Kapasitor 1,5–2 PK',
    price: 'Rp 450.000',
    unit: 'Ukuran 1,5–2 PK',
    description: 'Penggantian kapasitor untuk AC berkapasitas besar sesuai spesifikasi unit.',
    details: [
      'Pemeriksaan kapasitor',
      'Pemeriksaan kelistrikan',
      'Penggantian kapasitor',
      'Pemeriksaan sambungan',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Oli Kompresor',
    price: 'Rp 375.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pengerjaan terkait oli kompresor sesuai kebutuhan dan kondisi sistem pendingin.',
    details: [
      'Pemeriksaan kondisi kompresor',
      'Pemeriksaan kebutuhan oli',
      'Persiapan pengerjaan',
      'Penanganan oli kompresor',
      'Pemeriksaan kondisi sistem',
    ],
  },
  {
    name: 'Jasa Teknisi Service AC Ringan',
    price: 'Rp 275.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penanganan gangguan ringan pada AC berdasarkan hasil pemeriksaan teknisi.',
    details: [
      'Pemeriksaan kondisi unit',
      'Identifikasi gangguan ringan',
      'Pemeriksaan komponen terkait',
      'Penanganan sesuai kebutuhan',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Jasa Teknisi Service AC Berat',
    price: 'Rp 475.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penanganan gangguan AC yang membutuhkan pemeriksaan dan pengerjaan lebih lanjut.',
    details: [
      'Pemeriksaan menyeluruh',
      'Identifikasi sumber kerusakan',
      'Pemeriksaan komponen utama',
      'Penanganan sesuai kondisi',
      'Pengecekan hasil pengerjaan',
    ],
  },
  {
    name: 'Bobok Tembok',
    price: 'Rp 150.000',
    unit: 'Per meter / per lubang',
    description: 'Pembuatan jalur pada tembok untuk kebutuhan instalasi pipa dan saluran AC.',
    details: [
      'Pemeriksaan lokasi pengerjaan',
      'Penentuan jalur instalasi',
      'Pengerjaan bobok tembok',
      'Penyesuaian jalur pipa',
      'Pembersihan area kerja',
    ],
  },
  {
    name: 'Jasa Transportasi',
    price: 'Rp 50.000',
    description: 'Biaya transportasi teknisi untuk mendukung kunjungan dan pengerjaan layanan.',
    details: [
      'Pengaturan kunjungan teknisi',
      'Perjalanan menuju lokasi',
      'Koordinasi jadwal pengerjaan',
      'Kunjungan sesuai kesepakatan',
    ],
  },
  {
    name: 'Perbaikan Kebocoran AC',
    price: 'Rp 475.000',
    unit: 'Per titik',
    description: 'Pemeriksaan dan penanganan kebocoran pada bagian sistem AC sesuai lokasi masalah.',
    details: [
      'Pemeriksaan jalur refrigerant',
      'Pencarian titik kebocoran',
      'Penanganan titik bermasalah',
      'Pemeriksaan sambungan',
      'Pengecekan ulang sistem',
    ],
  },
  {
    name: 'Cairan Xtrem Ultra',
    price: 'Rp 650.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penggunaan cairan Xtrem Ultra untuk kebutuhan pengerjaan sesuai kondisi sistem AC.',
    details: [
      'Pemeriksaan kondisi unit',
      'Persiapan proses pengerjaan',
      'Penggunaan cairan sesuai kebutuhan',
      'Pemeriksaan hasil pengerjaan',
      'Pengecekan kondisi sistem',
    ],
  },
  {
    name: 'Otomatis Mesin AC',
    price: 'Rp 400.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Pemeriksaan dan penanganan komponen otomatis mesin AC sesuai kondisi kerusakan.',
    details: [
      'Pemeriksaan komponen otomatis',
      'Pemeriksaan koneksi kelistrikan',
      'Identifikasi gangguan',
      'Penanganan sesuai kebutuhan',
      'Pengecekan fungsi AC',
    ],
  },
  {
    name: 'Pentil Kran Valve',
    price: 'Rp 250.000',
    description: 'Pemeriksaan dan penanganan pentil atau kran valve pada jalur refrigerant AC.',
    details: [
      'Pemeriksaan kondisi valve',
      'Pemeriksaan kemungkinan kebocoran',
      'Penanganan bagian bermasalah',
      'Pemeriksaan sambungan',
      'Pengecekan kembali',
    ],
  },
  {
    name: 'Las Pipa Freon',
    price: 'Rp 175.000',
    unit: 'Per titik',
    description: 'Pengerjaan pengelasan pada titik pipa refrigerant yang memerlukan perbaikan.',
    details: [
      'Pemeriksaan titik pipa',
      'Persiapan area pengerjaan',
      'Pengelasan bagian bermasalah',
      'Pemeriksaan hasil sambungan',
      'Pengecekan kebocoran',
    ],
  },
  {
    name: 'Ganti Motor Fan Indoor',
    price: 'Rp 975.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penggantian motor fan indoor apabila mengalami kerusakan atau tidak bekerja normal.',
    details: [
      'Pemeriksaan motor fan indoor',
      'Pemeriksaan koneksi kelistrikan',
      'Pelepasan motor fan lama',
      'Pemasangan motor fan pengganti',
      'Pengecekan putaran blower',
    ],
  },
  {
    name: 'Ganti Motor Fan Outdoor',
    price: 'Rp 975.000',
    unit: 'Ukuran 0,5–2 PK',
    description: 'Penggantian motor fan outdoor untuk membantu mengembalikan fungsi kipas unit luar.',
    details: [
      'Pemeriksaan motor fan outdoor',
      'Pemeriksaan koneksi kelistrikan',
      'Pelepasan motor fan lama',
      'Pemasangan motor fan pengganti',
      'Pengecekan fungsi kipas',
    ],
  },
];

export default function ServiceCardsSection() {
  const whatsappNumber = '6282315881083';

  const createWhatsAppLink = (serviceName: string) => {
    const message = `Halo FAJAR JAYA SERVICE, saya ingin memesan layanan ${serviceName}. Mohon informasi lebih lanjut.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="deskripsi-layanan"
      className="scroll-mt-20 bg-[#F4F9FF] py-16 md:py-24"
    >
      <div className="container-editorial">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#315B8E] sm:text-sm">
            DETAIL LAYANAN
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#173653] md:text-4xl">
            DAFTAR HARGA LAYANAN AC
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#60778D] sm:text-base">
            Pilih layanan yang Anda butuhkan untuk melihat rincian
            pengerjaan dan informasi harganya.
          </p>
        </motion.div>

        {/* KARTU HARGA: AKSEN BIRU, KARTU TENGAH JINGGA */}
        <div className="grid w-full grid-cols-1 items-stretch gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-6">
          {services.map((service, index) => {
            const isOrange = index % 3 === 1;
            const accent = isOrange ? '#FF6A00' : '#173D70';
            const border = isOrange
              ? 'border-[#FF6A00]'
              : 'border-[#173D70]';

            return (
              <motion.article
                key={service.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                className={`relative mt-2 flex h-full min-w-0 flex-col border-2 ${border} bg-white shadow-[0_8px_22px_rgba(23,54,83,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(23,54,83,0.14)]`}
              >
                {/* IKON DI TENGAH ATAS KARTU */}
                <div
                  className="absolute left-1/2 top-0 z-10 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[3px] border-white shadow-sm"
                  style={{ backgroundColor: accent }}
                >
                  <Settings
                    size={19}
                    strokeWidth={2.5}
                    className="text-white"
                  />
                </div>

                {/* JUDUL DAN DESKRIPSI */}
                <div className="px-5 pb-4 pt-7 text-center sm:px-6">
                  <h3 className="min-h-[30px] text-base font-bold leading-snug text-[#172B40]">
                    {service.name}
                  </h3>

                  <p className="mt-2 min-h-[54px] text-xs leading-[1.65] text-[#697786]">
                    {service.description}
                  </p>
                </div>

                <div className="h-px bg-[#E5EAF0]" />

                {/* HARGA DAN TOMBOL PESAN */}
                <div className="px-4 py-4 text-center">
                  {service.unit && (
                    <p className="text-[10px] font-semibold text-[#8795A3]">
                      {service.unit}
                    </p>
                  )}

                  <p
                    className="mt-1 text-2xl font-extrabold tracking-tight"
                    style={{ color: accent }}
                  >
                    {service.price}
                  </p>

                  <a
                    href={createWhatsAppLink(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-w-[145px] items-center justify-center gap-2 rounded-md px-5 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-85"
                    style={{ backgroundColor: accent }}
                  >
                    <span aria-hidden="true">◉</span>
                    Pesan Sekarang
                  </a>
                </div>

                <div className="h-px bg-[#E5EAF0]" />

                {/* RINCIAN PEKERJAAN */}
                <ul className="flex-1 space-y-0 px-4 py-2 sm:px-5">
                  {service.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2 border-b border-[#E8EDF2] py-2.5 text-xs leading-[1.5] text-[#5D6B78] last:border-b-0"
                    >
                      <span
                        className="mt-px shrink-0 font-extrabold"
                        style={{ color: accent }}
                      >
                        ✓
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
