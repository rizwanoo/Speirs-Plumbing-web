import React, {useEffect, useRef, useState} from 'react';
import {AlertCircle, CheckCircle2, Instagram, MapPin, Phone, Upload, X} from 'lucide-react';
import {BorderlessCta} from '../components/BorderlessCta';
import {Lightbox} from '../components/Lightbox';
import {
  BRAND_ASSETS,
  BUSINESS_INFO,
  PORTFOLIO_GALLERY,
  type ProjectCategory,
} from '../data/speirsData';
import {useGsapPageAnimations} from '../utils/useGsapReveal';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Remodels',
  'New Construction',
  'Repairs',
];

const SERVICE_OPTIONS = [
  'Plumbing Repairs',
  'Plumbing Remodels',
  'New Construction',
  'Residential Plumbing',
  'Commercial Plumbing',
  'Water Heater / Boiler / Radiant Snowmelt',
  'Drain Cleaning / Sewer Camera / Backflow',
];

interface SelectedPhoto {
  file: File;
  previewUrl: string;
}

interface QuoteResult {
  ok: boolean;
  emailSent?: boolean;
  smtpConfigured?: boolean;
  referenceId?: string;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export const ContactPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(pageRef, []);

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Enquiry Form State
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [smtpConfigured, setSmtpConfigured] = useState<boolean>(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [serviceRequired, setServiceRequired] = useState(SERVICE_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Hidden spam field
  const [photos, setPhotos] = useState<SelectedPhoto[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitResult, setSubmitResult] = useState<QuoteResult | null>(null);

  const filteredPhotos =
    activeCategory === 'All'
      ? PORTFOLIO_GALLERY
      : PORTFOLIO_GALLERY.filter((p) => p.category === activeCategory);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/csrf-token')
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && data?.csrfToken) {
          setCsrfToken(data.csrfToken);
          setSmtpConfigured(Boolean(data.smtpConfigured));
        }
      })
      .catch(() => {
        // Handled on submit if missing
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(e.target.files || []);
    if (!chosen.length) return;
    const next = [...photos];
    for (const file of chosen) {
      if (next.length >= 5) break;
      if (!file.type.startsWith('image/')) continue;
      if (file.size > 5 * 1024 * 1024) {
        setFieldErrors((prev) => ({
          ...prev,
          photos: `${file.name} exceeds the 5 MB per-photo limit.`,
        }));
        continue;
      }
      next.push({file, previewUrl: URL.createObjectURL(file)});
    }
    setPhotos(next);
    e.target.value = '';
  };

  const removePhoto = (idx: number) => {
    setPhotos((prev) => {
      const target = prev[idx];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!/^[+\d()\s.-]{7,24}$/.test(phone.trim())) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (location.trim().length < 2) errs.location = 'Please enter your project city or address.';
    if (description.trim().length < 10) {
      errs.description = 'Please describe your plumbing project (at least 10 characters).';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    const clientErrs = validateClient();
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      let tokenToSend = csrfToken;
      if (!tokenToSend) {
        const tokenRes = await fetch('/api/csrf-token');
        const tokenData = await tokenRes.json();
        tokenToSend = tokenData.csrfToken || '';
        setCsrfToken(tokenToSend);
      }

      const formData = new FormData();
      formData.append('csrfToken', tokenToSend);
      formData.append('website', honeypot);
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('location', location.trim());
      formData.append('propertyType', propertyType);
      formData.append('serviceRequired', serviceRequired);
      formData.append('description', description.trim());
      photos.forEach((p) => formData.append('photos', p.file));

      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: {
          'x-csrf-token': tokenToSend,
        },
        body: formData,
      });

      const data: QuoteResult = await response.json();
      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitResult({
          ok: false,
          error: data.error || 'Unable to submit your enquiry right now.',
        });
      } else {
        setSubmitResult(data);
        setFullName('');
        setPhone('');
        setEmail('');
        setLocation('');
        setDescription('');
        photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
        setPhotos([]);
      }
    } catch {
      setSubmitResult({
        ok: false,
        error: `Network error submitting form. Please call ${BUSINESS_INFO.phoneDisplay} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef} className="pt-24 sm:pt-28">
      {/* SECTION 1: OUR WORK PORTFOLIO GALLERY (OPEN PHOTOGRAPHY — ZERO CARDS) */}
      <section id="our-work" className="bg-[#FAF8F2] py-16 lg:py-24 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#183B59]/12">
            <div data-hero-animate className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                Our Work · Northern Utah Projects
              </p>
              <h1 className="text-[clamp(2.35rem,4.5vw,4rem)] font-extrabold text-[#183B59] leading-[1.02] tracking-tight">
                Authentic Jobsite &amp; Finish Photography.
              </h1>
              <p className="text-base sm:text-lg text-[#2D3C49] leading-relaxed">
                Every photograph below documents real work completed by{' '}
                {BUSINESS_INFO.legalName} across residential homes, luxury remodels, new
                construction builds, and commercial sites. Click any image to view full-screen.
              </p>
            </div>

            {/* Interactive Category Filter Bar */}
            <div
              data-hero-animate
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`bg-transparent border-0 pb-1.5 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                      active
                        ? 'text-[#183B59] border-[#246DB0]'
                        : 'text-[#2D3C49]/65 border-transparent hover:text-[#183B59]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Borderless Photography Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredPhotos.map((photo, index) => (
              <figure key={photo.id} className="group">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="w-full block overflow-hidden bg-[#EEF1F3] border-0 p-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#29B9C8]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-[320px] sm:h-[360px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <figcaption className="mt-4 space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#246DB0]">
                    <span>{photo.category}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#183B59]">{photo.title}</h2>
                  <p className="text-sm text-[#2D3C49]/85 leading-relaxed">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT & KAYSVILLE HEADQUARTERS */}
      <section id="about" className="bg-[#EAF4F9] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div data-reveal className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#246DB0]">
                About {BUSINESS_INFO.legalName}
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
                Rooted in Kaysville since 1961. Serving Northern Utah.
              </h2>
              <p className="text-base text-[#2D3C49] leading-relaxed">
                Founded by {BUSINESS_INFO.founder} in {BUSINESS_INFO.foundedYear},{' '}
                {BUSINESS_INFO.legalName} operates from our Kaysville headquarters at{' '}
                {BUSINESS_INFO.streetAddress} with a fully stocked parts warehouse, excavation
                machinery, sewer cameras, and a dedicated fleet of service trucks.
              </p>

              <div className="pt-4 border-t border-[#183B59]/15 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#2D3C49]">
                <div className="space-y-2">
                  <p className="font-bold uppercase tracking-[0.08em] text-xs text-[#183B59]">
                    Headquarters &amp; Dispatch
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#C48657] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {BUSINESS_INFO.streetAddress}
                      <br />
                      {BUSINESS_INFO.cityStateZip}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#246DB0] shrink-0" aria-hidden="true" />
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="font-bold text-[#183B59] hover:text-[#246DB0]"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-[#C48657] shrink-0" aria-hidden="true" />
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#183B59] hover:text-[#246DB0]"
                    >
                      {BUSINESS_INFO.instagramHandle}
                    </a>
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-bold uppercase tracking-[0.08em] text-xs text-[#183B59]">
                    Hours of Operation
                  </p>
                  {BUSINESS_INFO.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-2">
                      <span>{h.day}</span>
                      <span className="font-medium tabular-nums text-[#183B59]">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div data-reveal>
                <img
                  src={BRAND_ASSETS.headquartersSign}
                  alt="Robert W. Speirs Plumbing headquarters sign in Kaysville, Utah"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-2.5 text-xs text-[#2D3C49]/80">
                  412 Market Street · Kaysville, UT 84037
                </p>
              </div>
              <div data-reveal className="sm:mt-10">
                <img
                  src={BRAND_ASSETS.yardCrewLoading}
                  alt="Speirs Plumbing crew loading PVC pipe onto service trucks at the Kaysville yard"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <p className="mt-2.5 text-xs text-[#2D3C49]/80">
                  Morning fleet dispatch &amp; warehouse staging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CONTACT & QUOTATION FORM */}
      <section id="quote-form" className="bg-white py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div data-reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C48657]">
                Request a Plumbing Quote
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-extrabold text-[#183B59] leading-[1.06] tracking-tight">
                Tell us about your home or commercial project.
              </h2>
              <p className="text-base text-[#2D3C49] leading-relaxed">
                Complete the project enquiry form with your location, scope, and optional jobsite
                photographs. For immediate emergency dispatch or to speak directly with our team,
                call{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-bold text-[#183B59] underline decoration-[#29B9C8] underline-offset-4"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                .
              </p>

              <div className="pt-4 border-t border-[#183B59]/15 space-y-4">
                <BorderlessCta
                  label={`CALL ${BUSINESS_INFO.phoneDisplay}`}
                  href={BUSINESS_INFO.phoneHref}
                  tone="navy"
                  size="md"
                />
                <div>
                  <BorderlessCta
                    label="FOLLOW @SPEIRS.PLUMBING ON INSTAGRAM"
                    href={BUSINESS_INFO.instagramUrl}
                    tone="royal"
                    size="sm"
                  />
                </div>
              </div>

              {!smtpConfigured && (
                <p className="text-xs text-[#2D3C49]/75 pt-2 leading-relaxed">
                  Note: Outbound SMTP email credentials are not configured on this server yet. The
                  form performs full validation and security verification, and displays direct
                  office phone instructions upon submission.
                </p>
              )}
            </div>

            <div data-reveal className="lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-[#FAF8F2] border-b-2 border-[#183B59]/25 focus:border-[#246DB0] px-4 py-3 text-base text-[#183B59] outline-none transition-colors"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                    >
                      Phone *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(801) 555-0100"
                      className="w-full bg-[#FAF8F2] border-b-2 border-[#183B59]/25 focus:border-[#246DB0] px-4 py-3 text-base text-[#183B59] outline-none transition-colors"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs text-red-700">{fieldErrors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-[#FAF8F2] border-b-2 border-[#183B59]/25 focus:border-[#246DB0] px-4 py-3 text-base text-[#183B59] outline-none transition-colors"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                    >
                      Project Location *
                    </label>
                    <input
                      id="location"
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="City or street address (e.g. Kaysville, UT)"
                      className="w-full bg-[#FAF8F2] border-b-2 border-[#183B59]/25 focus:border-[#246DB0] px-4 py-3 text-base text-[#183B59] outline-none transition-colors"
                    />
                    {fieldErrors.location && (
                      <p className="mt-1.5 text-xs text-red-700">{fieldErrors.location}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <span className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2">
                      Property Type *
                    </span>
                    <div className="flex gap-6 py-2.5">
                      {(['Residential', 'Commercial'] as const).map((typeOpt) => (
                        <label
                          key={typeOpt}
                          className="inline-flex items-center gap-2.5 text-sm font-medium text-[#183B59] cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="propertyType"
                            value={typeOpt}
                            checked={propertyType === typeOpt}
                            onChange={() => setPropertyType(typeOpt)}
                            className="accent-[#246DB0] w-4 h-4"
                          />
                          <span>{typeOpt}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="serviceRequired"
                      className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                    >
                      Service Required *
                    </label>
                    <select
                      id="serviceRequired"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full bg-[#FAF8F2] border-b-2 border-[#183B59]/25 focus:border-[#246DB0] px-4 py-3 text-base text-[#183B59] outline-none transition-colors"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the plumbing repair, remodel scope, or construction timeline..."
                    className="w-full bg-[#FAF8F2] border-b-2 border-[#183B59]/25 focus:border-[#246DB0] px-4 py-3 text-base text-[#183B59] outline-none transition-colors resize-y"
                  />
                  {fieldErrors.description && (
                    <p className="mt-1.5 text-xs text-red-700">{fieldErrors.description}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="photos"
                    className="block text-xs font-semibold tracking-[0.08em] uppercase text-[#183B59] mb-2"
                  >
                    Optional Project Photographs (Up to 5 images, max 5 MB each)
                  </label>
                  <label
                    htmlFor="photos"
                    className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#246DB0] hover:text-[#183B59] cursor-pointer py-2"
                  >
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>Attach project photos</span>
                  </label>
                  <input
                    id="photos"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                    onChange={handlePhotoSelect}
                    className="sr-only"
                  />
                  {fieldErrors.photos && (
                    <p className="mt-1 text-xs text-red-700">{fieldErrors.photos}</p>
                  )}

                  {photos.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-4">
                      {photos.map((p, idx) => (
                        <div key={p.previewUrl} className="relative w-24 h-24 bg-[#EEF1F3]">
                          <img
                            src={p.previewUrl}
                            alt={`Selected upload ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            aria-label={`Remove ${p.file.name}`}
                            className="absolute -top-2 -right-2 bg-[#183B59] text-white p-1 border-0 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {submitResult && (
                  <div
                    role="status"
                    className={`p-4 flex items-start gap-3 text-sm leading-relaxed ${
                      submitResult.ok
                        ? submitResult.emailSent
                          ? 'bg-[#EAF4F9] text-[#183B59]'
                          : 'bg-[#FAF8F2] text-[#183B59] border-b-2 border-[#C48657]'
                        : 'bg-red-50 text-red-900'
                    }`}
                  >
                    {submitResult.ok ? (
                      <CheckCircle2 className="w-5 h-5 text-[#246DB0] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-semibold">
                        {submitResult.ok
                          ? submitResult.emailSent
                            ? 'Enquiry Delivered'
                            : 'Enquiry Validated (SMTP Email Not Configured)'
                          : 'Submission Error'}
                      </p>
                      <p className="mt-1">{submitResult.message || submitResult.error}</p>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <BorderlessCta
                    type="submit"
                    disabled={submitting}
                    label={submitting ? 'SUBMITTING ENQUIRY...' : 'SUBMIT QUOTE ENQUIRY'}
                    tone="navy"
                    size="lg"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Lightbox
        photos={filteredPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
};
