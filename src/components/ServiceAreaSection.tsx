
import { Check, MapPin } from 'lucide-react';

const serviceAreas = [
  {
    name: 'DKI Jakarta',
    locations: [
      'Jakarta Pusat',
      'Jakarta Utara',
      'Jakarta Barat',
      'Jakarta Selatan',
      'Jakarta Timur',
    ],
  },
  {
    name: 'Bogor',
    locations: ['Kota Bogor', 'Kabupaten Bogor'],
  },
  {
    name: 'Depok',
    locations: ['Seluruh wilayah Kota Depok'],
  },
  {
    name: 'Tangerang',
    locations: [
      'Kota Tangerang',
      'Tangerang Selatan',
      'Kabupaten Tangerang',
    ],
  },
  {
    name: 'Bekasi',
    locations: ['Kota Bekasi', 'Kabupaten Bekasi'],
  },
];

export default function ServiceAreaSection() {
  return (
    <section
      id="area-layanan"
      className="relative overflow-hidden bg-[#EAF6FD] px-5 py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#4195C5]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#4195C5]">
              Area Layanan
            </span>
            <span className="h-px w-7 bg-[#4195C5]" />
          </div>

          <h2 className="text-2xl font-bold leading-tight text-[#173653] md:text-4xl">
            Jangkauan Layanan Jabodetabek
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#71869A] md:text-base">
            PERATAMA JAYA TEKNIK melayani jasa service, perawatan,
            perbaikan, serta bongkar pasang AC di seluruh wilayah
            Jabodetabek.
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-2xl border border-[#DFEAF1] bg-white p-5 shadow-[0_8px_30px_rgba(23,54,83,0.07)] sm:p-8 md:p-10">
          {/* Card Header */}
          <div className="mb-7 flex items-center gap-4 border-b border-[#EDF1F5] pb-6">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FD] text-[#4195C5]">
              <MapPin size={23} />
            </div>

            <div>
              <h3 className="text-base font-bold text-[#173653] md:text-lg">
                Wilayah Operasional Kami
              </h3>
              <p className="mt-1 text-xs text-[#8795A3]">
                Melayani seluruh area Jabodetabek
              </p>
            </div>
          </div>

          {/* Area Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <div
                key={area.name}
                className="rounded-xl border border-[#E8EEF3] bg-[#FAFCFE] p-5 transition-all duration-300 hover:border-[#A9D3E9] hover:shadow-[0_5px_18px_rgba(23,54,83,0.06)]"
              >
                <h4 className="mb-4 text-sm font-bold text-[#173653]">
                  {area.name}
                </h4>

                <ul className="space-y-3">
                  {area.locations.map((location) => (
                    <li
                      key={location}
                      className="flex items-start gap-2.5 text-xs leading-5 text-[#71869A]"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E6F5EC] text-[#36A269]">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span>{location}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Note */}
          <div className="mt-7 rounded-xl bg-[#EAF6FD] px-4 py-4 text-center">
            <p className="text-xs leading-6 text-[#55748D]">
              Butuh layanan service AC di wilayah Jabodetabek?
              <span className="font-semibold text-[#173653]">
                {' '}Hubungi tim PERATAMA JAYA TEKNIK.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
