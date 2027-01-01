
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '@/utils/animations';
import { trackWhatsAppConversion } from '@/utils/whatsapp';

const whatsappNumber = '6281586191177';

const services = [
  {
    title: 'Jasa Cuci AC',
    image: '/service-cuci-ac.png',
    description:
      'Kami menawarkan layanan cuci AC yang efisien dan teliti untuk menjaga kualitas udara di lingkungan Anda. Tim kami akan membersihkan AC Anda dengan cermat, menghilangkan kotoran, debu, dan bakteri yang dapat mempengaruhi performa AC serta kualitas udara yang Anda hirup.',
  },
  {
    title: 'Jasa Service AC',
    image: '/service-ac.png',
    description:
      'Dengan keahlian kami dalam pemeliharaan dan perbaikan AC, kami siap membantu Anda mengatasi berbagai masalah yang mungkin terjadi. Tim teknisi berpengalaman kami akan melakukan pemeriksaan menyeluruh, perbaikan yang tepat, dan perawatan berkala agar AC Anda tetap berfungsi optimal.',
  },
  {
    title: 'Jasa Bongkar AC',
    image: '/bongkar-pasang-ac.png',
    description:
      'Kami melayani pembongkaran unit AC indoor maupun outdoor dengan tenaga teknisi berpengalaman. Proses dilakukan secara hati-hati dan profesional untuk menjaga kondisi unit, sambungan, serta komponen AC agar aman saat dilepas dan siap dipindahkan atau dipasang kembali.',
  },
  {
    title: 'Jasa Pasang AC',
    image: '/bongkar-pasang-ac.png',
    description:
      'Kami menyediakan layanan pemasangan AC untuk rumah, kantor, dan bangunan lainnya. Pemasangan dilakukan dengan teliti, mulai dari penempatan unit indoor dan outdoor, pemasangan pipa, hingga pemeriksaan fungsi AC agar dapat bekerja dengan baik dan optimal.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="layanan"
      className="bg-[#F4F8FC] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">

        {/* JUDUL DAN DESKRIPSI */}
        <motion.div
          variants={staggerContainer(0.12, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mb-12 max-w-5xl text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-2xl font-bold tracking-wide text-[#173653] md:text-3xl"
          >
            SERVIS KAMI
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mx-auto mt-3 h-[3px] w-16 bg-[#E8B936]"
          />

          <motion.p
            variants={fadeUp}
            className="mt-5 text-[13px] leading-[1.7] text-[#526477] md:text-sm"
          >
            Selamat! FAJAR JAYA SERVICE hadir dengan layanan
            profesional dalam bidang perawatan dan perbaikan AC.
            Kami adalah penyedia jasa terpercaya untuk berbagai
            kebutuhan Anda, termasuk cuci AC, service AC,
            bongkar AC, dan pasang AC. Dengan pengalaman dan
            teknisi terlatih, kami berkomitmen memberikan pelayanan
            profesional, teliti, dan mudah dimengerti. Percayakan
            kebutuhan AC Anda kepada FAJAR JAYA SERVICE untuk
            mendapatkan hasil pengerjaan yang optimal. Hubungi
            kami sekarang dan rasakan kenyamanan pelayanan kami.
          </motion.p>
        </motion.div>

        {/* 4 KARTU LAYANAN */}
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 md:gap-10">

          {services.map((service) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="mx-auto flex h-full w-full max-w-[430px] flex-col overflow-hidden rounded-sm border border-[#222222] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
            >

              {/* FOTO LAYANAN */}
              <div className="w-full overflow-hidden bg-white">
                <img
                  src={service.image}
                  alt={service.title}
                  className="block h-auto max-h-[260px] min-h-[180px] w-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              {/* DESKRIPSI ORANGE */}
              <div className="flex flex-1 flex-col bg-[#FF9800] px-5 py-6 md:px-6 md:py-7">

                <h3 className="text-center text-[17px] font-bold text-black">
                  {service.title}
                </h3>

                <p className="mt-5 flex-1 text-[13px] leading-[1.75] text-black md:text-sm">
                  {service.description}
                </p>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppConversion()}
                  className="mt-5 inline-block w-fit text-[11px] font-bold text-black transition-colors duration-200 hover:text-white"
                >
                  → WHATSAPP
                </a>

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}
