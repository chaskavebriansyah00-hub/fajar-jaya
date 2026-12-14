
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/utils/animations';

const faqs = [
  {
    question: 'Apakah Fajar Jaya Service melayani service AC ke rumah?',
    answer:
      'Ya, kami menyediakan layanan service AC panggilan untuk rumah, apartemen, kantor, toko, dan bangunan komersial. Teknisi kami siap datang ke lokasi sesuai jadwal yang disepakati.',
  },
  {
    question: 'Layanan AC apa saja yang tersedia?',
    answer:
      'Kami melayani cuci AC, service dan perbaikan AC, pemasangan AC, bongkar AC, bongkar pasang AC, relokasi indoor dan outdoor, serta penanganan AC tidak dingin, AC mati, dan kebocoran air.',
  },
  {
    question: 'Apakah Fajar Jaya Service menerima semua merek AC?',
    answer:
      'Kami melayani berbagai merek AC yang umum digunakan, baik untuk kebutuhan rumah tangga maupun komersial. Silakan informasikan merek dan tipe AC Anda saat melakukan pemesanan.',
  },
  {
    question: 'Mengapa AC saya tidak dingin meskipun masih menyala?',
    answer:
      'AC tidak dingin dapat disebabkan oleh beberapa hal, seperti filter kotor, gangguan pada sistem pendingin, kebocoran freon, atau kerusakan komponen. Teknisi akan melakukan pemeriksaan untuk mengetahui penyebabnya.',
  },
  {
    question: 'Berapa biaya untuk service dan perbaikan AC?',
    answer:
      'Biaya pengerjaan menyesuaikan jenis layanan, kapasitas AC, tingkat kerusakan, dan komponen yang dibutuhkan. Anda dapat melihat daftar harga layanan atau menghubungi kami untuk mendapatkan informasi lebih lanjut.',
  },
  {
    question: 'Apakah setiap pekerjaan mendapatkan garansi?',
    answer:
      'Ketentuan garansi menyesuaikan jenis pekerjaan dan komponen yang ditangani. Informasi mengenai masa berlaku serta cakupan garansi akan disampaikan sebelum pengerjaan dilakukan.',
  },
  {
    question: 'Apakah melayani seluruh wilayah Jabodetabek?',
    answer:
      'Ya, jangkauan layanan kami meliputi Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Silakan hubungi kami untuk memastikan ketersediaan teknisi di wilayah Anda.',
  },
  {
    question: 'Bisakah berkonsultasi sebelum teknisi datang?',
    answer:
      'Tentu. Anda dapat berkonsultasi terlebih dahulu melalui WhatsApp dengan menjelaskan keluhan AC, lokasi, serta jenis unit yang digunakan. Tim kami akan membantu memberikan informasi awal.',
  },
  {
    question: 'Bagaimana cara memesan layanan Fajar Jaya Service?',
    answer:
      'Pemesanan dapat dilakukan melalui tombol WhatsApp di website. Sampaikan jenis layanan yang dibutuhkan, alamat lengkap, dan keluhan pada AC Anda agar tim kami dapat membantu mengatur jadwal kunjungan.',
  },
  {
    question: 'Berapa lama waktu pengerjaan service AC?',
    answer:
      'Waktu pengerjaan bergantung pada jenis layanan dan kondisi unit AC. Pekerjaan ringan biasanya lebih cepat, sedangkan perbaikan yang membutuhkan pemeriksaan atau penggantian komponen dapat memerlukan waktu tambahan.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#EAF6FF] px-5 py-20 md:py-28"
    >
      {/* Dekorasi background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#D8EEFC] opacity-60 blur-3xl" />

      <div className="container-editorial relative">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Bagian kiri */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:sticky lg:top-28"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#438FCB]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#438FCB]">
                FAQ
              </span>
            </div>

            <h2 className="max-w-md text-3xl font-bold leading-tight text-[#173653] md:text-4xl lg:text-[42px]">
              Pertanyaan yang Sering Diajukan.
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#438FCB]" />

            <p className="mt-6 max-w-md text-sm leading-7 text-[#71869A] md:text-base">
              Temukan informasi seputar layanan Fajar Jaya Service,
              mulai dari perbaikan, perawatan, pemasangan, hingga
              biaya dan garansi pekerjaan. Kami siap membantu
              kebutuhan AC Anda.
            </p>
          </motion.div>

          {/* Bagian kanan: FAQ Accordion */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="space-y-3"
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={faq.question}
                  layout
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? 'border-[#438FCB] shadow-[0_8px_25px_rgba(67,143,203,0.10)]'
                      : 'border-[#DFEAF2] shadow-sm hover:border-[#A9D2EC] hover:shadow-md'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                  >
                    <span
                      className={`text-sm font-semibold leading-6 transition-colors md:text-[15px] ${
                        isOpen
                          ? 'text-[#438FCB]'
                          : 'text-[#173653]'
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#438FCB] text-white'
                          : 'bg-[#EAF6FF] text-[#438FCB]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={17} strokeWidth={2.5} />
                      ) : (
                        <Plus size={17} strokeWidth={2.5} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{
                          height: 0,
                          opacity: 0,
                        }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                        }}
                        transition={{
                          duration: 0.3,
                          ease: 'easeInOut',
                        }}
                        className="overflow-hidden"
                      >
                        <div className="mx-5 border-t border-[#EDF2F6] md:mx-6" />

                        <p className="px-5 pb-6 pt-4 text-sm leading-7 text-[#71869A] md:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
