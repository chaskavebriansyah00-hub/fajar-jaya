
import { motion } from 'framer-motion';
import { businessConfig } from '@/config/business';
import { openWhatsApp } from '@/utils/whatsapp';

const defaultConsultMessage =
  'Halo Admin, saya ingin berkonsultasi mengenai layanan service.';

const phoneNumber = '081586191177';

export default function FloatingWhatsAppButton() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.5 }}
      className="fixed bottom-6 right-4 md:right-6 z-40 w-[min(90vw,360px)] flex items-center justify-between gap-[10%]"
    >
      {/* Tombol Telepon */}
      <motion.a
        href={`tel:${phoneNumber}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Telepon FAJAR JAYA SERVICE"
        className="flex flex-[0_0_45%] items-center justify-center gap-2 rounded-lg px-3 py-3.5 font-body text-sm font-bold shadow-lg shadow-black/20 border border-orange-400/30 bg-orange-500 text-white"
      >
        <img
          src="/floating-tlp.gif"
          alt=""
          className="h-8 w-8 shrink-0 object-contain"
        />
        <span>Telepon</span>
      </motion.a>

      {/* Tombol WhatsApp */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => openWhatsApp(defaultConsultMessage)}
        aria-label={`Hubungi ${businessConfig.name} melalui WhatsApp`}
        className="flex flex-[0_0_45%] items-center justify-center gap-2 rounded-lg px-3 py-3.5 font-body text-sm font-bold shadow-lg shadow-black/20 border border-green-500/30 bg-green-600 text-white"
      >
        <img
          src="/floating-wa.gif"
          alt=""
          className="h-8 w-8 shrink-0 object-contain"
        />
        <span>WhatsApp</span>
      </motion.button>
    </motion.div>
  );
}
