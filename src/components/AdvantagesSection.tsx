
import { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, animate } from 'framer-motion';
import { Users, UserRoundCog, Check } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/utils/animations';

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, value, {
      duration: 2,
      ease: 'easeOut',
    });

    return () => controls.stop();
  }, [isInView, count, value]);

  useEffect(() => {
    const unsubscribe = count.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.round(latest).toLocaleString('id-ID');
      }
    });

    return unsubscribe;
  }, [count]);

  return <span ref={ref}>0</span>;
}

const statistics = [
  {
    value: 16,
    label: 'Teknisi',
    icon: UserRoundCog,
  },
  {
    value: 9500,
    label: 'Pelanggan',
    icon: Users,
  },
  {
    value: 600,
    label: 'Order/Month',
    icon: Check,
  },
];

export default function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      className="scroll-mt-20 bg-[#EAF6FF] py-16 md:py-24"
    >
      <div className="container-editorial">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Bagian kiri */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#438FCB]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#438FCB]">
                Mengapa Memilih Kami
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight text-[#173653] md:text-4xl">
              Mengapa Harus Memilih PERATAMA JAYA TEKNIK?
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#438FCB]" />

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#60778D] md:text-base">
              Kami menyediakan layanan cuci, service, perawatan, serta
              bongkar pasang AC dengan penanganan profesional. Setiap
              pekerjaan disesuaikan dengan kondisi unit dan kebutuhan
              pelanggan. Kami mengutamakan komunikasi yang jelas,
              pengerjaan yang tepat, serta pelayanan yang dapat diandalkan.
            </p>

            {/* Statistik */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {statistics.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: index * 0.15 }}
                    className="flex min-h-[112px] flex-col items-center justify-center rounded-lg bg-[#F1F1F1] px-2 py-4 text-center"
                  >
                    <Icon
                      size={25}
                      strokeWidth={3}
                      className="mb-2 text-[#79B82A]"
                    />

                    <p className="text-xl font-extrabold leading-tight text-[#173653] sm:text-2xl">
                      <AnimatedNumber value={item.value} />
                    </p>

                    <p className="mt-1 text-[11px] text-[#718397] sm:text-xs">
                      {item.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Bagian kanan: foto saja */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute -right-3 -top-3 h-32 w-32 rounded-full bg-[#C9E6FA]" />

            <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-[#D5EAF8]" />

            <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl">
              <img
                src="/images/foto-keunggulan.jpg"
                alt="Layanan teknisi PERATAMA JAYA TEKNIK"
                className="h-[320px] w-full object-cover sm:h-[400px]"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
