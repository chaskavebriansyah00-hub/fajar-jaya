
import { motion } from 'framer-motion';
import { businessConfig } from '@/config/business';
import { fadeUp, staggerContainer } from '@/utils/animations';

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-[#E8F4FF] py-16 md:py-24"
    >
      <div className="container-editorial mx-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* FOTO DI ATAS PADA HP, DI KIRI PADA DESKTOP */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-1 flex w-full min-w-0 items-center justify-center"
        >
          <img
            src="/tentang-teknisi.png"
            alt="Teknisi PERATAMA JAYA TEKNIK sedang menangani service AC"
            className="block h-auto w-full max-w-full rounded-none border-0 object-contain shadow-none"
            loading="lazy"
          />
        </motion.div>

        {/* TENTANG KAMI DI BAWAH FOTO PADA HP, DI KANAN PADA DESKTOP */}
        <motion.div
          variants={staggerContainer(0.12, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="order-2 min-w-0"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-12 bg-[#173D70]" />
            <p className="text-xs font-bold tracking-[0.22em] text-[#527894] md:text-sm">
              TENTANG PERATAMA JAYA TEKNIK
            </p>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="heading-display text-3xl font-extrabold uppercase leading-tight text-[#173653] md:text-4xl lg:text-5xl"
          >
            SOLUSI SERVICE AC PROFESIONAL DAN TERPERCAYA
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 text-[15px] leading-[1.9] text-[#60778D] md:text-base"
          >
            {businessConfig.name} merupakan penyedia jasa service AC
            panggilan untuk rumah, apartemen, perkantoran, dan tempat usaha.
            Kami melayani pemeriksaan, perawatan, serta perbaikan AC dengan
            mengutamakan kualitas pekerjaan.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-[15px] leading-[1.9] text-[#60778D] md:text-base"
          >
            Dengan teknisi berpengalaman dan pelayanan profesional,
            kami berkomitmen memberikan solusi yang tepat untuk berbagai
            masalah AC. Kepuasan dan kenyamanan pelanggan menjadi prioritas
            dalam setiap pekerjaan kami.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <div className="border border-[#173D70]/15 bg-white/70 p-4">
              <h3 className="font-bold text-[#173D70]">Profesional</h3>
              <p className="mt-1 text-sm text-[#60778D]">
                Pelayanan teknisi berpengalaman
              </p>
            </div>

            <div className="border border-[#173D70]/15 bg-white/70 p-4">
              <h3 className="font-bold text-[#173D70]">Terpercaya</h3>
              <p className="mt-1 text-sm text-[#60778D]">
                Mengutamakan kepuasan pelanggan
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
