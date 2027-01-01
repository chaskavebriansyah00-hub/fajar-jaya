
import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '@/utils/animations';
import { trackWhatsAppConversion } from '@/utils/whatsapp';

const services = [
  { name: 'Cuci AC 0,5–1 PK', price: 'Rp 100.000' },
  { name: 'Cuci AC 1,5–2 PK', price: 'Rp 150.000' },
  { name: 'Cuci AC Inverter 0,5–2 PK', price: 'Rp 200.000' },
  { name: 'Cuci AC Standing 0,5–2 PK', price: 'Rp 200.000' },
  { name: 'Cuci AC Cassette 0,5–2 PK', price: 'Rp 250.000' },
  { name: 'Cuci AC Central 0,5–2 PK', price: 'Rp 275.000' },
  { name: 'Cuci Besar AC Split (Overhaul) 0,5–2 PK', price: 'Rp 500.000' },
  { name: 'Jasa Pasang AC 0,5–1 PK', price: 'Rp 450.000' },
  { name: 'Jasa Pasang AC 1,5–2 PK', price: 'Rp 550.000' },
  { name: 'Bongkar Pasang AC 0,5–1 PK', price: 'Rp 750.000' },
  { name: 'Bongkar Pasang AC 1,5–2 PK', price: 'Rp 850.000' },
  { name: 'Bongkar AC 0,5–2 PK', price: 'Rp 400.000' },
  { name: 'Penambahan Freon 0,5–1 PK', price: 'Rp 400.000' },
  { name: 'Penambahan Freon 1,5–2 PK', price: 'Rp 500.000' },
  { name: 'Pengisian Freon 0,5–1 PK', price: 'Rp 550.000' },
  { name: 'Pengisian Freon 1,5–2 PK', price: 'Rp 650.000' },
  { name: 'Cairan R11 0,5–2 PK', price: 'Rp 350.000' },
  { name: 'Cairan Metil 0,5–2 PK', price: 'Rp 350.000' },
  { name: 'Vacuum 0,5–2 PK', price: 'Rp 400.000' },
  { name: 'Flushing Evaporator 0,5–2 PK', price: 'Rp 300.000' },
  { name: 'Vacuum & Flushing 0,5–2 PK', price: 'Rp 650.000' },
  { name: 'Pengecekan AC Split 0,5–2 PK', price: 'Rp 200.000' },
  { name: 'Pengecekan AC Cassette / Standing / Central', price: 'Rp 350.000' },
  { name: 'Reset Modul Inverter 0,5–2 PK', price: 'Rp 800.000' },
  { name: 'Perbaikan Instalasi 0,5–2 PK', price: 'Rp 395.000' },
  { name: 'Perbaikan Modul PCB 0,5–2 PK', price: 'Rp 650.000' },
  { name: 'Ganti Kapasitor 0,5–1 PK', price: 'Rp 350.000' },
  { name: 'Ganti Kapasitor 1,5–2 PK', price: 'Rp 450.000' },
  { name: 'Oli Kompresor 0,5–2 PK', price: 'Rp 375.000' },
  { name: 'Jasa Teknisi Service AC Ringan 0,5–2 PK', price: 'Rp 275.000' },
  { name: 'Jasa Teknisi Service AC Berat 0,5–2 PK', price: 'Rp 475.000' },
  { name: 'Bobok Tembok - Per meter / per lubang', price: 'Rp 150.000' },
  { name: 'Jasa Transportasi', price: 'Rp 50.000' },
  { name: 'Perbaikan Kebocoran AC - Per titik', price: 'Rp 475.000' },
  { name: 'Cairan Xtrem Ultra 0,5–2 PK', price: 'Rp 650.000' },
  { name: 'Otomatis Mesin AC 0,5–2 PK', price: 'Rp 400.000' },
  { name: 'Pentil Kran Valve', price: 'Rp 250.000' },
  { name: 'Las Pipa Freon - Per titik', price: 'Rp 175.000' },
  { name: 'Ganti Motor Fan Indoor 0,5–2 PK', price: 'Rp 975.000' },
  { name: 'Ganti Motor Fan Outdoor 0,5–2 PK', price: 'Rp 975.000' },
];

export default function ServicePriceSection() {
  const whatsappNumber = '6281586191177';

  const createWhatsAppLink = (serviceName: string) => {
    const message = `Halo Admin, saya ingin bertanya tentang harga layanan ${serviceName}.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section
      id="harga-layanan"
      className="scroll-mt-20 bg-[#F1F3F5] py-16 md:py-24"
    >
      <div className="container-editorial">

        {/* JUDUL */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold leading-tight text-[#263238] md:text-3xl">
            Daftar Harga Layanan FAJAR JAYA SERVICE
          </h2>
        </motion.div>

        {/* TABEL HARGA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="w-full overflow-hidden rounded-lg border border-[#C8CDD2] bg-[#E9ECEF] shadow-sm"
        >
          <table className="w-full table-fixed border-collapse text-left">

            <colgroup>
              <col className="w-[8%]" />
              <col className="w-[43%]" />
              <col className="w-[29%]" />
              <col className="w-[20%]" />
            </colgroup>

            {/* HEADER */}
            <thead>
              <tr className="border-b border-[#C3C8CE] bg-[#DDE1E5]">
                <th className="px-1.5 py-3 text-center text-[13px] font-semibold text-[#263238] sm:px-3">
                  No
                </th>

                <th className="px-1.5 py-3 text-[13px] font-semibold text-[#263238] sm:px-3">
                  Jasa
                </th>

                <th className="px-1 py-3 text-right text-[13px] font-semibold text-[#263238] sm:px-3">
                  Harga
                </th>

                <th className="px-1 py-3 text-center text-[13px] font-semibold text-[#263238] sm:px-3">
                  Info
                </th>
              </tr>
            </thead>

            {/* ISI TABEL */}
            <tbody>
              {services.map((service, index) => (
                <tr
                  key={`${service.name}-${index}`}
                  className="border-b border-[#D2D6DA] bg-[#ECEFF1] transition-colors duration-200 hover:bg-[#DDE1E5]"
                >
                  <td className="px-1.5 py-3 text-center text-[13px] text-[#45545F] sm:px-3">
                    {index + 1}
                  </td>

                  <td className="break-words px-1.5 py-3 text-[13px] font-medium leading-snug text-[#263238] sm:px-3">
                    {service.name}
                  </td>

                  <td className="whitespace-nowrap px-1 py-3 text-right text-[13px] font-medium text-[#263238] sm:px-3">
                    {service.price}
                  </td>

                  <td className="px-1 py-3 text-center sm:px-3">
                    <a
                      href={createWhatsAppLink(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppConversion()}
                      className="inline-flex items-center justify-center rounded bg-[#1685DF] px-2 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#086FC2] sm:px-3 sm:text-[13px]"
                    >
                      INFO
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </motion.div>

        {/* CATATAN */}
        <p className="mt-5 text-xs leading-6 text-[#526273]">
          * Harga dapat dikonfirmasi kembali kepada teknisi sesuai kondisi
          unit dan kebutuhan pengerjaan. Hubungi kami untuk informasi lebih lanjut.
        </p>

      </div>
    </section>
  );
}
