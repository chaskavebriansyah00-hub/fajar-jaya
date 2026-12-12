
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { fadeUp, viewportOnce } from '@/utils/animations';

const galleryImages = [
  { id: 1, src: '/g-1.jpg' },
  { id: 2, src: '/g-2.jpg' },
  { id: 3, src: '/g-3.jpg' },
  { id: 4, src: '/g-4.jpg' },
  { id: 5, src: '/g-5.jpg' },
  { id: 6, src: '/g-6.jpg' },
  { id: 7, src: '/g-7.jpg' },
  { id: 8, src: '/g-8.jpg' },
  { id: 9, src: '/g-9.jpg' },
];

const repeatedImages = [...galleryImages, ...galleryImages];

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = () => setLightboxIndex(null);

  const navigate = (dir: 1 | -1) => {
    setLightboxIndex((prev) => {
      if (prev === null) return prev;

      const next = prev + dir;

      if (next < 0) return galleryImages.length - 1;
      if (next >= galleryImages.length) return 0;

      return next;
    });
  };

  const currentImage =
    lightboxIndex !== null ? galleryImages[lightboxIndex] : null;

  return (
    <section id="galeri" className="overflow-hidden bg-cream py-16 md:py-24">
      <div className="container-editorial">
        {/* Gallery Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex items-center gap-3"
        >
          <span className="h-px w-10 bg-bronze" />
          <span className="editorial-label">Galeri</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-4 text-2xl font-semibold text-[#173653] md:text-3xl"
        >
          Dokumentasi Pekerjaan Kami
        </motion.h2>
      </div>

      {/* Auto Sliding Gallery */}
      <div className="gallery-slider mt-8 w-full overflow-hidden">
        <div className="gallery-track flex w-max items-center gap-5 px-3">
          {repeatedImages.map((img, index) => {
            const originalIndex = index % galleryImages.length;

            return (
              <button
                key={`${img.id}-${index}`}
                type="button"
                onClick={() => setLightboxIndex(originalIndex)}
                className="gallery-item group relative h-[210px] w-[280px] shrink-0 overflow-hidden rounded-modern-lg bg-white shadow-sm sm:h-[250px] sm:w-[340px] lg:h-[280px] lg:w-[380px]"
                aria-label={`Lihat foto galeri ${img.id}`}
              >
                <img
                  src={img.src}
                  alt={`Dokumentasi pekerjaan ${img.id}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                <span className="absolute inset-0 flex items-center justify-center bg-[#173653]/0 transition-colors duration-300 group-hover:bg-[#173653]/30">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {currentImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-[#102D43]/95 p-4 md:p-10"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau foto galeri"
          >
            {/* Close */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-[#D9AE36]"
              aria-label="Tutup"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Previous */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center text-white transition-colors hover:text-[#D9AE36] md:left-6"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="h-7 w-7" />
            </button>

            {/* Full Image */}
            <motion.div
              key={currentImage.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex w-full max-w-5xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentImage.src}
                alt={`Foto galeri ${currentImage.id}`}
                className="max-h-[85vh] max-w-full rounded-lg object-contain"
              />
            </motion.div>

            {/* Next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center text-white transition-colors hover:text-[#D9AE36] md:right-6"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="h-7 w-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slider Animation */}
      <style>{`
        .gallery-track {
          animation: gallerySlide 45s linear infinite;
          will-change: transform;
        }

        .gallery-slider:hover .gallery-track {
          animation-play-state: paused;
        }

        @keyframes gallerySlide {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gallery-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
