
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { openWhatsApp } from '@/utils/whatsapp';

const phoneNumber = '081586191177';

const defaultConsultMessage =
  'Halo Admin, saya ingin berkonsultasi mengenai layanan service.';

export default function FloatingWhatsAppButton() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* FLOATING TELEPON & WHATSAPP */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-20 left-4 z-40 flex flex-col items-start gap-3"
      >
        {/* TOMBOL TELEPON */}
        <motion.a
          href={`tel:${phoneNumber}`}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Hubungi melalui telepon"
          className="block w-[150px] h-[50px] overflow-hidden rounded-md shadow-md"
        >
          <img
            src="/floating-tlp.gif"
            alt="Telepon"
            className="block w-full h-full object-fill"
          />
        </motion.a>

        {/* TOMBOL WHATSAPP */}
        <motion.button
          type="button"
          onClick={() => openWhatsApp(defaultConsultMessage)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label={`Hubungi ${businessConfig.name} melalui WhatsApp`}
          className="block w-[150px] h-[50px] overflow-hidden rounded-md shadow-md"
        >
          <img
            src="/floating-wa.gif"
            alt="WhatsApp"
            className="block w-full h-full object-fill"
          />
        </motion.button>
      </motion.div>

      {/* TOMBOL KEMBALI KE ATAS */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Kembali ke atas"
        className="fixed bottom-6 right-5 md:right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#087FC1] text-white shadow-lg shadow-black/20 hover:bg-[#056AA5] transition-colors"
      >
        <ArrowUp size={23} strokeWidth={2.8} />
      </motion.button>
    </>
  );
}
