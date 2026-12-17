
import { motion } from 'framer-motion';
import {
  Check,
  MapPin,
  MapPinned,
  ArrowRight,
  Building2,
} from 'lucide-react';

import { fadeUp, staggerContainer } from '@/utils/animations';
import { trackWhatsAppConversion } from '@/utils/whatsapp';

const serviceAreas = [
  {
    name: 'DKI Jakarta',
    locations: [
      'Jakarta Pusat',
      'Jakarta Utara',
      'Jakarta Barat',
      'Jakarta Selatan',
      'Jakarta Timur',
    ],
  },
  {
    name: 'Bogor',
    locations: ['Kota Bogor', 'Kabupaten Bogor'],
  },
  {
    name: 'Depok',
    locations: ['Seluruh wilayah Kota Depok'],
  },
  {
    name: 'Tangerang',
    locations: [
      'Kota Tangerang',
      'Tangerang Selatan',
      'Kabupaten Tangerang',
    ],
  },
  {
    name: 'Bekasi',
    locations: ['Kota Bekasi', 'Kabupaten Bekasi'],
  },
];

export default function ServiceAreaSection() {
  return (
    <section
      id="area-layanan"
      className="relative overflow-hidden bg-[#EAF6FF] px-5 py-20 md:py-24"
    >
      {/* Dekorasi background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#C9E8FA]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#B8DFF5]/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          variants={staggerContainer(0.12, 0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center"
        >
          <motion.div
            variants={fadeUp}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-[#438FCB]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#438FCB]">
              Area Layanan
            </span>

            <span className="h-px w-10 bg-[#438FCB]" />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-3xl font-extrabold leading-tight text-[#173653] md:text-4xl lg:text-5xl"
          >
            Jangkauan Layanan
            <span className="block text-[#438FCB]">
              Seluruh Jabodetabek
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#71869A] md:text-base"
          >
            FAJAR JAYA SERVICE melayani jasa service, perawatan,
            perbaikan, serta bongkar pasang AC untuk rumah,
            apartemen, perkantoran, toko, dan bangunan komersial
            di seluruh wilayah Jabodetabek.
          </motion.p>
        </motion.div>

        {/* Main Card */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="overflow-hidden rounded-3xl border border-[#D5EAF7] bg-white shadow-[0_15px_50px_rgba(44,111,157,0.10)]"
        >

          {/* Header */}
          <div className="relative overflow-hidden bg-gradient-to-r from-[#DDF1FF] to-[#F1F9FF] px-6 py-7 md:px-9 md:py-8">

            <div className="relative z-10 flex items-center gap-4">

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#438FCB] shadow-sm">
                <MapPinned size={28} strokeWidth={2} />
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#173653] md:text-xl">
                  Wilayah Operasional Kami
                </h3>

                <p className="mt-1 text-xs text-[#71869A] md:text-sm">
                  Melayani pelanggan di 5 wilayah Jabodetabek
                </p>
              </div>

              <div className="ml-auto hidden rounded-full border border-[#438FCB]/20 bg-white px-4 py-2 text-xs font-bold text-[#438FCB] sm:block">
                Jabodetabek
              </div>
            </div>

            <div className="absolute -right-10 -top-20 h-48 w-48 rounded-full border-[25px] border-white/40" />
          </div>

          {/* Area Grid */}
          <div className="p-5 md:p-9">

            <motion.div
              variants={staggerContainer(0.1, 0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {serviceAreas.map((area, index) => (
                <motion.div
                  key={area.name}
                  variants={fadeUp}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#DCEAF3] bg-[#F8FCFF] p-5 transition-all duration-300 hover:border-[#438FCB] hover:bg-white hover:shadow-[0_10px_25px_rgba(67,143,203,0.12)]"
                >
                  {/* Nama Wilayah */}
                  <div className="mb-5 flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4F3FD] text-[#438FCB] transition-colors duration-300 group-hover:bg-[#438FCB] group-hover:text-white">
                      {index === 0 ? (
                        <Building2 size={20} />
                      ) : (
                        <MapPin size={20} />
                      )}
                    </div>

                    <h4 className="text-base font-extrabold text-[#173653]">
                      {area.name}
                    </h4>

                    <ArrowRight
                      size={16}
                      className="ml-auto text-[#A9C8DD] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#438FCB]"
                    />
                  </div>

                  {/* Daftar Lokasi */}
                  <div className="space-y-3 border-t border-[#E7F0F6] pt-4">
                    {area.locations.map((location) => (
                      <div
                        key={location}
                        className="flex items-start gap-2.5"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E2F3FC] text-[#438FCB]">
                          <Check size={10} strokeWidth={3} />
                        </span>

                        <span className="text-xs leading-5 text-[#71869A]">
                          {location}
                        </span>
                      </div>
                    ))}
                  </div>

                </motion.div>
              ))}
            </motion.div>

            {/* Bottom CTA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#D8EBF8] bg-gradient-to-r from-[#E5F4FD] to-[#F2F9FF] px-5 py-6 text-center sm:flex-row sm:text-left md:px-7"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#438FCB] shadow-sm">
                  <MapPin size={23} />
                </div>

                <div>
                  <h4 className="text-sm font-extrabold text-[#173653]">
                    Lokasi Anda Termasuk Area Layanan Kami?
                  </h4>

                  <p className="mt-1 text-xs leading-5 text-[#71869A]">
                    Hubungi kami untuk mendapatkan informasi layanan.
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/6281586191177"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppConversion()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#438FCB] px-5 py-3 text-xs font-bold text-white shadow-md shadow-[#438FCB]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#287CB9] hover:shadow-lg"
              >
                Hubungi Kami
                <ArrowRight size={16} />
              </a>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
