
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
    title: 'Jasa Bongkar Pasang AC',
    image: '/bongkar-pasang-ac.png',
    description:
      'Apakah Anda membutuhkan pemasangan atau pembongkaran AC yang profesional dan terpercaya? Kami siap membantu dengan presisi dan kehati-hatian, memastikan unit AC dapat dipasang, dibongkar, atau dipindahkan dengan aman sesuai kebutuhan Anda.',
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
            kebutuhan Anda, termasuk cuci AC, service AC, dan
            bongkar pasang AC. Dengan pengalaman dan teknisi
            terlatih, kami berkomitmen memberikan pelayanan
            profesional, teliti, dan mudah dimengerti. Percayakan
            kebutuhan AC Anda kepada FAJAR JAYA SERVICE untuk
            mendapatkan hasil pengerjaan yang optimal. Hubungi
            kami sekarang dan rasakan kenyamanan pelayanan kami.
          </motion.p>
        </motion.div>

        {/* KARTU LAYANAN */}
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-12 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className={`mx-auto w-full max-w-[430px] ${
                index === 2 ? 'md:col-span-2' : ''
              }`}
            >
              {/* FOTO */}
              <div className="relative z-0 w-full overflow-hidden bg-white">
                <img
                  src={service.image}
                  alt={service.title}
                  className="block h-auto w-full object-contain"
                  loading="lazy"
                />
              </div>

              {/* KOTAK DESKRIPSI ORANGE */}
              <div className="relative z-10 mx-5 -mt-8 bg-[#FF9800] px-5 pb-6 pt-5 shadow-[0_8px_24px_rgba(20,48,75,0.10)] md:mx-5 md:px-6 md:pb-7">
                <h3 className="text-center text-[17px] font-bold text-black">
                  {service.title}
                </h3>

                <p className="mt-5 text-[13px] leading-[1.75] text-black md:text-sm">
                  {service.description}
                </p>

                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppConversion()}
                  className="mt-5 inline-block text-[11px] font-bold text-black transition-colors hover:text-white"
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
