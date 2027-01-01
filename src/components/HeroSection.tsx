
import { motion, useReducedMotion } from 'framer-motion';
import {
  staggerContainer,
  fadeUp,
  clipReveal,
} from '@/utils/animations';

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[#E8F4FF] pt-24 pb-28 md:pt-32 md:pb-36"
    >
      {/* DEKORASI HERO */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">

        {/* GELOMBANG ATAS */}
        <svg
          className="absolute left-[-12%] top-16 h-36 w-[124%] md:top-16 md:h-48"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="top-wave-yellow"
            d="M-300 0 H1740 V100
            C1500 165 1380 35 1200 95
            C1020 155 920 195 760 115
            C600 35 480 45 300 125
            C120 195 0 145 -300 100 Z"
            fill="#FFC400"
          />

          <path
            className="top-wave-orange"
            d="M-300 0 H1740 V65
            C1500 125 1380 5 1200 65
            C1020 125 920 160 760 85
            C600 5 480 15 300 90
            C120 155 0 105 -300 65 Z"
            fill="#FF6A00"
          />
        </svg>

        {/* ORNAMEN LINGKARAN */}
        <div className="hero-circle absolute right-[8%] top-[25%] h-24 w-24 md:h-36 md:w-36">
          <div className="absolute inset-0 rounded-full border-2 border-[#FF6A00]/40" />
          <div className="absolute inset-[18%] rounded-full border-2 border-[#FFC400]/60" />
          <div className="absolute left-1/2 top-0 h-full w-px bg-[#FF6A00]/40" />
          <div className="absolute left-0 top-1/2 h-px w-full bg-[#FFC400]/60" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6A00]/70" />
        </div>

        {/* ORNAMEN KOTAK */}
        <div className="hero-square absolute left-[7%] top-[48%] h-12 w-12 border-2 border-[#FFC400]/70 md:h-20 md:w-20">
          <div className="absolute inset-2 border border-[#FF6A00]/60" />
        </div>

        {/* ORNAMEN TAMBAHAN */}
        <div className="absolute right-[25%] top-[18%] h-3 w-3 rounded-full bg-[#FFC400]/80" />
        <div className="absolute left-[35%] top-[38%] h-4 w-4 rounded-full bg-[#FF6A00]/40" />
        <div className="absolute right-[15%] top-[58%] h-2 w-2 rounded-full bg-[#FFC400]/80" />

        {/* GELOMBANG BAWAH */}
        <svg
          className="absolute left-[-12%] bottom-0 h-44 w-[124%] md:h-60"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="bottom-wave-yellow"
            d="M-300 170
            C-180 95 -80 95 60 165
            C200 235 300 250 420 175
            C540 100 660 90 780 155
            C900 220 1020 230 1140 150
            C1260 70 1380 100 1740 170
            L1740 320 L-300 320 Z"
            fill="#FFC400"
          />

          <path
            className="bottom-wave-orange"
            d="M-300 125
            C-180 50 -80 50 60 120
            C200 190 300 205 420 130
            C540 55 660 45 780 110
            C900 175 1020 185 1140 105
            C1260 25 1380 55 1740 125
            L1740 195
            C1380 125 1260 95 1140 175
            C1020 255 900 245 780 180
            C660 115 540 125 420 200
            C300 275 200 260 60 190
            C-80 120 -180 120 -300 195 Z"
            fill="#FF6A00"
          />
        </svg>
      </div>

      {/* KONTEN HERO */}
      <div className="container-editorial relative z-10 grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-12">

        {/* FOTO TEKNISI */}
        <motion.div
          initial="hidden"
          animate="visible"
          className="relative order-1 flex min-w-0 justify-center lg:order-2 lg:col-span-5"
        >
          <motion.div
            variants={clipReveal}
            transition={reduceMotion ? { duration: 0.01 } : undefined}
            className="flex w-full justify-center"
          >
            <motion.img
              src="/hero-teknisi.png"
              alt="Teknisi profesional FAJAR JAYA SERVICE sedang menangani AC"
              className="block h-auto w-full max-w-[650px] object-contain"
              loading="eager"
              initial={reduceMotion ? false : { scale: 0.75, opacity: 0 }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      scale: 1,
                      opacity: 1,
                      y: [0, -12, 0],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0.01 }
                  : {
                      scale: {
                        duration: 1.1,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.8 },
                      y: {
                        duration: 4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: 1.1,
                      },
                    }
              }
            />
          </motion.div>
        </motion.div>

        {/* JUDUL DAN DESKRIPSI */}
        <motion.div
          variants={staggerContainer(0.14, 0.1)}
          initial="hidden"
          animate="visible"
          className="order-2 min-w-0 lg:order-1 lg:col-span-7 font-sans"
        >

          {/* JUDUL UTAMA */}
          <motion.h1
            variants={fadeUp}
            className="font-sans text-balance text-[clamp(2rem,5.5vw,4.2rem)] font-bold leading-tight uppercase tracking-tight text-black"
          >
            SOLUSI SERVICE AC PROFESIONAL DAN TERPERCAYA
          </motion.h1>

          {/* DESKRIPSI PERTAMA */}
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl font-sans text-[15px] font-normal leading-[1.8] text-[#60778D] md:text-base"
          >
            <strong className="font-semibold text-black">
              FAJAR JAYA SERVICE
            </strong>{' '}
            merupakan penyedia jasa service AC panggilan untuk rumah,
            apartemen, perkantoran, toko, dan tempat usaha. Kami melayani
            perawatan, pencucian, perbaikan, serta pemasangan AC dengan
            mengutamakan kualitas pekerjaan dan kepuasan pelanggan.
          </motion.p>

          {/* DESKRIPSI KEDUA */}
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-xl font-sans text-[15px] font-normal leading-[1.8] text-[#60778D] md:text-base"
          >
            Didukung teknisi berpengalaman dan profesional,
            <strong className="font-semibold text-black">
              {' '}FAJAR JAYA SERVICE
            </strong>{' '}
            berkomitmen memberikan pelayanan yang cepat, teliti, dan
            terpercaya. Kami siap membantu menjaga performa AC agar
            tetap dingin, nyaman, dan berfungsi optimal.
          </motion.p>

        </motion.div>
      </div>

      {/* ANIMASI GELOMBANG */}
      <style>{`
        .top-wave-yellow {
          animation: topNavy 2.8s ease-in-out infinite alternate;
          transform-origin: center;
        }

        .top-wave-orange {
          animation: topBlue 2.1s ease-in-out infinite alternate;
          transform-origin: center;
        }

        .bottom-wave-yellow {
          animation: bottomNavy 2.7s ease-in-out infinite alternate;
          transform-origin: center;
        }

        .bottom-wave-orange {
          animation: bottomBlue 2s ease-in-out infinite alternate;
          transform-origin: center;
        }

        .hero-circle {
          animation: circleClockwise 18s linear infinite;
        }

        .hero-square {
          animation: squareCounter 14s linear infinite;
        }

        @keyframes topNavy {
          from { transform: translateX(-3%) translateY(-9px); }
          to { transform: translateX(3%) translateY(9px); }
        }

        @keyframes topBlue {
          from { transform: translateX(3%) translateY(9px); }
          to { transform: translateX(-3%) translateY(-9px); }
        }

        @keyframes bottomNavy {
          from { transform: translateX(3%) translateY(10px); }
          to { transform: translateX(-3%) translateY(-10px); }
        }

        @keyframes bottomBlue {
          from { transform: translateX(-3%) translateY(-10px); }
          to { transform: translateX(3%) translateY(10px); }
        }

        @keyframes circleClockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes squareCounter {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .top-wave-yellow,
          .top-wave-orange,
          .bottom-wave-yellow,
          .bottom-wave-orange,
          .hero-circle,
          .hero-square {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
