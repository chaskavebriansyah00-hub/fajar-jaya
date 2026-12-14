
import {
  Phone,
  ArrowUpRight,
  MapPin,
  Clock,
} from 'lucide-react';

const businessName = 'FAJAR JAYA SERVICE';
const phoneNumber = '085882332264';
const whatsappNumber = '6285882332264';

const services = [
  'Cuci AC',
  'Service AC',
  'Pasang AC',
  'Bongkar AC',
  'Relokasi Outdoor AC',
  'Relokasi Indoor AC',
  'AC Tidak Dingin',
  'AC Mati',
  'AC Bocor',
  'Tambah Freon AC',
  'Isi Ulang Freon AC',
  'Perawatan AC',
];

export default function Footer() {
  const whatsappMessage = encodeURIComponent(
    'Halo Fajar Jaya Service, saya ingin konsultasi layanan AC.'
  );

  return (
    <footer className="bg-[#173F5F] text-white">

      {/* Footer utama */}
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Identitas perusahaan */}
          <div>
            <a
              href="#beranda"
              className="mb-6 inline-flex items-center gap-3"
            >
              <img
                src="/logo.png"
                alt="Fajar Jaya Service"
                className="h-14 w-auto max-w-[190px] object-contain"
              />

              <span className="text-sm font-extrabold tracking-wide">
                FAJAR JAYA SERVICE
              </span>
            </a>

            <p className="max-w-sm text-sm leading-7 text-blue-100/80">
              Fajar Jaya Service melayani jasa cuci, service,
              perawatan, pemasangan, dan perbaikan AC dengan
              tenaga teknisi profesional. Kami mengutamakan
              kualitas pengerjaan dan kepuasan pelanggan.
            </p>

            <div className="mt-6 space-y-4">

              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-3 text-sm text-blue-100 transition hover:text-white"
              >
                <Phone size={17} className="text-[#65B8EC]" />
                {phoneNumber}
              </a>

              <div className="flex items-center gap-3 text-sm text-blue-100">
                <MapPin size={17} className="text-[#65B8EC]" />
                Melayani wilayah Jabodetabek
              </div>

              <div className="flex items-center gap-3 text-sm text-blue-100">
                <Clock size={17} className="text-[#65B8EC]" />
                Siap melayani kebutuhan AC Anda
              </div>

            </div>
          </div>

          {/* Layanan kami */}
          <div className="lg:col-span-2">

            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-[0.2em] text-white">
              Layanan Kami
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">

              {services.map((service) => (
                <a
                  key={service}
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                    `Halo Fajar Jaya Service, saya ingin memesan ${service}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-sm text-blue-100/80 transition hover:text-white"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65B8EC] transition group-hover:scale-150" />

                  <span>{service}</span>

                  <ArrowUpRight
                    size={13}
                    className="shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}

            </div>

            {/* CTA */}
            <div className="mt-9 rounded-xl border border-white/10 bg-white/5 p-5">

              <h4 className="text-base font-bold text-white">
                Butuh Bantuan Service AC?
              </h4>

              <p className="mt-2 text-sm leading-6 text-blue-100/70">
                Konsultasikan masalah AC Anda bersama tim
                Fajar Jaya Service.
              </p>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#429DD5] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#328BC2]"
              >
                Hubungi Kami
                <ArrowUpRight size={16} />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-white/15 pt-7">

          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">

            <p className="text-xs text-blue-100/70">
              © {new Date().getFullYear()} {businessName}.
              All Rights Reserved.
            </p>

            <p className="text-xs font-semibold text-white">
              By ExE Web
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}
