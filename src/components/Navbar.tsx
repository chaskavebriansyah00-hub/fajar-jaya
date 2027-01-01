
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useActiveSection } from '@/hooks/useActiveSection';
import { openWhatsApp } from '@/utils/whatsapp';

const defaultConsultMessage =
  'Halo Admin, saya ingin berkonsultasi mengenai layanan service.';

// Lima menu utama untuk hamburger
const mobileNavItems = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'harga', label: 'Daftar Harga' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);

    const el = document.getElementById(id);

    if (el) {
      const top =
        el.getBoundingClientRect().top + window.scrollY - 70;

      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Animasi tulisan WhatsApp
  const whatsappTextAnimation = {
    color: ['#F97316', '#FFFFFF'],
  };

  const whatsappTextTransition = {
    duration: 0.35,
    repeat: Infinity,
    repeatType: 'reverse' as const,
    ease: 'linear' as const,
  };

  return (
    <>
      {/* MAIN NAVBAR */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed inset-x-0 top-0 z-50 border-b border-[#D1D5DB] bg-[#E5E7EB]/95 backdrop-blur-md"
      >
        <nav className="container-editorial flex items-center justify-between gap-3 py-4 md:py-5">

          {/* LOGO */}
          <a
            href="#beranda"
            onClick={(e) => handleNavClick(e, 'beranda')}
            className="group flex shrink-0 items-center"
            aria-label="Beranda"
          >
            <img
              src="/logo-logo-web.png"
              alt="FAJAR JAYA SERVICE"
              className="h-10 w-auto max-w-[150px] object-contain transition-transform duration-300 group-hover:scale-105 md:h-12"
            />
          </a>

          {/* KANAN: WHATSAPP DAN HAMBURGER */}
          <div className="flex shrink-0 items-center gap-3">

            {/* TOMBOL WHATSAPP */}
            <button
              type="button"
              onClick={() => openWhatsApp(defaultConsultMessage)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16A34A] px-3 py-2.5 font-body text-[12px] font-semibold shadow-sm transition-colors duration-300 hover:bg-[#15803D] md:px-5 md:text-[13px]"
            >
              <img
                src={businessConfig.whatsappLogo}
                alt=""
                className="h-4 w-4 object-contain"
              />

              <motion.span
                animate={whatsappTextAnimation}
                transition={whatsappTextTransition}
                className="font-bold"
              >
                WhatsApp
              </motion.span>
            </button>

            {/* HAMBURGER - DESKTOP DAN MOBILE */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md border border-[#C9CDD2] bg-white/70 transition-colors hover:bg-white"
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
            >
              <span className="block h-[2px] w-6 rounded-full bg-[#173653]" />
              <span className="block h-[2px] w-5 rounded-full bg-[#173653]" />
              <span className="block h-[2px] w-6 rounded-full bg-[#173653]" />
            </button>

          </div>
        </nav>
      </motion.header>

      {/* HAMBURGER MENU - DESKTOP DAN MOBILE */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-[#E5E7EB]"
          >

            {/* HEADER MENU */}
            <div className="flex flex-shrink-0 items-center justify-between border-b border-[#D1D5DB] px-5 py-5 md:px-10">

              {/* LOGO */}
              <a
                href="#beranda"
                onClick={(e) => handleNavClick(e, 'beranda')}
                className="flex shrink-0 items-center"
              >
                <img
                  src="/logo-logo-web.png"
                  alt="FAJAR JAYA SERVICE"
                  className="h-10 w-auto max-w-[150px] object-contain md:h-12"
                />
              </a>

              {/* TOMBOL TUTUP */}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-[#C9CDD2] bg-white/70 text-[#173653] transition-colors hover:bg-white hover:text-[#F97316]"
                aria-label="Tutup menu"
              >
                <X className="h-6 w-6" strokeWidth={1.8} />
              </button>

            </div>

            {/* DAFTAR MENU */}
            <div className="flex flex-1 items-center justify-center overflow-y-auto px-6 py-8">

              <ul className="w-full max-w-xl">

                {mobileNavItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 * index,
                      duration: 0.35,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block border-b border-[#C9CDD2] py-5 text-center font-body text-lg transition-colors duration-300 md:py-6 md:text-2xl ${
                        activeSection === item.id
                          ? 'font-bold text-[#F97316]'
                          : 'font-semibold text-[#173653] hover:text-[#F97316]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}

              </ul>

            </div>

            {/* WHATSAPP DI BAGIAN BAWAH MENU */}
            <div className="flex flex-shrink-0 justify-center border-t border-[#D1D5DB] px-5 py-5">

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openWhatsApp(defaultConsultMessage);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16A34A] px-7 py-3 font-body text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D]"
              >
                <img
                  src={businessConfig.whatsappLogo}
                  alt=""
                  className="h-5 w-5 object-contain"
                />
                Hubungi WhatsApp
              </button>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
