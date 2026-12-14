
import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Check, Phone } from 'lucide-react';
import { businessConfig } from '@/config/business';
import {
  buildContactFormWhatsAppMessage,
  isValidIndonesianPhone,
  openWhatsApp,
} from '@/utils/whatsapp';
import {
  fadeUp,
  slideLeft,
  staggerContainer,
  viewportOnce,
} from '@/utils/animations';

type FormState = {
  name: string;
  phone: string;
  service: string;
  location: string;
  complaint: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: '',
  phone: '',
  service: '',
  location: '',
  complaint: '',
  message: '',
};

const serviceOptions = [
  'Service AC',
  'Perbaikan AC',
  'Perawatan AC',
  'Bongkar Pasang AC',
  'Pemasangan AC',
  'Lainnya',
];

export default function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormState, boolean>>
  >({});

  const validate = (state: FormState): FormErrors => {
    const e: FormErrors = {};

    if (!state.name.trim()) {
      e.name = 'Nama wajib diisi.';
    }

    if (!state.phone.trim()) {
      e.phone = 'Nomor telepon wajib diisi.';
    } else if (!isValidIndonesianPhone(state.phone)) {
      e.phone =
        'Format nomor telepon tidak valid. Contoh: 0812xxxxxxx atau 62812xxxxxxx.';
    }

    if (!state.service) {
      e.service = 'Pilih jenis layanan.';
    }

    if (!state.location.trim()) {
      e.location = 'Kota atau wilayah wajib diisi.';
    }

    if (!state.complaint.trim()) {
      e.complaint = 'Jenis permasalahan wajib diisi.';
    }

    return e;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };

      if (touched[field]) {
        setErrors(validate(next));
      }

      return next;
    });
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validation = validate(form);
    setErrors(validation);

    setTouched({
      name: true,
      phone: true,
      service: true,
      location: true,
      complaint: true,
      message: true,
    });

    if (Object.keys(validation).length > 0) return;

    const message = buildContactFormWhatsAppMessage(form);
    openWhatsApp(message);
  };

  const fieldClass = (field: keyof FormState) =>
    `w-full bg-cream border border-beige rounded-modern px-4 py-3 font-body text-[14px] text-espresso placeholder:text-muted-brown/50 focus:outline-none focus:border-bronze focus:ring-1 focus:ring-bronze transition-colors ${
      errors[field] && touched[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500'
        : 'border-beige focus:border-bronze'
    }`;

  return (
    <section
      id="kontak"
      className="py-24 md:py-32 bg-espresso text-white relative overflow-hidden"
    >
      <div className="container-editorial relative grid lg:grid-cols-12 gap-12 lg:gap-20">

        {/* Informasi Kontak */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-5"
        >
          <motion.div
            variants={slideLeft}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-10 bg-bronze" />
            <span className="editorial-label text-bronze">
              Kontak
            </span>
          </motion.div>

          <motion.h2
            variants={slideLeft}
            className="heading-display text-balance text-[clamp(1.7rem,3.5vw,2.8rem)] text-white"
          >
            AC Bermasalah? Mari Konsultasikan.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 font-body text-[15px] leading-[1.75] text-white/65"
          >
            Hubungi FAJAR JAYA SERVICE untuk konsultasi
            kebutuhan service, perawatan, perbaikan,
            pemasangan, serta bongkar pasang AC.
            Kami siap membantu mengatasi berbagai
            permasalahan AC di rumah, apartemen,
            kantor, dan tempat usaha Anda.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 space-y-5"
          >
            <div className="border-t border-white/15 pt-5">
              <p className="editorial-label text-bronze">
                Nama Bisnis
              </p>

              <p className="mt-2 font-serif text-lg text-white">
                FAJAR JAYA SERVICE
              </p>
            </div>

            <div className="border-t border-white/15 pt-5">
              <p className="editorial-label text-bronze">
                WhatsApp
              </p>

              <a
                href={businessConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  openWhatsApp(
                    'Halo FAJAR JAYA SERVICE, saya ingin berkonsultasi mengenai layanan service AC.'
                  );
                }}
                className="mt-2 inline-flex items-center gap-2 font-body text-lg text-white hover:text-bronze transition-colors"
              >
                <Phone
                  className="h-4 w-4"
                  strokeWidth={1.5}
                />
                {businessConfig.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Formulir Kontak */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-7"
        >
          <motion.form
            variants={fadeUp}
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-beige p-7 md:p-9 rounded-modern-xl shadow-lg"
          >
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-5">

              {/* Nama Pelanggan */}
              <motion.div variants={fadeUp}>
                <label
                  htmlFor="name"
                  className="editorial-label text-bronze"
                >
                  Nama Pelanggan
                </label>

                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    handleChange('name', e.target.value)
                  }
                  onBlur={() => handleBlur('name')}
                  className={fieldClass('name')}
                  placeholder="Nama lengkap Anda"
                />

                {errors.name && touched.name && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-body text-[12px] text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.name}
                  </p>
                )}
              </motion.div>

              {/* Nomor Telepon */}
              <motion.div variants={fadeUp}>
                <label
                  htmlFor="phone"
                  className="editorial-label text-bronze"
                >
                  Nomor Telepon
                </label>

                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    handleChange('phone', e.target.value)
                  }
                  onBlur={() => handleBlur('phone')}
                  className={fieldClass('phone')}
                  placeholder="08xxxxxxxxxx"
                />

                {errors.phone && touched.phone && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-body text-[12px] text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.phone}
                  </p>
                )}
              </motion.div>

              {/* Pilihan Layanan */}
              <motion.div variants={fadeUp}>
                <label
                  htmlFor="service"
                  className="editorial-label text-bronze"
                >
                  Pilihan Layanan
                </label>

                <select
                  id="service"
                  value={form.service}
                  onChange={(e) =>
                    handleChange('service', e.target.value)
                  }
                  onBlur={() => handleBlur('service')}
                  className={`${fieldClass('service')} cursor-pointer`}
                >
                  <option value="" className="bg-white text-espresso">
                    Pilih layanan
                  </option>

                  {serviceOptions.map((opt) => (
                    <option
                      key={opt}
                      value={opt}
                      className="bg-white text-espresso"
                    >
                      {opt}
                    </option>
                  ))}
                </select>

                {errors.service && touched.service && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-body text-[12px] text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.service}
                  </p>
                )}
              </motion.div>

              {/* Kota atau Wilayah */}
              <motion.div variants={fadeUp}>
                <label
                  htmlFor="location"
                  className="editorial-label text-bronze"
                >
                  Kota atau Wilayah
                </label>

                <input
                  id="location"
                  type="text"
                  value={form.location}
                  onChange={(e) =>
                    handleChange('location', e.target.value)
                  }
                  onBlur={() => handleBlur('location')}
                  className={fieldClass('location')}
                  placeholder="Contoh: Tangerang Selatan"
                />

                {errors.location && touched.location && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-body text-[12px] text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.location}
                  </p>
                )}
              </motion.div>

              {/* Jenis Permasalahan */}
              <motion.div
                variants={fadeUp}
                className="sm:col-span-2"
              >
                <label
                  htmlFor="complaint"
                  className="editorial-label text-bronze"
                >
                  Jenis Permasalahan
                </label>

                <input
                  id="complaint"
                  type="text"
                  value={form.complaint}
                  onChange={(e) =>
                    handleChange('complaint', e.target.value)
                  }
                  onBlur={() => handleBlur('complaint')}
                  className={fieldClass('complaint')}
                  placeholder="Contoh: AC tidak dingin atau AC tidak menyala"
                />

                {errors.complaint && touched.complaint && (
                  <p className="mt-1.5 flex items-center gap-1.5 font-body text-[12px] text-red-500">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.complaint}
                  </p>
                )}
              </motion.div>

              {/* Pesan Tambahan */}
              <motion.div
                variants={fadeUp}
                className="sm:col-span-2"
              >
                <label
                  htmlFor="message"
                  className="editorial-label text-bronze"
                >
                  Pesan Tambahan
                </label>

                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) =>
                    handleChange('message', e.target.value)
                  }
                  className={`${fieldClass('message')} resize-none`}
                  placeholder="Detail tambahan yang ingin disampaikan"
                />
              </motion.div>

            </div>

            {/* Tombol Kirim */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <button
                type="submit"
                className="group inline-flex items-center gap-2.5 bg-bronze px-7 py-4 rounded-modern font-body text-sm font-semibold text-white transition-colors duration-300 hover:bg-bronze-dark shadow-sm"
              >
                <img
                  src={businessConfig.whatsappLogo}
                  alt="WhatsApp"
                  className="h-4 w-4 object-contain"
                />

                Kirim Permintaan Service
              </button>

              <p className="flex items-center gap-1.5 font-body text-[12px] text-espresso/60">
                <Check className="h-3.5 w-3.5 text-bronze" />
                Akan diteruskan ke WhatsApp kami
              </p>
            </motion.div>
          </motion.form>
        </motion.div>

      </div>
    </section>
  );
}
