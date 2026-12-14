```tsx
import { Phone, ArrowRight } from 'lucide-react';
import { site } from '@/data/site';

const services = [
  'Cuci AC',
  'Service AC',
  'Pasang AC',
  'Bongkar AC',
  'Relokasi Outdoor AC',
  'Relokasi Indoor AC',
  'Perbaikan AC Tidak Dingin',
  'Perbaikan AC Mati',
  'Perbaikan AC Bocor',
  'Isi Freon AC',
  'Tambah Freon AC',
  'Perawatan AC',
];

export function Footer() {
  return (
    <footer className="bg-[#173D70] text-white">
      <div className="container-editorial mx-auto px-5 py-14 md:py-16">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">

          {/* INFORMASI PERUSAHAAN */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <img
                src="/logo.png"
                alt="Fajar Jaya Service"
                className="h-12 w-auto object-contain"
              />

              <h3 className="text-lg font-extrabold tracking-wide">
                FAJAR JAYA SERVICE
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-blue-100">
              FAJAR JAYA SERVICE melayani jasa service, cuci, perawatan,
              pemasangan, dan perbaikan AC dengan tenaga profesional.
              Kami mengutamakan kualitas pekerjaan, pelayanan terbaik,
              serta kepuasan pelanggan.
            </p>

            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#8CCFFF]">
                Hubungi Kami
              </p>

              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#8CCFFF]"
              >
                <Phone size={16} />
                {site.phone}
              </a>
            </div>
          </div>

          {/* DAFTAR LAYANAN */}
          <div>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-[0.2em] text-white">
              Layanan Kami
            </h3>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
              {services.map((service) => (
                <a
                  key={service}
                  href="#layanan"
                  className="group flex items-center gap-2 text-sm text-blue-100 transition-colors hover:text-[#8CCFFF]"
                >
                  <ArrowRight
                    size={14}
                    className="shrink-0 text-[#64B8F2] transition-transform group-hover:translate-x-1"
                  />
                  {service}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-12 border-t border-white/15 pt-6 text-center">
          <p className="text-xs text-blue-100">
            © {new Date().getFullYear()} FAJAR JAYA SERVICE. All Rights Reserved.
          </p>

          <p className="mt-3 text-xs font-semibold text-white">
            By ExE Web
          </p>
        </div>

      </div>
    </footer>
  );
}
```
