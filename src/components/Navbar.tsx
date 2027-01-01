
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { businessConfig, navItems } from '@/config/business';
import { useActiveSection } from '@/hooks/useActiveSection';
import { openWhatsApp } from '@/utils/whatsapp';

const defaultConsultMessage =
  'Halo Admin, saya ingin berkonsultasi mengenai layanan service.';

// Khusus menu hamburger
const mobileNavItems = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'harga', label: 'Daftar Harga' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      {/* Main Navbar */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed inset-x-0 top-0 z-50 border-b border-[#D1D5DB] bg-[#E5E7EB]/95 backdrop-blur-md transition-colors duration-300"
      >
        <nav className="container-editorial flex items-center justify-between gap-3 py-4 md:py-5">

          {/* Logo */}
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

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative font-body text-[13px] tracking-wide-sm transition-colors duration-300 ${
                    activeSection === item.id
                      ? 'text-bronze'
                      : 'text-espresso/80 hover:text-espresso'
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-bronze transition-all duration-300 ${
                      activeSection === item.id ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop WhatsApp */}
          <button
            type="button"
            onClick={() => openWhatsApp(defaultConsultMessage)}
            className="hidden items-center gap-2 rounded-modern bg-[#16A34A] px-5 py-2.5 font-body text-[13px] font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#15803D] lg:inline-flex"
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

          {/* Mobile Right Actions */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">

            {/* Mobile WhatsApp */}
            <button
              type="button"
              onClick={() => openWhatsApp(defaultConsultMessage)}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#16A34A] px-3 py-2.5 font-body text-[12px] font-semibold shadow-sm transition-colors hover:bg-[#15803D]"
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

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="flex flex-col items-end justify-center gap-1.5 p-2"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
              aria-expanded={mobileOpen}
            >
              <span className="block h-0.5 w-6 bg-espresso" />
              <span className="block h-0.5 w-5 bg-espresso" />
              <span className="block h-0.5 w-6 bg-espresso" />
            </button>

          </div>
        </nav>
      </motion.header>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ivory lg:hidden"
          >

            {/* Menu Header */}
            <div className="flex flex-shrink-0 items-center justify-between border-b border-beige px-5 py-5 sm:px-7">

              {/* Logo */}
              <a
                href="#beranda"
                onClick={(e) => handleNavClick(e, 'beranda')}
                className="flex shrink-0 items-center"
              >
                <img
                  src="/logo-logo-web.png"
                  alt="FAJAR JAYA SERVICE"
                  className="h-10 w-auto max-w-[150px] object-contain"
                />
              </a>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 text-espresso transition-colors hover:text-bronze"
                aria-label="Tutup menu"
              >
                <X className="h-7 w-7" strokeWidth={1.7} />
              </button>

            </div>

            {/* Navigation Links: 5 Menu */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 sm:px-8">

              <ul className="mx-auto flex max-w-2xl flex-col gap-1">

                {mobileNavItems.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.06 * i,
                      duration: 0.35,
                    }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block border-b border-beige/60 py-5 font-body text-lg transition-colors sm:text-xl ${
                        activeSection === item.id
                          ? 'font-semibold text-bronze'
                          : 'text-espresso/85 hover:text-bronze'
                      }`}
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}

              </ul>

            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
