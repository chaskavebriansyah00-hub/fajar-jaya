
import { motion } from 'framer-motion';
import { businessConfig } from '@/config/business';
import { openWhatsApp } from '@/utils/whatsapp';

const phoneNumber = '081586191177';

const defaultConsultMessage =
  'Halo Admin, saya ingin berkonsultasi mengenai layanan service.';

export default function FloatingWhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-20 left-4 z-40 flex flex-col items-start gap-3"
    >
      {/* FLOATING TELEPON */}
      <motion.a
        href={`tel:${phoneNumber}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Telepon FAJAR JAYA SERVICE"
        className="block w-[124px] shadow-md rounded-md overflow-hidden"
      >
        <img
          src="/floating-tlp.gif"
          alt="Klik di sini untuk menghubungi melalui telepon"
          className="block w-full h-auto object-contain"
        />
      </motion.a>

      {/* FLOATING WHATSAPP */}
      <motion.button
        type="button"
        onClick={() => openWhatsApp(defaultConsultMessage)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Hubungi ${businessConfig.name} melalui WhatsApp`}
        className="block w-[124px] shadow-md rounded-md overflow-hidden"
      >
        <img
          src="/floating-wa.gif"
          alt="Klik di sini untuk menghubungi melalui WhatsApp"
          className="block w-full h-auto object-contain"
        />
      </motion.button>
    </motion.div>
  );
}
