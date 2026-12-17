
import {
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { trackWhatsAppConversion } from '@/utils/whatsapp';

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

const phoneNumber = '081586191177';
const whatsappNumber = '6281586191177';

const whatsappMessage = encodeURIComponent(
  'Halo Fajar Jaya Service, saya ingin berkonsultasi mengenai layanan AC.'
);

const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

export default function Footer() {
  return (
    <footer className="bg-[#173F5C] text-white">

      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">

        <div className="grid gap-12 lg:grid-cols-12">

          {/* INFORMASI PERUSAHAAN */}
          <div className="lg:col-span-4">

            <div className="mb-6 flex items-center gap-3">

              <img
                src="/logo-logo-web.png"
                alt="Fajar Jaya Service"
                className="h-12 w-auto max-w-[150px] object-contain"
              />

              <span className="text-sm font-bold tracking-wide">
                FAJAR JAYA SERVICE
              </span>

            </div>

            <p className="max-w-sm text-sm leading-7 text-blue-100/80">
              Fajar Jaya Service melayani jasa cuci, service,
              perawatan, pemasangan, dan perbaikan AC dengan
              tenaga teknisi profesional. Kami mengutamakan
              kualitas pengerjaan dan kepuasan pelanggan.
            </p>

            <div className="mt-6 space-y-4">

              <a
                href={`tel:${phoneNumber}`}
                className="flex items-center gap-3 text-sm text-blue-100 transition-colors hover:text-white"
              >
                <Phone size={17} className="text-[#72BCEB]" />
                {phoneNumber}
              </a>

              <div className="flex items-center gap-3 text-sm text-blue-100">
                <MapPin size={17} className="text-[#72BCEB]" />
                Melayani wilayah Jabodetabek
              </div>

              <div className="flex items-center gap-3 text-sm text-blue-100">
                <Clock size={17} className="text-[#72BCEB]" />
                Siap melayani kebutuhan AC Anda
              </div>

            </div>
          </div>

          {/* DAFTAR LAYANAN */}
          <div className="lg:col-span-8">

            <h3 className="mb-6 text-sm font-extrabold tracking-[0.18em]">
              LAYANAN KAMI
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">

              {services.map((service) => (
                <a
                  key={service}
                  href="#harga"
                  className="group flex items-center gap-2 text-sm text-blue-100/85 transition-colors hover:text-white"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#72BCEB]" />
                  <span>{service}</span>
                </a>
              ))}

            </div>

            {/* CTA */}
            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">

              <h4 className="text-sm font-bold text-white">
                Butuh Bantuan Service AC?
              </h4>

              <p className="mt-2 text-xs leading-6 text-blue-100/75">
                Konsultasikan masalah AC Anda bersama tim
                Fajar Jaya Service.
              </p>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppConversion()}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#438FCB] px-5 py-3 text-xs font-bold text-white transition-all hover:bg-[#327FB9] hover:shadow-lg"
              >
                Hubungi Kami
                <ArrowUpRight size={15} />
              </a>

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 border-t border-white/15 pt-6">

          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

            <p className="text-xs text-blue-100/70">
              © {new Date().getFullYear()} FAJAR JAYA SERVICE.
              All Rights Reserved.
            </p>

            <p className="text-xs font-semibold text-blue-100">
              By ExE Web
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}
