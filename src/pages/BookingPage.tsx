import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { formatIsoDate, formatReadableDate, MONTH_NAMES } from '../data/salonData';
import { AppointmentRecord, ServiceItem, StudioSettings } from '../types';
import { SalonIcon } from '../components/SalonIcon';

interface BookingPageProps {
  services: ServiceItem[];
  settings: StudioSettings;
  appointments: AppointmentRecord[];
  initialService?: string;
  onAddAppointment: (record: AppointmentRecord) => void;
  onBackHome: () => void;
}

const STEPS = [
  { num: 1, code: '01', label: 'Service' },
  { num: 2, code: '02', label: 'Date' },
  { num: 3, code: '03', label: 'Time' },
  { num: 4, code: '04', label: 'Details' },
  { num: 5, code: '05', label: 'Review' },
];

export function BookingPage({
  services,
  settings,
  appointments,
  initialService,
  onAddAppointment,
  onBackHome,
}: BookingPageProps) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const defaultService = useMemo(() => {
    if (initialService && services.some((s) => s.name === initialService)) {
      return initialService;
    }
    return services[0]?.name || 'Bridal Makeup';
  }, [initialService, services]);

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(defaultService);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custNotes, setCustNotes] = useState('');

  const [dateError, setDateError] = useState(false);
  const [timeError, setTimeError] = useState(false);
  const [detailsError, setDetailsError] = useState(false);
  const [confirmation, setConfirmation] = useState<AppointmentRecord | null>(null);

  const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const bookedTimesForDate = useMemo(() => {
    if (!selectedDate) return new Set<string>();
    return new Set(
      appointments
        .filter((a) => a.date === selectedDate && a.status !== 'Cancelled')
        .map((a) => a.time),
    );
  }, [appointments, selectedDate]);

  const goToStep = (nextStep: number) => {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleSubmitBooking = () => {
    const ref = `ELG-${Math.floor(100000 + Math.random() * 900000)}`;
    const record: AppointmentRecord = {
      ref,
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      name: custName.trim(),
      phone: custPhone.trim(),
      email: custEmail.trim(),
      notes: custNotes.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    onAddAppointment(record);
    setConfirmation(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = confirmation
    ? `https://wa.me/?text=${encodeURIComponent(
        [
          'Hello The Elegance Makeover,',
          `My appointment request reference is ${confirmation.ref}:`,
          `• Service: ${confirmation.service}`,
          `• Date: ${formatReadableDate(confirmation.date)}`,
          `• Time: ${confirmation.time}`,
          `• Name: ${confirmation.name}`,
        ].join('\n'),
      )}`
    : 'https://wa.me/';

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="text-left flex flex-col leading-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="font-headline text-title-lg tracking-widest uppercase text-on-surface whitespace-nowrap">
              THE ELEGANCE MAKEOVER
            </span>
            <span className="font-label text-label-sm tracking-widest uppercase text-accent-deep mt-1 whitespace-nowrap">
              Appointment Desk
            </span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-label text-label-md uppercase tracking-widest text-on-surface hover:text-accent-deep transition-colors duration-180 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Homepage</span>
          </button>
        </div>
      </header>

      <main className="flex-1 py-10 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 md:px-12">
          {/* Editorial Header */}
          <div className="max-w-2xl mb-10">
            <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
              Studio Reservation
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface mt-2 text-balance">
              Reserve Your Visit
            </h1>
            <p className="font-body text-body-md text-espresso-muted mt-3 text-pretty">
              Select your service, preferred date, and available studio slot. Your request is logged with our front desk with no advance payment required.
            </p>
          </div>

          {!confirmation ? (
            <>
              {/* 5-Step Progress Bar */}
              <nav aria-label="Booking progress" className="mb-10 border-y border-outline-variant bg-surface-warm">
                <ol className="grid grid-cols-5 divide-x divide-outline-variant">
                  {STEPS.map((s) => {
                    const isActive = step === s.num;
                    const isPast = step > s.num;
                    return (
                      <li
                        key={s.num}
                        className={`px-2 py-3.5 md:px-5 flex items-center justify-center sm:justify-start gap-2.5 ${
                          isActive
                            ? 'bg-surface text-on-surface border-b-2 border-primary'
                            : isPast
                              ? 'text-on-surface'
                              : 'text-espresso-subtle'
                        }`}
                      >
                        <span className={`font-mono text-mono-sm tabular-nums ${isActive ? 'text-accent-deep' : ''}`}>
                          {s.code}
                        </span>
                        <span className="hidden sm:inline font-label text-label-sm uppercase tracking-wider whitespace-nowrap">
                          {s.label}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              {/* Two-Column Workspace */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left: Active Step Panel */}
                <div className="lg:col-span-8 bg-surface-warm border border-outline-variant p-6 md:p-10">
                  {step === 1 && (
                    <section className="flex flex-col gap-6">
                      <div>
                        <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                          Step 01 of 05
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                          Select Your Service
                        </h2>
                        <p className="font-body text-body-sm text-espresso-muted mt-1">
                          Choose the primary experience for your appointment. Exact timings and recommendations are personalized during consultation.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {services.map((svc) => {
                          const selected = selectedService === svc.name;
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => setSelectedService(svc.name)}
                              className={`text-left p-5 border transition-colors duration-180 flex items-start gap-4 cursor-pointer ${
                                selected
                                  ? 'bg-surface border-primary ring-1 ring-primary'
                                  : 'bg-surface border-outline-variant hover:border-primary'
                              }`}
                            >
                              <SalonIcon
                                name={svc.icon}
                                className="w-5 h-5 text-accent-deep shrink-0 mt-1"
                              />
                              <div>
                                <span className="font-headline text-title-lg text-on-surface block">
                                  {svc.name}
                                </span>
                                <span className="font-body text-body-sm text-espresso-muted mt-1 block">
                                  {svc.desc}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      <div className="pt-4 border-t border-outline-variant flex justify-end">
                        <button
                          type="button"
                          onClick={() => goToStep(2)}
                          className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors duration-180 cursor-pointer whitespace-nowrap"
                        >
                          <span>Continue to Date</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </section>
                  )}

                  {step === 2 && (
                    <section className="flex flex-col gap-6">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <div>
                          <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                            Step 02 of 05
                          </span>
                          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                            Choose Preferred Date
                          </h2>
                          <p className="font-body text-body-sm text-espresso-muted mt-1">
                            Past dates and studio holidays are automatically unavailable.
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            aria-label="Previous month"
                            onClick={handlePrevMonth}
                            className="w-10 h-10 border border-outline-variant bg-surface flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="font-headline text-title-lg px-3 min-w-[155px] text-center">
                            {MONTH_NAMES[calMonth]} {calYear}
                          </span>
                          <button
                            type="button"
                            aria-label="Next month"
                            onClick={handleNextMonth}
                            className="w-10 h-10 border border-outline-variant bg-surface flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="bg-surface border border-outline-variant p-4 md:p-6">
                        <div className="grid grid-cols-7 gap-1 text-center pb-3 border-b border-outline-variant mb-3">
                          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((dayName) => (
                            <span
                              key={dayName}
                              className="font-label text-label-sm uppercase text-espresso-subtle"
                            >
                              {dayName}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1.5">
                          {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                            <div key={`empty-${idx}`} />
                          ))}
                          {Array.from({ length: daysInMonth }).map((_, idx) => {
                            const day = idx + 1;
                            const cellDate = new Date(calYear, calMonth, day);
                            const iso = formatIsoDate(calYear, calMonth, day);
                            const isPast = cellDate < today;
                            const isBlocked = settings.blockedDates.includes(iso);
                            const disabled = isPast || isBlocked;
                            const isSelected = selectedDate === iso;

                            return (
                              <button
                                key={iso}
                                type="button"
                                disabled={disabled}
                                onClick={() => {
                                  setSelectedDate(iso);
                                  setSelectedTime('');
                                  setDateError(false);
                                }}
                                className={`h-11 font-body text-body-md tabular-nums transition-colors ${
                                  disabled
                                    ? 'bg-surface-container text-espresso-subtle/50 cursor-not-allowed'
                                    : isSelected
                                      ? 'bg-primary text-on-primary font-medium cursor-pointer'
                                      : 'bg-surface border border-outline-variant text-on-surface hover:border-primary hover:bg-secondary cursor-pointer'
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center gap-5 pt-4 mt-4 border-t border-outline-variant font-body text-body-sm text-espresso-subtle">
                          <span className="inline-flex items-center gap-2">
                            <span className="w-3 h-3 bg-primary inline-block" /> Selected
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <span className="w-3 h-3 border border-outline-variant bg-surface inline-block" />{' '}
                            Available
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <span className="w-3 h-3 bg-surface-container inline-block" />{' '}
                            Unavailable / Holiday
                          </span>
                        </div>
                      </div>

                      {dateError && (
                        <p className="font-body text-body-sm text-error">
                          Please select an available date to continue.
                        </p>
                      )}

                      <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => goToStep(1)}
                          className="inline-flex items-center gap-2 px-5 py-3 border border-outline-variant bg-surface text-on-surface rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!selectedDate) {
                              setDateError(true);
                              return;
                            }
                            goToStep(3);
                          }}
                          className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors cursor-pointer"
                        >
                          <span>Continue to Time</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </section>
                  )}

                  {step === 3 && (
                    <section className="flex flex-col gap-6">
                      <div>
                        <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                          Step 03 of 05
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                          Select Available Time Slot
                        </h2>
                        <p className="font-body text-body-sm text-espresso-muted mt-1">
                          Showing studio availability for {formatReadableDate(selectedDate)}.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {settings.slots.map((slot) => {
                          const isBooked = bookedTimesForDate.has(slot);
                          const isSelected = selectedTime === slot;

                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={isBooked}
                              onClick={() => {
                                setSelectedTime(slot);
                                setTimeError(false);
                              }}
                              className={`px-4 py-3.5 border text-center transition-colors flex flex-col items-center justify-center gap-0.5 ${
                                isBooked
                                  ? 'bg-surface-container border-outline-variant text-espresso-subtle/60 cursor-not-allowed'
                                  : isSelected
                                    ? 'bg-primary text-on-primary border-primary cursor-pointer'
                                    : 'bg-surface border-outline-variant text-on-surface hover:border-primary hover:bg-secondary cursor-pointer'
                              }`}
                            >
                              <span className="font-body text-body-md font-medium tabular-nums">
                                {slot}
                              </span>
                              <span
                                className={`font-label text-label-sm uppercase ${
                                  isSelected ? 'text-champagne-beige' : 'text-espresso-subtle'
                                }`}
                              >
                                {isBooked ? 'Booked' : 'Available'}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {timeError && (
                        <p className="font-body text-body-sm text-error">
                          Please select an available time slot to continue.
                        </p>
                      )}

                      <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => goToStep(2)}
                          className="inline-flex items-center gap-2 px-5 py-3 border border-outline-variant bg-surface text-on-surface rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!selectedTime) {
                              setTimeError(true);
                              return;
                            }
                            goToStep(4);
                          }}
                          className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors cursor-pointer"
                        >
                          <span>Continue to Details</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </section>
                  )}

                  {step === 4 && (
                    <section className="flex flex-col gap-6">
                      <div>
                        <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                          Step 04 of 05
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                          Your Contact Details
                        </h2>
                        <p className="font-body text-body-sm text-espresso-muted mt-1">
                          Our front desk will confirm your slot via phone or WhatsApp.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <label className="flex flex-col gap-2">
                          <span className="font-label text-label-md uppercase text-on-surface">
                            Full Name *
                          </span>
                          <input
                            type="text"
                            required
                            value={custName}
                            onChange={(e) => {
                              setCustName(e.target.value);
                              setDetailsError(false);
                            }}
                            placeholder="Your full name"
                            className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface placeholder:text-espresso-subtle focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>
                        <label className="flex flex-col gap-2">
                          <span className="font-label text-label-md uppercase text-on-surface">
                            Phone / WhatsApp Number *
                          </span>
                          <input
                            type="tel"
                            required
                            value={custPhone}
                            onChange={(e) => {
                              setCustPhone(e.target.value);
                              setDetailsError(false);
                            }}
                            placeholder="+91 98XXX XXXXX"
                            className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface placeholder:text-espresso-subtle focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>
                        <label className="flex flex-col gap-2 md:col-span-2">
                          <span className="font-label text-label-md uppercase text-on-surface">
                            Email Address (Optional)
                          </span>
                          <input
                            type="email"
                            value={custEmail}
                            onChange={(e) => setCustEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface placeholder:text-espresso-subtle focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>
                        <label className="flex flex-col gap-2 md:col-span-2">
                          <span className="font-label text-label-md uppercase text-on-surface">
                            Additional Notes (Optional)
                          </span>
                          <textarea
                            rows={3}
                            value={custNotes}
                            onChange={(e) => setCustNotes(e.target.value)}
                            placeholder="Share hair length, skin sensitivities, bridal event details, or stylist preference"
                            className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface placeholder:text-espresso-subtle focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        </label>
                      </div>

                      {detailsError && (
                        <p className="font-body text-body-sm text-error">
                          Please enter your full name and phone number.
                        </p>
                      )}

                      <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => goToStep(3)}
                          className="inline-flex items-center gap-2 px-5 py-3 border border-outline-variant bg-surface text-on-surface rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (!custName.trim() || !custPhone.trim()) {
                              setDetailsError(true);
                              return;
                            }
                            setDetailsError(false);
                            goToStep(5);
                          }}
                          className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors cursor-pointer"
                        >
                          <span>Review Summary</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </section>
                  )}

                  {step === 5 && (
                    <section className="flex flex-col gap-6">
                      <div>
                        <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                          Step 05 of 05
                        </span>
                        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                          Review Appointment Request
                        </h2>
                        <p className="font-body text-body-sm text-espresso-muted mt-1">
                          Verify your details below before submitting your request to our studio desk.
                        </p>
                      </div>

                      <div className="bg-surface border border-outline-variant divide-y divide-outline-variant">
                        <div className="p-4 flex items-center justify-between gap-4">
                          <span className="font-label text-label-sm uppercase text-espresso-subtle">
                            Service
                          </span>
                          <span className="font-headline text-title-lg text-on-surface text-right">
                            {selectedService}
                          </span>
                        </div>
                        <div className="p-4 flex items-center justify-between gap-4">
                          <span className="font-label text-label-sm uppercase text-espresso-subtle">
                            Preferred Date
                          </span>
                          <span className="font-body text-body-md text-on-surface text-right tabular-nums">
                            {formatReadableDate(selectedDate)}
                          </span>
                        </div>
                        <div className="p-4 flex items-center justify-between gap-4">
                          <span className="font-label text-label-sm uppercase text-espresso-subtle">
                            Time Slot
                          </span>
                          <span className="font-body text-body-md text-on-surface text-right tabular-nums">
                            {selectedTime}
                          </span>
                        </div>
                        <div className="p-4 flex items-center justify-between gap-4">
                          <span className="font-label text-label-sm uppercase text-espresso-subtle">
                            Client Name
                          </span>
                          <span className="font-body text-body-md text-on-surface text-right">
                            {custName.trim()}
                          </span>
                        </div>
                        <div className="p-4 flex items-center justify-between gap-4">
                          <span className="font-label text-label-sm uppercase text-espresso-subtle">
                            Phone / WhatsApp
                          </span>
                          <span className="font-body text-body-md text-on-surface text-right tabular-nums">
                            {custPhone.trim()}
                          </span>
                        </div>
                        <div className="p-4 flex items-start justify-between gap-4">
                          <span className="font-label text-label-sm uppercase text-espresso-subtle shrink-0">
                            Notes
                          </span>
                          <span className="font-body text-body-sm text-espresso-muted text-right">
                            {custNotes.trim() || 'No additional notes'}
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => goToStep(4)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-outline-variant bg-surface text-on-surface rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                          <span>Edit Details</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleSubmitBooking}
                          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-on-primary rounded-sm font-label text-label-lg uppercase tracking-widest hover:bg-espresso-muted transition-colors cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Confirm Appointment Request</span>
                        </button>
                      </div>
                    </section>
                  )}
                </div>

                {/* Right: Live Booking Summary */}
                <aside className="lg:col-span-4 bg-surface border border-outline-variant p-6 md:p-8 flex flex-col gap-5 lg:sticky lg:top-28">
                  <div className="pb-4 border-b border-outline-variant">
                    <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                      Your Selection
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface mt-1">
                      Appointment Summary
                    </h3>
                  </div>

                  <div className="flex flex-col gap-4 divide-y divide-outline-variant">
                    <div className="pt-1">
                      <span className="font-label text-label-sm uppercase text-espresso-subtle">
                        Service
                      </span>
                      <p className="font-headline text-title-lg text-on-surface mt-0.5">
                        {selectedService || 'Not selected'}
                      </p>
                    </div>
                    <div className="pt-4">
                      <span className="font-label text-label-sm uppercase text-espresso-subtle">
                        Date
                      </span>
                      <p className="font-body text-body-md text-on-surface mt-0.5 tabular-nums">
                        {formatReadableDate(selectedDate)}
                      </p>
                    </div>
                    <div className="pt-4">
                      <span className="font-label text-label-sm uppercase text-espresso-subtle">
                        Time Slot
                      </span>
                      <p className="font-body text-body-md text-on-surface mt-0.5 tabular-nums">
                        {selectedTime || 'Select a time'}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-surface-warm border border-outline-variant mt-2">
                    <p className="font-body text-body-sm text-espresso-muted">
                      All appointments are confirmed personally by our studio desk. No advance payment is collected online.
                    </p>
                  </div>
                </aside>
              </div>
            </>
          ) : (
            /* Confirmation Screen */
            <section className="max-w-2xl mx-auto bg-surface-warm border border-outline-variant p-8 md:p-12 text-center flex flex-col items-center gap-6">
              <div className="w-14 h-14 border border-muted-gold bg-surface flex items-center justify-center">
                <BadgeCheck className="w-7 h-7 text-accent-deep" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                  Request Logged · Status: Pending
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-on-surface">
                  Appointment Request Received
                </h2>
                <p className="font-body text-body-md text-espresso-muted max-w-md mx-auto">
                  Thank you. Your appointment request has been recorded for our studio desk.
                </p>
              </div>

              <div className="w-full bg-surface border border-outline-variant p-6 flex flex-col gap-3 text-left">
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant gap-4">
                  <span className="font-label text-label-sm uppercase text-espresso-subtle">
                    Booking Reference
                  </span>
                  <span className="font-mono text-mono-sm text-on-surface font-medium tabular-nums">
                    {confirmation.ref}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-label text-label-sm uppercase text-espresso-subtle">
                    Service
                  </span>
                  <span className="font-body text-body-md text-on-surface text-right">
                    {confirmation.service}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-label text-label-sm uppercase text-espresso-subtle">
                    Date &amp; Time
                  </span>
                  <span className="font-body text-body-md text-on-surface text-right tabular-nums">
                    {formatReadableDate(confirmation.date)} · {confirmation.time}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-primary text-on-surface rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer whitespace-nowrap"
                >
                  Back to Homepage
                </button>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="bg-deep-espresso text-on-primary border-t border-espresso-muted py-6">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-champagne-beige">
            © 2026 The Elegance Makeover — Unisex Salon
          </p>
          <a
            href="https://www.instagram.com/theelegancemakeover/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-sm uppercase tracking-widest text-muted-gold hover:text-on-primary transition-colors"
          >
            Instagram: @theelegancemakeover
          </a>
        </div>
      </footer>
    </div>
  );
}
