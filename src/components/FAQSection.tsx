
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Minus,
  MessageCircle,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { fadeUp } from '@/utils/animations';

const faqs = [
  {
    question: 'Apakah Fajar Jaya Service melayani panggilan ke rumah?',
    answer:
      'Ya. Fajar Jaya Service melayani panggilan service AC ke rumah, apartemen, kantor, toko, hingga bangunan komersial. Anda dapat menghubungi kami untuk mengatur jadwal kunjungan teknisi.',
  },
  {
    question: 'Apa saja jenis kerusakan AC yang bisa diperbaiki?',
    answer:
      'Kami menangani berbagai masalah AC, seperti AC tidak dingin, AC bocor, AC mati total, AC berisik, gangguan kelistrikan, masalah kompresor, serta berbagai kendala pada sistem pendingin.',
  },
  {
    question: 'Apakah melayani bongkar pasang dan pemasangan AC baru?',
    answer:
      'Ya. Kami menyediakan jasa pemasangan AC baru, pembongkaran unit AC, serta bongkar pasang AC untuk kebutuhan pindahan rumah, kantor, maupun renovasi.',
  },
  {
    question: 'Apakah Fajar Jaya Service menerima semua merek AC?',
    answer:
      'Kami melayani berbagai merek AC yang umum digunakan, baik AC standar maupun inverter. Silakan informasikan merek dan tipe AC Anda agar kami dapat membantu memastikan kebutuhan pengerjaannya.',
  },
  {
    question: 'Berapa biaya untuk service dan perbaikan AC?',
    answer:
      'Biaya pengerjaan menyesuaikan jenis kerusakan, kapasitas AC, serta komponen atau material yang dibutuhkan. Anda dapat melihat daftar harga layanan di website atau berkonsultasi terlebih dahulu melalui WhatsApp.',
  },
  {
    question: 'Apakah setiap pekerjaan mendapatkan garansi?',
    answer:
      'Kami memberikan garansi untuk pekerjaan tertentu sesuai jenis layanan dan ketentuan yang berlaku. Informasi mengenai durasi dan cakupan garansi akan dijelaskan sebelum pekerjaan dilakukan.',
  },
  {
    question: 'Apakah melayani seluruh wilayah Jabodetabek?',
    answer:
      'Ya. Area layanan kami mencakup Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Silakan hubungi tim kami untuk memastikan ketersediaan teknisi di lokasi Anda.',
  },
  {
    question: 'Bisakah konsultasi sebelum teknisi datang?',
    answer:
      'Tentu. Anda dapat berkonsultasi melalui WhatsApp dengan menjelaskan keluhan AC, merek, kapasitas, dan lokasi Anda. Jika memungkinkan, sertakan foto atau video kondisi unit agar kami dapat memberikan informasi awal.',
  },
  {
    question: 'Bagaimana cara memesan layanan Fajar Jaya Service?',
    answer:
      'Pemesanan dapat dilakukan melalui tombol WhatsApp atau telepon yang tersedia di website. Sampaikan jenis layanan yang dibutuhkan, alamat, serta waktu kunjungan yang diinginkan.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#EAF6FF] px-5 py-20 md:py-24"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-[#D6ECFC] opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[#D6ECFC] opacity-60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* LEFT CONTENT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="lg:sticky lg:top-28"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#438FCB]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#438FCB]">
                FAQ
              </span>
            </div>

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#438FCB] shadow-sm">
              <HelpCircle size={30} strokeWidth={1.8} />
            </div>

            <h2 className="max-w-lg text-3xl font-extrabold leading-tight text-[#173653] md:text-4xl lg:text-5xl">
              Pertanyaan yang Sering Diajukan.
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#438FCB]" />

            <p className="mt-6 max-w-md text-sm leading-7 text-[#60778D] md:text-base">
              Temukan informasi lengkap mengenai layanan Fajar Jaya
              Service, mulai dari perbaikan, perawatan, pemasangan,
              hingga biaya dan garansi pekerjaan.
            </p>

            {/* CONTACT CARD */}
            <div className="mt-8 rounded-2xl border border-[#D7E9F7] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#438FCB]">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#173653]">
                    Masih Ada Pertanyaan?
                  </h3>
                  <p className="mt-1 text-xs text-[#8293A3]">
                    Tim kami siap membantu Anda.
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/6285882332264"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#438FCB] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#287DB9] hover:shadow-lg"
              >
                Hubungi Kami
                <ArrowRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT FAQ ACCORDION */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="space-y-3"
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? 'border-[#438FCB] shadow-[0_8px_25px_rgba(67,143,203,0.10)]'
                      : 'border-[#DCE8F1] hover:border-[#A9CDE8]'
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
                    <div className="flex items-center gap-4">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isOpen
                            ? 'bg-[#438FCB] text-white'
                            : 'bg-[#EAF6FF] text-[#438FCB]'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span
                        className={`text-sm font-semibold leading-6 md:text-base ${
                          isOpen
                            ? 'text-[#287DB9]'
                            : 'text-[#173653]'
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? 'rotate-180 bg-[#438FCB] text-white'
                          : 'bg-[#EAF6FF] text-[#438FCB]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus size={17} />
                      ) : (
                        <Plus size={17} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: 'easeInOut',
                        }}
                        className="overflow-hidden"
                      >
                        <div className="ml-[4.25rem] border-t border-[#EDF2F7] px-5 py-5 pl-0 md:mr-6">
                          <p className="text-sm leading-7 text-[#71869A]">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
