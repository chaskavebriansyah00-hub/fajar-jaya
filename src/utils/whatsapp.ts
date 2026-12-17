
import { businessConfig } from '@/config/business';

const GOOGLE_ADS_SEND_TO = 'AW-18640937121/Mh-VCL7R2s4dEKHB2LhF';
const GOOGLE_ADS_CONVERSION_VALUE = 1.0;
const GOOGLE_ADS_CONVERSION_CURRENCY = 'IDR';

type GoogleTagWindow = Window & {
  gtag?: (
    command: 'event',
    eventName: 'conversion',
    parameters: {
      send_to: string;
      value: number;
      currency: string;
      event_callback?: () => void;
    }
  ) => void;
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${businessConfig.whatsappUrl}?text=${encoded}`;
}

export function trackWhatsAppConversion(): void {
  const googleWindow = window as GoogleTagWindow;

  if (typeof googleWindow.gtag !== 'function') {
    return;
  }

  let callbackCalled = false;

  const callback = () => {
    if (callbackCalled) return;
    callbackCalled = true;
  };

  googleWindow.gtag('event', 'conversion', {
    send_to: GOOGLE_ADS_SEND_TO,
    value: GOOGLE_ADS_CONVERSION_VALUE,
    currency: GOOGLE_ADS_CONVERSION_CURRENCY,
    event_callback: callback,
  });

  setTimeout(callback, 1500);
}

export function openWhatsApp(message: string): void {
  const url = buildWhatsAppUrl(message);

  // Buka WhatsApp di tab baru
  window.open(url, '_blank', 'noopener,noreferrer');

  // Catat konversi Google Ads
  trackWhatsAppConversion();
}

export function buildContactFormWhatsAppMessage(fields: {
  name: string;
  phone: string;
  service: string;
  location: string;
  complaint: string;
  message: string;
}): string {
  return (
    `Halo FAJAR JAYA SERVICE,\n\n` +
    `Saya ingin mengajukan konsultasi service.\n\n` +
    `Nama: ${fields.name}\n` +
    `Nomor Telepon: ${fields.phone}\n` +
    `Layanan: ${fields.service}\n` +
    `Lokasi: ${fields.location}\n` +
    `Keluhan: ${fields.complaint}\n` +
    `Pesan Tambahan: ${fields.message}\n\n` +
    `Mohon informasi lebih lanjut. Terima kasih.`
  );
}

export function buildServicePriceWhatsAppMessage(fields: {
  name: string;
  category: string;
  priceLabel: string;
  priceUnit?: string;
}): string {
  const price = fields.priceUnit
    ? `${fields.priceLabel} ${fields.priceUnit}`
    : fields.priceLabel;

  return (
    `Halo FAJAR JAYA SERVICE,\n\n` +
    `Saya ingin bertanya mengenai layanan berikut:\n\n` +
    `Nama Layanan: ${fields.name}\n` +
    `Kategori: ${fields.category}\n` +
    `Harga: ${price}\n\n` +
    `Apakah layanan ini tersedia?\n` +
    `Mohon informasi lebih lanjut.\n\n` +
    `Terima kasih.`
  );
}

export function isValidIndonesianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-+.()]/g, '');
  return /^(0|62)\d{8,13}$/.test(cleaned);
}
