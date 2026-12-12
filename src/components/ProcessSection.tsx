import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { processSteps } from '@/config/business';
import { openWhatsApp } from '@/utils/whatsapp';
import { staggerContainer, fadeUp, viewportOnce } from '@/utils/animations';

const consultMessage =
  'Halo PERATAMA JAYA TEKNIK, saya ingin memulai konsultasi mengenai layanan service.';

export default function ProcessSection() {
  return (
    <section className="py-24 md:py-32 bg-dark-brown text-ivory relative overflow-hidden">
      <div className="container-editorial relative">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-bronze" />
            <span className="editorial-label text-bronze">Proses Pelayanan</span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="heading-display text-balance text-[clamp(1.8rem,3.8vw,3rem)] text-ivory"
          >
            Proses Pelayanan yang Mudah dan Jelas.
          </motion.h2>
        </motion.div>

        {/* Desktop horizontal timeline */}
        <div className="mt-16 hidden lg:block">
          <div className="relative">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-7 left-0 right-0 h-px bg-bronze/40 origin-left"
            />
            <div className="grid grid-cols-5 gap-4">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: 0.2 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center bg-espresso border border-bronze/50 rounded-full font-serif text-sm text-bronze">
                    {step.number}
                  </div>
                  <h3 className="mt-5 font-serif text-base font-semibold text-ivory leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-body text-[12.5px] leading-relaxed text-ivory/60">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical timeline */}
        <div className="mt-12 lg:hidden relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-bronze/40" />
          <motion.ol
            variants={staggerContainer(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-8"
          >
            {processSteps.map((step) => (
              <motion.li key={step.number} variants={fadeUp} className="relative pl-14">
                <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center bg-espresso border border-bronze/50 rounded-full font-serif text-xs text-bronze">
                  {step.number}
                </div>
                <h3 className="font-serif text-base font-semibold text-ivory">
                  {step.title}
                </h3>
                <p className="mt-2 font-body text-[13px] leading-relaxed text-ivory/60">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14"
        >
          <button
            onClick={() => openWhatsApp(consultMessage)}
            className="group inline-flex items-center gap-2.5 bg-bronze px-7 py-4 rounded-modern font-body text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-espresso shadow-sm"
          >
            Mulai Konsultasi
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
