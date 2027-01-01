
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
        whileHover={{ scale: 1.06, x: 4 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Klik di sini untuk menghubungi melalui telepon"
        className="flex h-[36px] w-[124px] items-center gap-1 rounded-md bg-[#0799CE] pr-1.5 shadow-md shadow-black/20"
      >
        <img
          src="/floating-tlp.gif"
          alt=""
          className="h-[34px] w-[34px] shrink-0 rounded-full object-contain"
        />

        <div className="flex flex-col justify-center leading-none">
          <span className="text-[10px] font-extrabold text-white">
            KLIK DISINI!
          </span>
          <span className="mt-[3px] text-[6px] font-semibold text-white">
            Untuk Menghubungi Kami
          </span>
          <span className="mt-[2px] text-[6px] font-semibold text-white">
            Via Telepon
          </span>
        </div>
      </motion.a>

      {/* FLOATING WHATSAPP */}
      <motion.button
        type="button"
        onClick={() => openWhatsApp(defaultConsultMessage)}
        whileHover={{ scale: 1.06, x: 4 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Klik di sini untuk menghubungi ${businessConfig.name} melalui WhatsApp`}
        className="flex h-[36px] w-[124px] items-center gap-1 rounded-md bg-[#20B52A] pr-1.5 shadow-md shadow-black/20"
      >
        <img
          src="/floating-wa.gif"
          alt=""
          className="h-[34px] w-[34px] shrink-0 rounded-full object-contain"
        />

        <div className="flex flex-col justify-center leading-none text-left">
          <span className="text-[10px] font-extrabold text-white">
            KLIK DISINI!
          </span>
          <span className="mt-[3px] text-[6px] font-semibold text-white">
            Untuk Menghubungi Kami
          </span>
          <span className="mt-[2px] text-[6px] font-semibold text-white">
            Via WhatsApp
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}
