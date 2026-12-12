
import { motion } from 'framer-motion';
import { businessConfig } from '@/config/business';
import {
  fadeUp,
  staggerContainer,
  viewportOnce,
} from '@/utils/animations';

const footerServices = [
  'Service AC',
  'Cuci AC',
  'Pasang AC',
  'Bongkar AC',
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#173653] text-white">
      <div className="container-editorial py-12 md:py-16">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16"
        >
          {/* Brand */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white p-2">
                <img
                  src="/favicon.svg"
                  alt="Logo PERATAMA JAYA TEKNIK"
                  className="h-full w-full object-contain"
                />
              </span>

              <span className="font-serif text-lg font-semibold tracking-editorial text-white">
                {businessConfig.name}
              </span>
            </div>

            <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-white/65">
              PERATAMA JAYA TEKNIK melayani jasa service, cuci,
              perawatan, pemasangan, dan bongkar AC dengan tenaga
              profesional serta pelayanan yang mengutamakan kepuasan
              pelanggan.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeUp}>
            <h3 className="mb-6 font-body text-sm font-bold uppercase tracking-[0.2em] text-white">
              Layanan Kami
            </h3>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href="#layanan"
                    className="inline-flex items-center gap-3 font-body text-sm text-white/65 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D9AE36]" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-white/15 pt-7 text-center">
          <p className="font-body text-xs text-white/55">
            © {year} {businessConfig.name}. All Rights Reserved.
          </p>

          <p className="font-body text-xs font-semibold tracking-wide text-white/75">
            By ExE Web
          </p>
        </div>
      </div>
    </footer>
  );
}
