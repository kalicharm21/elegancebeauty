import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Camera,
  Check,
  Clock,
  Copy,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  EDITORIAL_SERVICES,
  GALLERY_ITEMS,
  INSTAGRAM_IMAGES,
  SALON_IMAGES,
} from '../data/salonData';
import { EditorialServiceCard, GalleryItem } from '../types';
import { SafeImage } from '../components/SafeImage';
import { SalonIcon } from '../components/SalonIcon';

interface HomepageProps {
  openingHours: string;
  onNavigateBooking: (serviceName?: string) => void;
  onNavigateAdmin: () => void;
}

const WHATSAPP_SERVICES = [
  'Bridal Makeup',
  'Pre-Bridal Care',
  'Hair Treatments',
  'Hair Styling',
  'Hair Coloring',
  'Facials & Skincare',
  'Unisex Grooming',
];

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#bridal', label: 'Bridal' },
  { href: '#our-work', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const SERVICE_TO_SELECT_VALUE: Record<string, string> = {
  'Haircut & Styling': 'Hair Styling',
  'Haircuts & Styling': 'Hair Styling',
  'Hair Coloring': 'Hair Coloring',
  'Hair Coloring & Highlights': 'Hair Coloring',
  'Hair Treatments': 'Hair Treatments',
  'Bridal Makeup': 'Bridal Makeup',
  'Pre-Bridal Packages': 'Pre-Bridal Care',
  'Pre-Bridal Care': 'Pre-Bridal Care',
  'Facials & Skincare': 'Facials & Skincare',
  'Unisex Grooming': 'Unisex Grooming',
};

export function Homepage({ openingHours, onNavigateBooking, onNavigateAdmin }: HomepageProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bridalModalOpen, setBridalModalOpen] = useState(false);
  const [activeServiceDetail, setActiveServiceDetail] = useState<EditorialServiceCard | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // WhatsApp quick booking form state
  const [bookingName, setBookingName] = useState('');
  const [bookingService, setBookingService] = useState('Bridal Makeup');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('Morning (10:30 AM – 1:00 PM)');
  const [bookingNotes, setBookingNotes] = useState('');
  const [whatsappPreview, setWhatsappPreview] = useState<{ text: string; url: string } | null>(null);
  const [copiedKey, setCopiedKey] = useState<'main' | 'bridal' | null>(null);

  // Bridal enquiry modal state
  const [bridalName, setBridalName] = useState('');
  const [bridalDate, setBridalDate] = useState('');
  const [bridalNotes, setBridalNotes] = useState('');
  const [bridalPreview, setBridalPreview] = useState<{ text: string; url: string } | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setBridalModalOpen(false);
        setActiveServiceDetail(null);
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookServiceOnPage = (serviceName: string) => {
    const mapped = SERVICE_TO_SELECT_VALUE[serviceName] || 'Bridal Makeup';
    setBookingService(mapped);
    setActiveServiceDetail(null);
    const target = document.getElementById('book-appointment');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello The Elegance Makeover,',
      'I would like to book an appointment:',
      `• Name: ${bookingName.trim()}`,
      `• Service: ${bookingService}`,
      `• Preferred Date: ${bookingDate}`,
      `• Preferred Time: ${bookingTime}`,
      bookingNotes.trim() ? `• Notes: ${bookingNotes.trim()}` : null,
    ].filter(Boolean);
    const text = lines.join('\n');
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    setWhatsappPreview({ text, url });
  };

  const handleBridalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      'Hello The Elegance Makeover,',
      'I would like to enquire for a Bridal Consultation:',
      `• Name: ${bridalName.trim()}`,
      `• Event Date: ${bridalDate}`,
      bridalNotes.trim() ? `• Ceremonies & Preferences: ${bridalNotes.trim()}` : null,
    ].filter(Boolean);
    const text = lines.join('\n');
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    setBridalPreview({ text, url });
  };

  const copyMessage = async (text: string, target: 'main' | 'bridal') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(target);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0 bg-surface text-on-surface">
      {/* Transparent to Solid Editorial Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-surface text-on-surface border-b border-outline-variant'
            : 'bg-transparent text-on-primary'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 h-20 flex items-center justify-between gap-8">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="font-headline text-title-lg tracking-widest uppercase whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-muted-gold"
          >
            THE ELEGANCE MAKEOVER
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-label text-label-md uppercase tracking-widest hover:text-muted-gold transition-colors duration-180 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateBooking()}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary border border-muted-gold rounded-sm font-label text-label-md uppercase tracking-widest transition-colors duration-180 hover:bg-espresso-muted whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-gold"
            >
              Book Appointment
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-outline-variant bg-surface text-on-surface hover:bg-secondary transition-colors duration-180 cursor-pointer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 1. Architectural Salon Hero Section */}
        <section
          id="home"
          className="relative min-h-[76vh] md:min-h-[82vh] flex items-center justify-center bg-deep-espresso overflow-hidden"
        >
          <SafeImage
            src={SALON_IMAGES.heroSalon}
            alt="Luxury architectural interior of The Elegance Makeover unisex salon with illuminated mirrors and marble countertops"
            fallbackLabel="The Elegance Makeover Studio"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-deep-espresso/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-espresso/80 via-transparent to-deep-espresso/50" />

          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-12 lg:px-16 pt-28 pb-32 md:py-36 text-center flex flex-col items-center">
            <div className="max-w-3xl flex flex-col items-center gap-6">
              <p className="font-label text-label-sm uppercase tracking-[0.2em] text-champagne-beige">
                Unisex Salon · Agra
              </p>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                Where Beauty Meets Elegance.
              </h1>
              <p className="font-body text-body-lg text-warm-ivory max-w-2xl text-pretty">
                Discover the art of transformation with personalized beauty, hair and bridal experiences designed around you.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <a
                  href="#book-appointment"
                  onClick={(e) => handleNavClick(e, '#book-appointment')}
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-surface text-on-surface rounded-sm font-label text-label-lg uppercase tracking-widest transition-colors duration-180 hover:bg-secondary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface"
                >
                  Book Appointment
                </a>
                <a
                  href="#services"
                  onClick={(e) => handleNavClick(e, '#services')}
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent text-on-primary border border-warm-ivory rounded-sm font-label text-label-lg uppercase tracking-widest transition-colors duration-180 hover:bg-deep-espresso/60 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory"
                >
                  Explore Our Services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Floating Service Categories */}
        <section aria-label="Featured Service Categories" className="relative z-20 -mt-14 md:-mt-20 pb-8 md:pb-12">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  href: '#services',
                  icon: 'content_cut' as const,
                  title: 'Hair Styling',
                  desc: 'Professional styling designed to bring your hair goals to life.',
                },
                {
                  href: '#services',
                  icon: 'spa' as const,
                  title: 'Hair Treatments',
                  desc: 'Personalized haircare for healthier, smoother and more beautiful hair.',
                },
                {
                  href: '#bridal',
                  icon: 'auto_awesome' as const,
                  title: 'Bridal & Makeup',
                  desc: 'Beautifully crafted looks for your most special occasions.',
                },
              ].map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="group bg-surface/95 border border-outline-variant p-7 shadow-sm transition-transform duration-300 hover:-translate-y-1 flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <SalonIcon name={item.icon} className="w-6 h-6 text-accent-deep" />
                    <ArrowRight
                      className="w-4 h-4 text-espresso-subtle group-hover:text-on-surface transition-colors duration-180"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-headline text-title-lg text-on-surface">{item.title}</h2>
                  <p className="font-body text-body-md text-espresso-muted text-pretty">{item.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Introduction Section */}
        <section id="about" className="bg-surface py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                Elevate Your Beauty Experience
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Where Beauty Meets Elegance
              </h2>
              <div className="w-16 h-px bg-muted-gold" />
              <p className="font-body text-body-lg text-espresso-muted max-w-prose text-pretty">
                The Elegance Makeover is a serene, contemporary unisex beauty sanctuary crafted for both women and men. Every visit begins with an unhurried consultation—pairing clinical-grade hair and skin rituals with refined makeup artistry.
              </p>
              <p className="font-body text-body-md text-espresso-subtle max-w-prose text-pretty">
                Whether you are preparing for your wedding celebrations or stepping in for precision everyday grooming, our artists focus on natural balance, authentic products, and enduring comfort.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateBooking()}
                  className="inline-flex items-center gap-2 py-2 text-accent-deep border-b border-muted-gold font-label text-label-md uppercase tracking-widest transition-colors duration-180 hover:text-on-surface hover:border-primary cursor-pointer"
                >
                  <span>Schedule a Personal Visit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="border border-outline-variant p-3 bg-surface-warm">
                <div className="aspect-[3/4] overflow-hidden bg-surface-container">
                  <SafeImage
                    src={SALON_IMAGES.introSalon}
                    alt="Calm editorial interior of The Elegance Makeover unisex salon"
                    fallbackLabel="The Elegance Studio"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="pt-3 flex items-center justify-between gap-4">
                  <span className="font-body text-body-sm text-espresso-muted">
                    A calm, private studio space for women and men
                  </span>
                  <span className="font-mono text-mono-sm text-espresso-subtle">Unisex Studio</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* 4. Services Section (Asymmetric Editorial Photography Grid) */}
        <section id="services" className="bg-surface-warm py-16 md:py-24 border-y border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
              <div className="max-w-xl flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                  Our Services
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                  Discover Our Services
                </h2>
              </div>
              <p className="font-body text-body-md text-espresso-muted max-w-md text-pretty">
                Thoughtfully curated beauty experiences for every occasion.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {EDITORIAL_SERVICES.map((card) => (
                <article
                  key={card.id}
                  className={`${card.colSpan} bg-surface border border-outline-variant flex flex-col justify-between p-6 gap-5`}
                >
                  <div className="flex flex-col gap-4">
                    <div className={`${card.aspectClass} overflow-hidden bg-surface-container`}>
                      <SafeImage
                        src={card.imageUrl}
                        alt={card.imageAlt}
                        fallbackLabel={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <header className="flex flex-col gap-1">
                      <h3 className="font-headline text-title-lg text-on-surface">{card.title}</h3>
                      <p className="font-body text-body-md text-espresso-muted text-pretty">
                        {card.description}
                      </p>
                    </header>
                  </div>

                  <footer className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveServiceDetail(card)}
                      className="font-label text-label-md uppercase text-accent-deep border-b border-muted-gold py-1 hover:text-on-surface transition-colors duration-180 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Explore Service
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateBooking(card.bookingName)}
                      className="px-4 py-2 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors duration-180 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book This Service
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Dedicated Bridal Experience Section */}
        <section id="bridal" className="bg-surface py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="aspect-[3/4] overflow-hidden border border-outline-variant bg-surface-container">
                <SafeImage
                  src={SALON_IMAGES.bridalFeature}
                  alt="Luxury Indian bridal makeover portrait at The Elegance Makeover"
                  fallbackLabel="Bridal Experience"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                Bridal Experience
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Every Bride Deserves Her Moment.
              </h2>
              <p className="font-body text-body-lg text-espresso-muted max-w-prose text-pretty">
                From pre-bridal preparation to your wedding-day transformation, discover beauty experiences designed to make your special moments unforgettable.
              </p>

              <ul className="border-t border-outline-variant divide-y divide-outline-variant">
                {[
                  {
                    title: 'Bridal Makeup',
                    desc: 'Custom complexion matching, soft-focus dimension, and saree or lehenga draping.',
                    icon: 'auto_awesome' as const,
                  },
                  {
                    title: 'Pre-Bridal Care',
                    desc: 'Guided facials, hair spa rituals, and manicure-pedicure care leading up to the wedding.',
                    icon: 'spa' as const,
                  },
                  {
                    title: 'Wedding Function Looks',
                    desc: 'Cohesive styling across Haldi, Mehendi, Sangeet, Wedding, and Reception evenings.',
                    icon: 'celebration' as const,
                  },
                  {
                    title: 'Personalized Bridal Consultation',
                    desc: 'One-on-one planning around your outfits, jewelry tones, and skin comfort.',
                    icon: 'event_note' as const,
                  },
                ].map((item) => (
                  <li key={item.title} className="py-4 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                      <p className="font-body text-body-sm text-espresso-subtle mt-1">{item.desc}</p>
                    </div>
                    <SalonIcon name={item.icon} className="w-5 h-5 text-accent-deep shrink-0" />
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setBridalPreview(null);
                    setBridalModalOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-lg uppercase tracking-widest transition-colors duration-180 hover:bg-espresso-muted cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Book Bridal Consultation
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. The Art of Transformation (Masonry Gallery) */}
        <section id="our-work" className="bg-surface-warm py-16 md:py-24 border-y border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                  Studio Portfolio
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                  The Art of Transformation
                </h2>
              </div>
              <p className="font-body text-body-sm text-espresso-subtle max-w-md text-pretty">
                Illustrative editorial previews across bridal artistry, hair transformations, dimensional colour, and skincare. Authentic salon work is shared during studio consultations and on our Instagram.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Left large tile */}
              <button
                type="button"
                onClick={() => setLightboxItem(GALLERY_ITEMS[0])}
                className="md:col-span-5 group text-left border border-outline-variant bg-surface p-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <div className="aspect-[3/4] overflow-hidden bg-surface-container">
                  <SafeImage
                    src={GALLERY_ITEMS[0].imageUrl}
                    alt={GALLERY_ITEMS[0].imageAlt}
                    fallbackLabel={GALLERY_ITEMS[0].label}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between">
                  <span className="font-body text-body-sm text-on-surface">
                    {GALLERY_ITEMS[0].label}
                  </span>
                  <ZoomIn className="w-4 h-4 text-espresso-subtle" aria-hidden="true" />
                </div>
              </button>

              {/* Right 2x2 grid */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {GALLERY_ITEMS.slice(1).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className={`group text-left border border-outline-variant bg-surface p-2 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                      item.offsetClass || ''
                    }`}
                  >
                    <div className={`${item.aspectClass} overflow-hidden bg-surface-container`}>
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        fallbackLabel={item.label}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="pt-3 px-1 flex items-center justify-between">
                      <span className="font-body text-body-sm text-on-surface">{item.label}</span>
                      <ZoomIn className="w-4 h-4 text-espresso-subtle" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Why The Elegance */}
        <section className="bg-surface py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                Why The Elegance
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Your Beauty. Our Passion.
              </h2>
              <p className="font-body text-body-md text-espresso-muted max-w-prose text-pretty">
                Every appointment is designed around unhurried attention, authentic formulations, and results that feel unmistakably like you.
              </p>
            </div>

            <div className="lg:col-span-7 border-t border-outline-variant divide-y divide-outline-variant">
              {[
                {
                  icon: 'face_retouching_natural' as const,
                  title: 'Personalized Consultations',
                  desc: 'Every service begins with a tailored assessment of your hair, skin, and personal style goals.',
                },
                {
                  icon: 'spa' as const,
                  title: 'Hair & Skincare Expertise',
                  desc: 'Restorative salon rituals using authentic, salon-grade formulations for lasting vitality.',
                },
                {
                  icon: 'auto_awesome' as const,
                  title: 'Dedicated Bridal Artistry',
                  desc: 'Dedicated bridal and pre-bridal artistry built for comfort, longevity, and natural elegance.',
                },
                {
                  icon: 'groups' as const,
                  title: 'Unisex Salon Experience',
                  desc: 'A welcoming, refined studio environment thoughtfully equipped for both women and men.',
                },
                {
                  icon: 'verified' as const,
                  title: 'Professional Attention to Detail',
                  desc: 'Strict hygiene standards, calm pacing, and precision finishing on every single visit.',
                },
              ].map((item) => (
                <div key={item.title} className="py-5 flex items-start gap-4">
                  <SalonIcon name={item.icon} className="w-5 h-5 text-accent-deep shrink-0 mt-1" />
                  <div>
                    <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                    <p className="font-body text-body-md text-espresso-muted mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Customer Experiences */}
        <section className="bg-surface-warm py-16 md:py-24 border-y border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                  Verified Reviews
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                  Customer Experiences
                </h2>
              </div>
              <p className="font-body text-body-sm text-espresso-subtle max-w-md text-pretty">
                We publish only verified client reviews. Connect your Google Business or Justdial profile to display live client feedback here.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  kicker: 'Bridal Makeover Review',
                  quote:
                    '“Verified bridal client review slot — ready for published Google or Justdial feedback.”',
                  meta: 'Verified Bride · Studio Visit',
                },
                {
                  kicker: 'Hair Treatment Review',
                  quote:
                    '“Verified haircare client review slot — ready for published Google or Justdial feedback.”',
                  meta: 'Verified Client · Hair Ritual',
                },
                {
                  kicker: 'Unisex Grooming Review',
                  quote:
                    '“Verified grooming client review slot — ready for published Google or Justdial feedback.”',
                  meta: 'Verified Client · Grooming',
                },
              ].map((review) => (
                <article
                  key={review.kicker}
                  className="bg-surface border border-outline-variant p-8 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-col gap-3">
                    <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                      {review.kicker}
                    </span>
                    <p className="font-headline text-title-lg text-on-surface text-pretty">
                      {review.quote}
                    </p>
                  </div>
                  <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                    <span className="font-body text-body-sm text-espresso-subtle">{review.meta}</span>
                    <BadgeCheck className="w-4 h-4 text-muted-gold shrink-0" aria-hidden="true" />
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. WhatsApp Appointment Booking Flow */}
        <section id="book-appointment" className="bg-surface py-16 md:py-24">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                Direct Reservation
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance">
                Book Your Appointment via WhatsApp
              </h2>
              <p className="font-body text-body-md text-espresso-muted max-w-prose text-pretty">
                Share your preferred service and timing below. We will compose a ready-to-send WhatsApp message directly with our studio desk—no account or advance payment required.
              </p>

              <div className="p-5 bg-surface-warm border border-outline-variant flex flex-col gap-2">
                <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                  Online Slot Calendar
                </span>
                <p className="font-body text-body-sm text-espresso-muted">
                  Prefer to browse live time slots step-by-step or schedule a multi-event bridal consultation?
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-1">
                  <button
                    type="button"
                    onClick={() => onNavigateBooking()}
                    className="font-label text-label-md uppercase text-on-surface border-b border-primary py-1 hover:text-accent-deep transition-colors duration-180 cursor-pointer"
                  >
                    Open 5-Step Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBridalPreview(null);
                      setBridalModalOpen(true);
                    }}
                    className="font-label text-label-md uppercase text-accent-deep border-b border-muted-gold py-1 hover:text-on-surface transition-colors duration-180 cursor-pointer"
                  >
                    Bridal Consultation Form
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-warm border border-outline-variant p-6 md:p-10">
              <form onSubmit={handleWhatsAppSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    Customer Name
                  </span>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface placeholder:text-espresso-subtle focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    Selected Service
                  </span>
                  <select
                    required
                    value={bookingService}
                    onChange={(e) => setBookingService(e.target.value)}
                    className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {WHATSAPP_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    Preferred Date
                  </span>
                  <div className="relative flex items-center">
                    <Calendar
                      className="w-4 h-4 absolute left-3.5 text-espresso-subtle pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="date"
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    Preferred Time
                  </span>
                  <div className="relative flex items-center">
                    <Clock
                      className="w-4 h-4 absolute left-3.5 text-espresso-subtle pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    >
                      <option value="Morning (10:30 AM – 1:00 PM)">Morning (10:30 AM – 1:00 PM)</option>
                      <option value="Afternoon (1:00 PM – 4:30 PM)">Afternoon (1:00 PM – 4:30 PM)</option>
                      <option value="Evening (4:30 PM – 8:00 PM)">Evening (4:30 PM – 8:00 PM)</option>
                    </select>
                  </div>
                </label>

                <label className="flex flex-col gap-2 md:col-span-2">
                  <span className="font-label text-label-md uppercase text-on-surface">
                    Additional Requirements
                  </span>
                  <textarea
                    rows={3}
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    placeholder="Share hair length, skin sensitivities, or preferred stylist notes (optional)"
                    className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface placeholder:text-espresso-subtle focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </label>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="font-body text-body-sm text-espresso-subtle">
                    Prepares a prefilled WhatsApp appointment request for our front desk.
                  </p>
                  <button
                    type="submit"
                    className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-lg uppercase tracking-widest transition-colors duration-180 hover:bg-espresso-muted cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue to WhatsApp</span>
                  </button>
                </div>
              </form>

              {whatsappPreview && (
                <div className="mt-6 p-5 bg-surface border border-muted-gold flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-label text-label-sm uppercase tracking-wider text-accent-deep">
                      WhatsApp Message Ready
                    </span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => copyMessage(whatsappPreview.text, 'main')}
                        className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase text-espresso-muted hover:text-on-surface cursor-pointer"
                      >
                        {copiedKey === 'main' ? (
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedKey === 'main' ? 'Copied' : 'Copy Text'}</span>
                      </button>
                      <a
                        href={whatsappPreview.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-label-md uppercase text-on-surface border-b border-primary hover:text-accent-deep"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                  </div>
                  <p className="font-mono text-mono-sm text-espresso-muted whitespace-pre-line">
                    {whatsappPreview.text}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 10. Instagram Integration */}
        <section className="bg-surface-warm py-16 md:py-24 border-t border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                  @theelegancemakeover
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
                  A Glimpse Into Our World
                </h2>
              </div>
              <a
                href="https://www.instagram.com/theelegancemakeover/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-on-surface rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-secondary transition-colors duration-180 self-start md:self-auto whitespace-nowrap shrink-0"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </a>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {INSTAGRAM_IMAGES.map((img) => (
                <a
                  key={img.alt}
                  href="https://www.instagram.com/theelegancemakeover/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group aspect-square overflow-hidden border border-outline-variant bg-surface-container block"
                >
                  <SafeImage
                    src={img.url}
                    alt={img.alt}
                    fallbackLabel="@theelegancemakeover"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Contact & Location Section */}
        <section id="contact" className="bg-surface py-16 md:py-24 border-t border-outline-variant">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                Visit Us
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
                Connect With Our Studio
              </h2>

              <div className="border-t border-outline-variant divide-y divide-outline-variant">
                <div className="py-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-accent-deep mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-label text-label-md uppercase text-on-surface">
                      Salon Address
                    </h3>
                    <p className="font-body text-body-md text-espresso-muted mt-1">
                      Agra, Uttar Pradesh (Exact street address confirmed with client)
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-accent-deep mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-label text-label-md uppercase text-on-surface">
                      Phone &amp; WhatsApp
                    </h3>
                    <p className="font-body text-body-md text-espresso-muted mt-1">
                      Client-confirmed studio line
                    </p>
                  </div>
                </div>
                <div className="py-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-accent-deep mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-label text-label-md uppercase text-on-surface">
                      Opening Hours
                    </h3>
                    <p className="font-body text-body-md text-espresso-muted mt-1">
                      {openingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#book-appointment"
                  onClick={(e) => handleNavClick(e, '#book-appointment')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors duration-180 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Booking</span>
                </a>
                <a
                  href="https://www.instagram.com/theelegancemakeover/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-label-md uppercase text-accent-deep border-b border-muted-gold py-2 hover:text-on-surface transition-colors duration-180 whitespace-nowrap shrink-0"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-outline-variant bg-surface-warm p-2">
                <iframe
                  title="The Elegance Makeover Salon Location Map"
                  src="https://maps.google.com/maps?q=Agra,Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-80 md:h-[420px] border-0 grayscale contrast-75"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Espresso Editorial Footer */}
      <footer className="bg-deep-espresso text-on-primary border-t border-espresso-muted">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex flex-col leading-none">
              <span className="font-headline text-title-lg tracking-widest uppercase">
                THE ELEGANCE
              </span>
              <span className="font-label text-label-sm tracking-widest uppercase text-muted-gold mt-1">
                Makeover — Unisex Salon
              </span>
            </div>
            <p className="font-body text-body-sm text-champagne-beige max-w-xs text-pretty">
              Elevate Your Beauty Experience. Bridal artistry, restorative hair &amp; skin rituals, and refined unisex grooming.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase tracking-widest text-muted-gold">
              Navigation
            </h3>
            {NAV_LINKS.slice(0, 5).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-body text-body-sm text-warm-ivory hover:text-muted-gold transition-colors duration-180"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase tracking-widest text-muted-gold">
              Services
            </h3>
            {[
              'Haircuts & Styling',
              'Hair Coloring & Highlights',
              'Hair Treatments',
              'Bridal & Pre-Bridal',
              'Facials & Skincare',
            ].map((label) => (
              <a
                key={label}
                href="#services"
                onClick={(e) => handleNavClick(e, '#services')}
                className="font-body text-body-sm text-warm-ivory hover:text-muted-gold transition-colors duration-180"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-sm uppercase tracking-widest text-muted-gold">
              Connect
            </h3>
            <p className="font-body text-body-sm text-champagne-beige">Agra, Uttar Pradesh</p>
            <p className="font-body text-body-sm text-champagne-beige">{openingHours}</p>
            <a
              href="https://www.instagram.com/theelegancemakeover/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-warm-ivory hover:text-muted-gold transition-colors duration-180"
            >
              Instagram: @theelegancemakeover
            </a>
          </div>
        </div>

        <div className="border-t border-espresso-muted">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-body text-body-sm text-champagne-beige">
              © 2026 The Elegance Makeover — Unisex Salon. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={onNavigateAdmin}
                className="font-label text-label-sm uppercase tracking-widest text-champagne-beige hover:text-muted-gold transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0"
              >
                Staff Portal
              </button>
              <button
                type="button"
                onClick={() => onNavigateBooking()}
                className="font-label text-label-sm uppercase tracking-widest text-muted-gold hover:text-on-primary transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Appointment CTA */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline-variant px-5 py-2.5 flex items-center justify-between gap-4">
        <div className="flex flex-col leading-tight">
          <span className="font-label text-label-sm uppercase text-accent-deep">The Elegance</span>
          <span className="font-body text-body-sm text-on-surface">Ready for your visit?</span>
        </div>
        <button
          type="button"
          onClick={() => onNavigateBooking()}
          className="inline-flex items-center justify-center px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest whitespace-nowrap shrink-0"
        >
          Book Now
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-deep-espresso/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-drawer-title"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-surface text-on-surface border-l border-outline-variant p-6 max-w-xs w-full h-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <h2 id="mobile-drawer-title" className="font-headline text-title-lg text-on-surface">
                THE ELEGANCE
              </h2>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 border border-outline-variant rounded-sm text-on-surface hover:bg-secondary cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>
            <nav className="py-8 flex flex-col gap-5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-headline text-headline-md text-on-surface hover:text-accent-deep"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateBooking();
                }}
                className="mt-4 inline-flex items-center justify-center px-6 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest cursor-pointer"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateAdmin();
                }}
                className="inline-flex items-center justify-center px-6 py-3 border border-outline-variant text-on-surface rounded-sm font-label text-label-sm uppercase tracking-widest cursor-pointer"
              >
                Staff Portal
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* Bridal Consultation Enquiry Modal */}
      {bridalModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-espresso/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bridal-modal-title"
          onClick={() => setBridalModalOpen(false)}
        >
          <div
            className="bg-surface text-on-surface border border-outline-variant p-6 md:p-8 max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
              <div>
                <h2 id="bridal-modal-title" className="font-headline text-headline-md text-on-surface">
                  Bridal Consultation Enquiry
                </h2>
                <p className="font-body text-body-sm text-espresso-subtle mt-1">
                  Share your wedding timeline to start a personalized WhatsApp consultation.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setBridalModalOpen(false)}
                className="inline-flex items-center justify-center w-10 h-10 border border-outline-variant rounded-sm text-on-surface hover:bg-secondary cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>

            <form onSubmit={handleBridalSubmit} className="pt-6 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md uppercase text-on-surface">
                  Bride / Client Name
                </span>
                <input
                  type="text"
                  required
                  value={bridalName}
                  onChange={(e) => setBridalName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md uppercase text-on-surface">
                  Wedding / Event Date
                </span>
                <input
                  type="date"
                  required
                  value={bridalDate}
                  onChange={(e) => setBridalDate(e.target.value)}
                  className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md uppercase text-on-surface">
                  Ceremonies &amp; Preferences
                </span>
                <textarea
                  rows={3}
                  value={bridalNotes}
                  onChange={(e) => setBridalNotes(e.target.value)}
                  placeholder="e.g. Haldi, Sangeet, Wedding, Reception, Pre-bridal care"
                  className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              {bridalPreview && (
                <div className="p-4 bg-surface-warm border border-muted-gold flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm uppercase text-accent-deep">
                      Consultation Ready
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => copyMessage(bridalPreview.text, 'bridal')}
                        className="font-label text-label-sm uppercase text-espresso-muted hover:text-on-surface cursor-pointer"
                      >
                        {copiedKey === 'bridal' ? 'Copied' : 'Copy'}
                      </button>
                      <a
                        href={bridalPreview.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-label-sm uppercase text-on-surface border-b border-primary hover:text-accent-deep"
                      >
                        Open WhatsApp
                      </a>
                    </div>
                  </div>
                  <p className="font-mono text-mono-sm text-espresso-muted whitespace-pre-line">
                    {bridalPreview.text}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-outline-variant flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setBridalModalOpen(false)}
                  className="px-5 py-2.5 border border-outline-variant rounded-sm font-label text-label-md uppercase text-on-surface hover:bg-secondary cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted cursor-pointer"
                >
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Service Detail Modal */}
      {activeServiceDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-espresso/80"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveServiceDetail(null)}
        >
          <div
            className="bg-surface text-on-surface border border-outline-variant p-6 md:p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
              <h2 id="service-modal-title" className="font-headline text-headline-md text-on-surface">
                {activeServiceDetail.title}
              </h2>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setActiveServiceDetail(null)}
                className="inline-flex items-center justify-center w-10 h-10 border border-outline-variant rounded-sm text-on-surface hover:bg-secondary cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </header>
            <div className="py-6 flex flex-col gap-3">
              <p className="font-body text-body-md text-espresso-muted">
                {activeServiceDetail.detailDescription}
              </p>
              <p className="font-body text-body-sm text-espresso-subtle">
                Service recommendations and exact timelines are personalized during your studio consultation.
              </p>
            </div>
            <footer className="pt-4 border-t border-outline-variant flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => handleBookServiceOnPage(activeServiceDetail.bookingName)}
                className="px-5 py-2.5 border border-outline-variant bg-surface text-on-surface rounded-sm font-label text-label-md uppercase hover:bg-secondary cursor-pointer"
              >
                WhatsApp Form
              </button>
              <button
                type="button"
                onClick={() => {
                  const targetName = activeServiceDetail.bookingName;
                  setActiveServiceDetail(null);
                  onNavigateBooking(targetName);
                }}
                className="px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted cursor-pointer"
              >
                Book This Service
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-deep-espresso/90"
          role="dialog"
          aria-modal="true"
          aria-label="Image Lightbox"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-surface text-on-surface border border-outline-variant p-4 md:p-6 max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-outline-variant mb-4">
              <p className="font-body text-body-sm text-espresso-muted">{lightboxItem.caption}</p>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="inline-flex items-center justify-center w-10 h-10 border border-outline-variant rounded-sm text-on-surface hover:bg-secondary cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-hidden bg-surface-container flex items-center justify-center">
              <SafeImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.caption}
                fallbackLabel={lightboxItem.label}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
