
import {
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import { trackWhatsAppConversion } from '@/utils/whatsapp';

const phoneNumber = '081586191177';
const whatsappNumber = '6281586191177';

const whatsappMessage = encodeURIComponent(
  'Halo Admin, saya ingin berkonsultasi mengenai layanan AC.'
);

const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

const serviceAreas = [
  {
    region: 'DKI Jakarta',
    locations: [
      'Jakarta Selatan',
      'Jakarta Timur',
      'Jakarta Barat',
      'Jakarta Utara',
      'Jakarta Pusat',
    ],
  },
  {
    region: 'Banten',
    locations: [
      'Tangerang Selatan',
      'Kota Tangerang',
      'Kabupaten Tangerang',
    ],
  },
  {
    region: 'Jawa Barat',
    locations: [
      'Bekasi',
      'Depok',
      'Bogor',
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#173F5C] text-white">

      <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-14">

        {/* IDENTITAS PERUSAHAAN */}
        <div className="flex flex-col items-center text-center">

          <h2 className="text-lg font-extrabold tracking-wide text-white md:text-xl">
            FAJAR JAYA SERVICE
          </h2>

          <p className="mt-3 max-w-md text-xs leading-6 text-blue-100/80">
            Melayani kebutuhan service AC dengan teknisi profesional,
            pelayanan terpercaya, dan pengerjaan yang teliti.
          </p>

          <div className="mt-4 h-[3px] w-10 bg-[#E8B936]" />

        </div>

        {/* GARIS PEMISAH */}
        <div className="my-6 border-t border-white/20" />

        {/* AREA LAYANAN */}
        <div>

          <h3 className="mb-8 text-center text-xs font-extrabold tracking-[0.2em] text-white">
            AREA LAYANAN
          </h3>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-8">

            {serviceAreas.map((area) => (
              <div key={area.region}>

                <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                  <MapPin
                    size={15}
                    className="shrink-0 fill-[#E64B35] text-[#E64B35]"
                  />
                  {area.region}
                </h4>

                <ul className="space-y-2 pl-1">

                  {area.locations.map((location) => (
                    <li
                      key={location}
                      className="flex items-start gap-2 text-xs leading-5 text-blue-100/85"
                    >
                      <span className="mt-0.5 text-[#E64B6A]">›</span>
                      <span>Service AC {location}</span>
                    </li>
                  ))}

                </ul>

              </div>
            ))}

          </div>

        </div>

        {/* GARIS PEMISAH */}
        <div className="my-8 border-t border-white/20" />

        {/* INFORMASI KONTAK */}
        <div>

          <h3 className="mb-5 flex items-center gap-2 text-xs font-extrabold tracking-wide text-white">
            <Phone size={15} className="text-[#E64B6A]" />
            HUBUNGI KAMI
          </h3>

          <div className="space-y-4">

            <div>
              <p className="mb-1 flex items-center gap-2 text-[11px] font-bold text-blue-100/80">
                <Phone size={13} className="text-[#E64B6A]" />
                TELEPON
              </p>

              <a
                href={`tel:${phoneNumber}`}
                className="pl-5 text-xs text-white transition-colors hover:text-[#E8B936]"
              >
                {phoneNumber}
              </a>
            </div>

            <div>
              <p className="mb-1 flex items-center gap-2 text-[11px] font-bold text-blue-100/80">
                <MapPin size={13} className="text-[#E64B6A]" />
                WILAYAH LAYANAN
              </p>

              <p className="pl-5 text-xs text-white">
                Jabodetabek
              </p>
            </div>

            <div>
              <p className="mb-1 flex items-center gap-2 text-[11px] font-bold text-blue-100/80">
                <Clock size={13} className="text-[#E64B6A]" />
                PELAYANAN
              </p>

              <p className="pl-5 text-xs text-white">
                Siap melayani kebutuhan AC Anda
              </p>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppConversion()}
              className="mt-2 inline-flex items-center gap-2 rounded-md bg-[#438FCB] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#327FB9]"
            >
              Hubungi WhatsApp
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-7 border-t border-white/20 pt-6">

          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

            <p className="text-[11px] text-blue-100/70">
              © {new Date().getFullYear()} FAJAR JAYA SERVICE.
              All Rights Reserved.
            </p>

            <p className="text-[11px] font-semibold text-blue-100">
              By Fajar Jaya Service
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
}
