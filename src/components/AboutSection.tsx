
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import {
  CalendarCheck,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { fadeUp, staggerContainer } from '@/utils/animations';

function CountUp({
  end,
  suffix = '',
}: {
  end: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (reduceMotion) {
      setCount(end);
      return;
    }

    let frame = 0;
    const duration = 1800;
    let startTime: number | null = null;

    const animate = (time: number) => {
      if (startTime === null) startTime = time;

      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(eased * end));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [isInView, end, reduceMotion]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const advantages = [
  {
    title: 'Tahun Pengalaman',
    value: 10,
    suffix: '+',
    Icon: CalendarCheck,
  },
  {
    title: 'Pengerjaan Bergaransi',
    value: null,
    suffix: '',
    Icon: ShieldCheck,
  },
  {
    title: 'Harga Transparan',
    value: null,
    suffix: '',
    Icon: Wallet,
  },
];

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-[#E8F4FF] py-16 md:py-24"
    >
      <div className="container-editorial mx-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

        {/* FOTO */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-1 flex w-full min-w-0 items-center justify-center"
        >
          <img
            src="/tentang-teknisi.png"
            alt="Teknisi FAJAR JAYA SERVICE sedang menangani service AC"
            className="block h-auto w-full max-w-full rounded-none border-0 object-contain shadow-none"
            loading="lazy"
          />
        </motion.div>

        {/* TENTANG KAMI */}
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
              FAJAR JAYA SERVICE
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

          {/* 3 LINGKARAN KEUNGGULAN */}
          <motion.div
            variants={fadeUp}
            className="mt-8 grid grid-cols-3 gap-3"
          >
            {advantages.map((item, index) => {
              const Icon = item.Icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.75 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                    ease: 'easeOut',
                  }}
                  className="flex aspect-square flex-col items-center justify-center rounded-full border-[3px] border-[#8EC5F5] bg-[#173D70] p-2 text-center shadow-lg shadow-[#173D70]/15"
                >
                  <Icon
                    size={25}
                    strokeWidth={2.2}
                    className="mb-2 text-white"
                  />

                  {item.value !== null ? (
                    <span className="text-xl font-extrabold text-white md:text-2xl">
                      <CountUp
                        end={item.value}
                        suffix={item.suffix}
                      />
                    </span>
                  ) : (
                    <span className="text-[11px] font-extrabold leading-tight text-white md:text-sm">
                      {item.title === 'Pengerjaan Bergaransi'
                        ? 'GARANSI'
                        : 'TRANSPARAN'}
                    </span>
                  )}

                  <span className="mt-1 text-[9px] font-semibold leading-tight text-white/90 md:text-xs">
                    {item.value !== null
                      ? item.title
                      : item.title}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
