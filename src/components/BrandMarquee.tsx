
const brands = [
  { name: 'Daikin', image: '/daikin.png' },
  { name: 'Panasonic', image: '/panasonic.png' },
  { name: 'Samsung', image: '/samsung.png' },
  { name: 'LG', image: '/lg.png' },
  { name: 'Sharp', image: '/sharp.png' },
  { name: 'Mitsubishi Electric', image: '/mitsubishi.png' },
  { name: 'Gree', image: '/gree.png' },
];

export default function BrandMarquee() {
  const repeatedBrands = [...brands, ...brands];

  return (
    <section className="w-full overflow-hidden bg-white py-6 md:py-9">
      <div className="mx-auto mb-5 px-4 text-center">
        <p className="text-xs font-bold tracking-[0.22em] text-blue-700 md:text-sm">
          BRAND PENDUKUNG
        </p>

        <h2 className="mt-2 text-lg font-extrabold text-slate-900 md:text-2xl">
          Berbagai Merek AC yang Kami Tangani
        </h2>
      </div>

      <div className="w-full overflow-hidden">
        <div className="brand-marquee-track flex w-max items-center">
          {repeatedBrands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="flex h-16 w-32 shrink-0 items-center justify-center px-4 md:h-20 md:w-44"
            >
              <img
                src={brand.image}
                alt={`Logo ${brand.name}`}
                className="max-h-11 max-w-full object-contain mix-blend-multiply md:max-h-14"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .brand-marquee-track {
          animation: brandMarquee 28s linear infinite;
        }

        .brand-marquee-track:hover {
          animation-play-state: paused;
        }

        @keyframes brandMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
