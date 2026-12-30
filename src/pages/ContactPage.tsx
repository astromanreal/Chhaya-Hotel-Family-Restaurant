import { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { BUSINESS } from '../data/restaurantData';
import { SatelliteMap } from '../components/SatelliteMap';

interface FormData {
  name: string;
  phone: string;
  guests: string;
  date: string;
  message: string;
}

export function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    guests: '4',
    date: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your name so we can reserve your inquiry.');
      return;
    }
    const cleanedPhone = form.phone.replace(/\D/g, '');
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!form.date) {
      setError('Please choose your preferred date.');
      return;
    }
    setSubmitted(true);
  };

  const whatsappInquiryUrl = () => {
    const text = [
      `Hello ${BUSINESS.name},`,
      `Name: ${form.name || 'Guest'}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Guests: ${form.guests}`,
      `Date: ${form.date || 'Flexible'}`,
      form.message ? `Message: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/919693144192?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="bg-[#F2EEE4] dark:bg-[#151F19] border-b border-[#E3DDD0] dark:border-[#26362C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-2">
            Reservations &amp; Directions
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#1B3B2B] dark:text-[#F3EFE6]">
            Contact &amp; Location
          </h1>
          <p className="text-base text-[#4B544D] dark:text-[#B4BEB6] mt-3 max-w-2xl leading-relaxed">
            Call us directly for immediate table or room availability, send a quick booking inquiry below, or navigate straight to our exact coordinates in {BUSINESS.locality}.
          </p>
        </div>
      </section>

      {/* Contact Card + Booking Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
                Reach {BUSINESS.shortName}
              </h2>
              <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1.5">
                {BUSINESS.name} · {BUSINESS.category}
              </p>
            </div>

            <div className="space-y-5 pt-2 border-t border-[#EFEADF] dark:border-[#223128]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8F6822] dark:text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#6B746D] dark:text-[#98A49B]">
                    Address
                  </p>
                  <p className="text-base font-medium text-[#1F2421] dark:text-[#F3EFE6] mt-0.5">
                    {BUSINESS.address}
                  </p>
                  <p className="text-xs text-[#525B54] dark:text-[#A6B0A8] mt-1 tabular-nums">
                    Coordinates: {BUSINESS.coordinates.label}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#8F6822] dark:text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#6B746D] dark:text-[#98A49B]">
                    Phone (Click to call)
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-base font-semibold text-[#1B3B2B] dark:text-[#E2C67F] hover:underline mt-0.5 inline-block tabular-nums"
                  >
                    {BUSINESS.phoneLocalDisplay} ({BUSINESS.phoneDisplay})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8F6822] dark:text-[#D4AF5A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#6B746D] dark:text-[#98A49B]">
                    Hours
                  </p>
                  <p className="text-sm text-[#3F4841] dark:text-[#C8D2CA] mt-0.5">
                    {BUSINESS.hoursPlaceholder}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg border border-[#1B3B2B]/30 dark:border-[#D4AF5A]/45 bg-[#FAF8F3] dark:bg-[#1A261F] text-[#1B3B2B] dark:text-[#E2C67F] hover:bg-[#EFEADF] dark:hover:bg-[#233329] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Table / Room Booking & Inquiry Form */}
          <div className="lg:col-span-7 rounded-xl border border-[#E3DDD0] dark:border-[#26362C] bg-white dark:bg-[#151F19] p-6 sm:p-8">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
              Table &amp; Room Inquiry
            </h2>
            <p className="text-sm text-[#525B54] dark:text-[#A6B0A8] mt-1.5">
              Share your visit details below. For same-day reservations, please call us directly.
            </p>

            {submitted ? (
              <div className="mt-6 p-6 rounded-xl border border-[#CFE0D4] dark:border-[#2E4A37] bg-[#F2F7F3] dark:bg-[#18271E] space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1F7A3E] dark:text-[#4ADE80] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
                      Inquiry Ready for {form.name}
                    </h3>
                    <p className="text-sm text-[#435046] dark:text-[#B9C6BC] mt-1 leading-relaxed">
                      Thank you! To confirm your request for {form.guests} {Number(form.guests) === 1 ? 'guest' : 'guests'} on {form.date}, please send these details via WhatsApp or call us at {BUSINESS.phoneDisplay}.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappInquiryUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', phone: '', guests: '4', date: '', message: '' });
                    }}
                    className="h-11 px-4 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] text-sm font-medium text-[#1F2421] dark:text-[#F3EFE6] cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#2C352E] dark:text-[#DDE4DE] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g., Ramesh Kumar"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-[#FAF8F3] dark:bg-[#0E1511] text-[#1F2421] dark:text-[#F3EFE6] placeholder:text-[#868F88] dark:placeholder:text-[#667369] text-sm focus:outline-none focus:border-[#1B3B2B] dark:focus:border-[#D4AF5A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#2C352E] dark:text-[#DDE4DE] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g., 98765 43210"
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-[#FAF8F3] dark:bg-[#0E1511] text-[#1F2421] dark:text-[#F3EFE6] placeholder:text-[#868F88] dark:placeholder:text-[#667369] text-sm tabular-nums focus:outline-none focus:border-[#1B3B2B] dark:focus:border-[#D4AF5A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-guests"
                      className="block text-sm font-medium text-[#2C352E] dark:text-[#DDE4DE] mb-1.5"
                    >
                      Number of Guests
                    </label>
                    <select
                      id="contact-guests"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-[#FAF8F3] dark:bg-[#0E1511] text-[#1F2421] dark:text-[#F3EFE6] text-sm focus:outline-none focus:border-[#1B3B2B] dark:focus:border-[#D4AF5A]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="4">3–4 Guests (Family Table)</option>
                      <option value="6">5–6 Guests</option>
                      <option value="10">7–10 Guests (Group)</option>
                      <option value="15+">15+ Guests (Family Event)</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-sm font-medium text-[#2C352E] dark:text-[#DDE4DE] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={handleChange}
                      className="w-full h-11 px-3.5 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-[#FAF8F3] dark:bg-[#0E1511] text-[#1F2421] dark:text-[#F3EFE6] text-sm focus:outline-none focus:border-[#1B3B2B] dark:focus:border-[#D4AF5A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#2C352E] dark:text-[#DDE4DE] mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Let us know if you need a family room, meal pre-order, or parking for a larger vehicle."
                    className="w-full p-3.5 rounded-lg border border-[#D8D0C0] dark:border-[#2C3F34] bg-[#FAF8F3] dark:bg-[#0E1511] text-[#1F2421] dark:text-[#F3EFE6] placeholder:text-[#868F88] dark:placeholder:text-[#667369] text-sm resize-y focus:outline-none focus:border-[#1B3B2B] dark:focus:border-[#D4AF5A]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#9B2C2C] dark:text-[#FCA5A5]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-lg bg-[#1B3B2B] dark:bg-[#D4AF5A] text-[#FAF8F3] dark:text-[#0E1511] hover:bg-[#234B37] dark:hover:bg-[#E2C67F] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Submit Inquiry
                  </button>
                  <span className="text-xs text-[#6B746D] dark:text-[#98A49B]">
                    Or call {BUSINESS.phoneDisplay} for instant confirmation
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Large Embedded Satellite Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-medium text-[#8F6822] dark:text-[#D4AF5A] mb-1">
              Satellite Location Map
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B3B2B] dark:text-[#F3EFE6]">
              Zoomed Directly to {BUSINESS.locality}
            </h2>
          </div>
          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] dark:text-[#E2C67F] hover:text-[#8F6822] dark:hover:text-[#F3DFAA] transition-colors whitespace-nowrap"
          >
            <span>Open Directions in Google Maps</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <SatelliteMap heightClass="h-[420px] sm:h-[520px]" />
      </section>
    </div>
  );
}
