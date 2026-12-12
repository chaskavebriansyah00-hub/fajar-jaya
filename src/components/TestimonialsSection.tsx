
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import {
  fadeUp,
  scaleFade,
  viewportOnce,
  staggerContainer,
} from '@/utils/animations';

export default function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="container-editorial max-w-3xl text-center">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="h-px w-10 bg-bronze" />
            <span className="editorial-label">
              Kepercayaan Pelanggan
            </span>
            <span className="h-px w-10 bg-bronze" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="heading-display text-balance text-[clamp(1.8rem,3.8vw,3rem)] text-espresso"
          >
            Kepercayaan Pelanggan Adalah Prioritas Kami.
          </motion.h2>

          <motion.div
            variants={scaleFade}
            className="mt-12 inline-flex h-16 w-16 items-center justify-center bg-bronze/15 text-bronze rounded-full"
          >
            <Quote
              className="h-7 w-7"
              strokeWidth={1.3}
            />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-8 font-serif text-xl md:text-2xl font-medium text-espresso/80 leading-relaxed text-balance"
          >
            Pengalaman pelanggan PERATAMA JAYA TEKNIK akan ditampilkan di bagian ini.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-5 font-body text-[13px] text-muted-brown"
          >
            Kami sedang menyiapkan ruang untuk testimoni autentik dari pelanggan kami.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
