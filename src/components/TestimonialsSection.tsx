
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/utils/animations';

const testimonials = [
  {
    name: 'Andi Saputra',
    location: 'Tangerang',
    initial: 'AS',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Pelayanan sangat baik, teknisi datang tepat waktu dan AC saya kembali dingin seperti semula.',
  },
  {
    name: 'Siti Rahma',
    location: 'Jakarta Selatan',
    initial: 'SR',
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'Teknisinya ramah dan menjelaskan kerusakan AC dengan detail. Pengerjaannya juga rapi.',
  },
  {
    name: 'Budi Santoso',
    location: 'Bekasi',
    initial: 'BS',
    image: null,
    text: 'Proses perbaikan cepat dan hasilnya memuaskan. Harga juga dijelaskan sebelum pengerjaan.',
  },
  {
    name: 'Dewi Anggraini',
    location: 'Depok',
    initial: 'DA',
    image: 'https://randomuser.me/api/portraits/women/68.jpg',
    text: 'AC di rumah sebelumnya tidak dingin. Setelah diperiksa dan diperbaiki, sekarang sudah normal kembali.',
  },
  {
    name: 'Rizky Pratama',
    location: 'Jakarta Barat',
    initial: 'RP',
    image: 'https://randomuser.me/api/portraits/men/45.jpg',
    text: 'Teknisi berpengalaman, pengerjaan teliti dan tidak terburu-buru. Terima kasih Fajar Jaya Service.',
  },
  {
    name: 'Mia',
    location: 'Bogor',
    initial: 'M',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=200',
    text: 'Pelayanannya bagus dan responsnya cepat. AC di rumah sekarang sudah dingin kembali.',
  },
  {
    name: 'Agus Firmansyah',
    location: 'Tangerang Selatan',
    initial: 'AF',
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
    text: 'Sudah membantu pemasangan AC di rumah. Hasil instalasi rapi dan pengerjaan profesional.',
  },
  {
    name: 'Rina Marlina',
    location: 'Jakarta Timur',
    initial: 'RM',
    image: 'https://randomuser.me/api/portraits/women/25.jpg',
    text: 'Admin ramah, teknisi komunikatif dan pekerjaan dilakukan dengan baik. Recommended!',
  },
  {
    name: 'Hendra Wijaya',
    location: 'Bekasi',
    initial: 'HW',
    image: null,
    text: 'Sangat terbantu dengan layanan perbaikan AC. Proses pemeriksaan dan penanganannya cukup jelas.',
  },
  {
    name: 'Putri Amelia',
    location: 'Bogor',
    initial: 'PA',
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
    text: 'Teknisi datang sesuai jadwal dan bekerja dengan rapi. AC kembali berfungsi dengan baik.',
  },
  {
    name: 'Dimas Setiawan',
    location: 'Jakarta Pusat',
    initial: 'DS',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
    text: 'Pelayanan memuaskan, komunikasi lancar dan pengerjaan sesuai dengan kebutuhan.',
  },
  {
    name: 'Nadia Putri',
    location: 'Tangerang',
    initial: 'NP',
    image: 'https://randomuser.me/api/portraits/women/56.jpg',
    text: 'Terima kasih atas pelayanan yang baik. Teknisi ramah dan memberikan penjelasan yang mudah dipahami.',
  },
];

export default function TestimonialsSection() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  // SLIDER OTOMATIS SETIAP 5 DETIK
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      const firstCard = slider.querySelector<HTMLElement>(
        'article'
      );

      if (!firstCard) return;

      const gap = 20;
      const cardWidth = firstCard.offsetWidth + gap;

      const maxScroll =
        slider.scrollWidth - slider.clientWidth;

      if (slider.scrollLeft + cardWidth >= maxScroll - 5) {
        slider.scrollTo({
          left: 0,
          behavior: 'smooth',
        });
      } else {
        slider.scrollBy({
          left: cardWidth,
          behavior: 'smooth',
        });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      id="testimoni"
      className="overflow-hidden bg-[#F4F9FF] py-16 md:py-24"
    >
      <div className="container-editorial">

        {/* JUDUL */}
        <motion.div
          variants={staggerContainer(0.12, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-[#438FCB]" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#438FCB]">
              Testimoni Pelanggan
            </span>

            <span className="h-px w-10 bg-[#438FCB]" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-3xl font-extrabold leading-tight text-[#173653] md:text-4xl"
          >
            Apa Kata Pelanggan Kami?
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-sm leading-7 text-[#60778D] md:text-base"
          >
            Kepuasan pelanggan menjadi motivasi kami untuk terus
            memberikan pelayanan service AC terbaik.
          </motion.p>
        </motion.div>

        {/* SLIDER TESTIMONI */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="relative"
        >
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-8"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#438FCB #E8F4FF',
            }}
          >
            {testimonials.map((item, index) => (
              <motion.article
                key={item.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                onClick={() =>
                  setActiveIndex(
                    activeIndex === index ? null : index
                  )
                }
                className={`min-w-[270px] max-w-[270px] flex-shrink-0 cursor-pointer snap-center rounded-2xl border p-6 transition-all duration-300 sm:min-w-[310px] sm:max-w-[310px] ${
                  activeIndex === index
                    ? '-translate-y-2 border-[#FF8A00] bg-[#FFF2E5] shadow-xl'
                    : 'border-[#D9E8F5] bg-white shadow-md hover:-translate-y-1 hover:shadow-lg'
                }`}
              >
                <div className="mb-5 flex items-center justify-between">
                  <Quote
                    size={32}
                    className="fill-[#438FCB]/10 text-[#438FCB]"
                  />

                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={14}
                        className="fill-[#FFB52E] text-[#FFB52E]"
                      />
                    ))}
                  </div>
                </div>

                <p className="min-h-[105px] text-sm leading-7 text-[#526477]">
                  "{item.text}"
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[#DCE8F2] pt-5">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-12 rounded-full border-2 border-[#438FCB]/30 object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#438FCB] text-sm font-extrabold text-white">
                      {item.initial}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-[#173653]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#8295A8]">
                      {item.location}
                    </p>
                  </div>

                  <div className="ml-auto">
                    <div className="h-2.5 w-2.5 rounded-full bg-[#438FCB]" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <p className="mt-2 text-center text-xs text-[#8295A8]">
          Geser ke kiri atau kanan untuk melihat testimoni lainnya →
        </p>

      </div>
    </section>
  );
}
