
import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { motion } from 'framer-motion';

const faqs = [
  {
    question: 'Apakah PERATAMA JAYA TEKNIK melayani service AC ke rumah?',
    answer:
      'Ya, kami melayani panggilan service AC ke rumah, apartemen, kantor, toko, dan bangunan komersial. Silakan hubungi kami untuk mengatur jadwal kunjungan teknisi.',
  },
  {
    question: 'Apa saja jenis layanan AC yang tersedia?',
    answer:
      'Kami melayani cuci AC, service dan perbaikan AC, pengecekan kondisi AC, perawatan AC, pengisian dan penambahan freon, serta jasa bongkar dan pasang AC.',
  },
  {
    question: 'AC saya tidak dingin, apakah bisa diperbaiki?',
    answer:
      'Tentu. Teknisi kami dapat melakukan pengecekan untuk mengetahui penyebab AC tidak dingin, seperti masalah freon, kebocoran, kompresor, komponen elektronik, atau gangguan lainnya.',
  },
  {
    question: 'Apakah melayani semua merek dan jenis AC?',
    answer:
      'Kami melayani berbagai merek AC seperti Daikin, Panasonic, LG, Samsung, Sharp, Mitsubishi Electric, Gree, dan merek lainnya. Jenis AC yang ditangani meliputi AC Split, Inverter, Cassette, dan Standing.',
  },
  {
    question: 'Berapa biaya service dan perbaikan AC?',
    answer:
      'Biaya pengerjaan menyesuaikan jenis layanan, kapasitas AC, dan kondisi kerusakan. Anda dapat melihat daftar harga pada bagian Harga Layanan atau menghubungi kami untuk konsultasi.',
  },
  {
    question: 'Apakah tersedia garansi untuk pekerjaan service AC?',
    answer:
      'Garansi tersedia sesuai jenis pekerjaan dan ketentuan yang berlaku. Detail garansi akan diinformasikan oleh teknisi sebelum pekerjaan dilakukan.',
  },
  {
    question: 'Apakah melayani wilayah Jabodetabek?',
    answer:
      'Ya, PERATAMA JAYA TEKNIK melayani wilayah Jakarta, Bogor, Depok, Tangerang, dan Bekasi. Silakan hubungi kami untuk memastikan jadwal layanan di lokasi Anda.',
  },
  {
    question: 'Bisakah konsultasi sebelum teknisi datang?',
    answer:
      'Tentu. Anda dapat menghubungi kami melalui WhatsApp dan menjelaskan keluhan AC Anda. Jika memungkinkan, sertakan foto atau video kondisi AC agar kami dapat memberikan informasi awal.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-[#EAF6FF] py-20 md:py-28"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Header FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-md"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-7 bg-[#398FC5]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#398FC5]">
                FAQ
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight text-[#173653] md:text-4xl">
              Pertanyaan yang
              <br />
              Sering Diajukan.
            </h2>

            <p className="mt-5 text-sm leading-6 text-[#71869A]">
              Temukan jawaban atas pertanyaan seputar layanan service,
              perawatan, perbaikan, serta bongkar pasang AC kami.
              Untuk informasi lebih lanjut, silakan hubungi kami melalui
              WhatsApp.
            </p>
          </motion.div>

          {/* Daftar FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-full"
          >
            <div className="divide-y divide-[#D6E5EF] border-y border-[#D6E5EF]">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                  <div key={faq.question} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenIndex(isOpen ? -1 : index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 py-4 text-left"
                    >
                      <span
                        className={`text-sm font-medium leading-6 transition-colors duration-200 ${
                          isOpen
                            ? 'text-[#398FC5]'
                            : 'text-[#173653] hover:text-[#398FC5]'
                        }`}
                      >
                        {faq.question}
                      </span>

                      <span className="shrink-0 text-[#8295A5]">
                        {isOpen ? (
                          <X size={16} strokeWidth={1.5} />
                        ) : (
                          <Plus size={16} strokeWidth={1.5} />
                        )}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-2xl pb-5 pr-8 text-[13px] leading-6 text-[#71869A]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
