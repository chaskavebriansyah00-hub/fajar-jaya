
import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { openWhatsApp } from '@/utils/whatsapp';

const defaultConsultMessage =
  'Halo PERATAMA JAYA TEKNIK, saya ingin berkonsultasi mengenai layanan service.';

const phoneNumber = '082315881083';

const flashTransition = {
  duration: 0.55,
  repeat: Infinity,
  repeatType: 'reverse' as const,
  ease: 'easeInOut' as const,
};

export default function FloatingWhatsAppButton() {
  const reduceMotion = useReducedMotion();

  const flashAnimation = reduceMotion
    ? {}
    : {
        backgroundColor: ['#F97316', '#FFFFFF'],
        color: ['#FFFFFF', '#183D5C'],
      };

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
        animate={flashAnimation}
        transition={flashTransition}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Telepon PERATAMA JAYA TEKNIK"
        className="flex flex-[0_0_45%] items-center justify-center gap-2 rounded-lg px-3 py-3.5 font-body text-sm font-bold shadow-lg shadow-black/20 border border-orange-400/30"
      >
        <Phone className="h-5 w-5 shrink-0" strokeWidth={2.5} />
        <span>Telepon</span>
      </motion.a>

      {/* Tombol WhatsApp */}
      <motion.button
        animate={flashAnimation}
        transition={flashTransition}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => openWhatsApp(defaultConsultMessage)}
        aria-label={`Hubungi ${businessConfig.name} melalui WhatsApp`}
        className="flex flex-[0_0_45%] items-center justify-center gap-2 rounded-lg px-3 py-3.5 font-body text-sm font-bold shadow-lg shadow-black/20 border border-orange-400/30"
      >
        <img
          src={businessConfig.whatsappLogo}
          alt=""
          className="h-5 w-5 shrink-0 object-contain"
        />
        <span>WhatsApp</span>
      </motion.button>
    </motion.div>
  );
}
