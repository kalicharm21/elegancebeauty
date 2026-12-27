import React, { useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { ADMIN_PASSCODE, STORAGE_KEYS } from '../data/salonData';
import { AppointmentRecord, AppointmentStatus, ServiceItem, StudioSettings } from '../types';

interface AdminPageProps {
  appointments: AppointmentRecord[];
  services: ServiceItem[];
  settings: StudioSettings;
  onUpdateStatus: (ref: string, status: AppointmentStatus) => void;
  onUpdateSettings: (updater: (prev: StudioSettings) => StudioSettings) => void;
  onAddService: (name: string, desc: string) => void;
  onToggleServiceActive: (id: string) => void;
  onBackHome: () => void;
}

type AdminTab = 'appointments' | 'calendar' | 'services';
type StatusFilter = 'All' | AppointmentStatus;

export function AdminPage({
  appointments,
  services,
  settings,
  onUpdateStatus,
  onUpdateSettings,
  onAddService,
  onToggleServiceActive,
  onBackHome,
}: AdminPageProps) {
  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.AUTH) === '1';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('appointments');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [hoursDraft, setHoursDraft] = useState(settings.openingHours);
  const [hoursSaved, setHoursSaved] = useState(false);
  const [blockDateInput, setBlockDateInput] = useState('');
  const [newSlotInput, setNewSlotInput] = useState('');

  const [newServiceName, setNewServiceName] = useState('');
  const [newServiceDesc, setNewServiceDesc] = useState('');

  const setAuthenticated = (value: boolean) => {
    setAuthed(value);
    try {
      if (value) {
        sessionStorage.setItem(STORAGE_KEYS.AUTH, '1');
      } else {
        sessionStorage.removeItem(STORAGE_KEYS.AUTH);
      }
    } catch {
      // ignore storage restrictions
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PASSCODE) {
      setLoginError(false);
      setAuthenticated(true);
    } else {
      setLoginError(true);
    }
  };

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((item) => {
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.ref.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [appointments, statusFilter, searchQuery]);

  const handleSaveHours = () => {
    const trimmed = hoursDraft.trim();
    if (!trimmed) return;
    onUpdateSettings((prev) => ({ ...prev, openingHours: trimmed }));
    setHoursSaved(true);
    setTimeout(() => setHoursSaved(false), 1800);
  };

  const handleBlockDate = () => {
    if (!blockDateInput) return;
    onUpdateSettings((prev) =>
      prev.blockedDates.includes(blockDateInput)
        ? prev
        : { ...prev, blockedDates: [...prev.blockedDates, blockDateInput].sort() },
    );
    setBlockDateInput('');
  };

  const handleUnblockDate = (date: string) => {
    onUpdateSettings((prev) => ({
      ...prev,
      blockedDates: prev.blockedDates.filter((d) => d !== date),
    }));
  };

  const handleAddSlot = () => {
    const slot = newSlotInput.trim();
    if (!slot) return;
    onUpdateSettings((prev) =>
      prev.slots.includes(slot) ? prev : { ...prev, slots: [...prev.slots, slot] },
    );
    setNewSlotInput('');
  };

  const handleRemoveSlot = (slot: string) => {
    onUpdateSettings((prev) => ({
      ...prev,
      slots: prev.slots.filter((s) => s !== slot),
    }));
  };

  const handleAddServiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newServiceName.trim();
    const desc = newServiceDesc.trim();
    if (!name || !desc) return;
    onAddService(name, desc);
    setNewServiceName('');
    setNewServiceDesc('');
  };

  const getStatusClass = (status: AppointmentStatus) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-secondary text-on-surface border-muted-gold';
      case 'Cancelled':
        return 'bg-surface-container text-espresso-subtle border-outline-variant';
      case 'Completed':
        return 'bg-primary text-on-primary border-primary';
      default:
        return 'bg-surface-warm text-accent-deep border-muted-gold';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Admin Header */}
      <header className="bg-surface border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 h-20 flex items-center justify-between gap-4">
          <div className="flex flex-col leading-none">
            <span className="font-headline text-title-lg tracking-widest uppercase text-on-surface whitespace-nowrap">
              THE ELEGANCE MAKEOVER
            </span>
            <span className="font-label text-label-sm tracking-widest uppercase text-accent-deep mt-1 whitespace-nowrap">
              Studio Administration
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 font-label text-label-md uppercase tracking-widest text-on-surface hover:text-accent-deep transition-colors cursor-pointer whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">View Website</span>
            </button>
            {authed && (
              <button
                type="button"
                onClick={() => setAuthenticated(false)}
                className="px-4 py-2 border border-outline-variant rounded-sm font-label text-label-sm uppercase tracking-widest text-on-surface hover:bg-secondary transition-colors cursor-pointer whitespace-nowrap"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      {!authed ? (
        /* Protected Login Gate */
        <main className="flex-1 flex items-center justify-center px-5 py-16 bg-surface-warm">
          <div className="w-full max-w-md bg-surface border border-outline-variant p-8 md:p-10 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-accent-deep">
                Staff Access Only
              </span>
              <h1 className="font-display text-display-md-mobile text-on-surface">
                Studio Desk Sign In
              </h1>
              <p className="font-body text-body-sm text-espresso-muted">
                Enter your studio passcode to manage appointment requests, salon availability, and services.
              </p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase text-on-surface">
                  Studio Passcode
                </span>
                <input
                  type="password"
                  required
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setLoginError(false);
                  }}
                  placeholder={`Enter passcode (e.g. ${ADMIN_PASSCODE})`}
                  className="w-full px-4 py-3 bg-surface-warm border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </label>

              {loginError && (
                <p className="font-body text-body-sm text-error">
                  Incorrect passcode. Try {ADMIN_PASSCODE}.
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted transition-colors cursor-pointer"
              >
                Access Dashboard
              </button>
            </form>

            <div className="pt-4 border-t border-outline-variant flex items-center justify-between gap-3">
              <span className="font-mono text-mono-sm text-espresso-subtle">
                Demo Pin: {ADMIN_PASSCODE}
              </span>
              <button
                type="button"
                onClick={() => {
                  setPinInput(ADMIN_PASSCODE);
                  setLoginError(false);
                  setAuthenticated(true);
                }}
                className="font-label text-label-sm uppercase text-accent-deep border-b border-muted-gold hover:text-on-surface cursor-pointer whitespace-nowrap"
              >
                Quick Fill &amp; Enter
              </button>
            </div>
          </div>
        </main>
      ) : (
        /* Authenticated Studio Dashboard */
        <main className="flex-1 py-10 md:py-12">
          <div className="max-w-[1440px] mx-auto px-5 md:px-12 lg:px-16 flex flex-col gap-8">
            {/* Dashboard Header & Tabs */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-outline-variant">
              <div>
                <span className="font-label text-label-md uppercase tracking-widest text-accent-deep">
                  Front Desk Operations
                </span>
                <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface mt-1">
                  Salon Management
                </h1>
              </div>

              <nav aria-label="Dashboard sections" className="flex flex-wrap gap-2">
                {[
                  { id: 'appointments' as const, label: 'Appointments' },
                  { id: 'calendar' as const, label: 'Calendar & Slots' },
                  { id: 'services' as const, label: 'Services' },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-5 py-2.5 rounded-sm font-label text-label-md uppercase tracking-widest transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'border border-outline-variant bg-surface text-on-surface hover:bg-secondary'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* TAB 1: APPOINTMENTS */}
            {activeTab === 'appointments' && (
              <section className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-warm border border-outline-variant p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {(['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'] as StatusFilter[]).map(
                      (status) => {
                        const active = statusFilter === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setStatusFilter(status)}
                            className={`px-4 py-2 rounded-sm font-label text-label-sm uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                              active
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface border border-outline-variant text-on-surface hover:bg-secondary'
                            }`}
                          >
                            {status}
                          </button>
                        );
                      },
                    )}
                  </div>

                  <div className="relative w-full md:w-72">
                    <Search
                      className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-espresso-subtle pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name or ELG ref..."
                      className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-sm font-body text-body-sm text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {filteredAppointments.length === 0 ? (
                    <div className="bg-surface-warm border border-outline-variant p-8 text-center font-body text-body-md text-espresso-subtle">
                      No appointments match the current filter.
                    </div>
                  ) : (
                    filteredAppointments.map((item) => (
                      <article
                        key={item.ref}
                        className="bg-surface border border-outline-variant p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="font-mono text-mono-sm text-espresso-subtle tabular-nums">
                              {item.ref}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 border font-label text-label-sm uppercase ${getStatusClass(
                                item.status,
                              )}`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <h3 className="font-headline text-headline-md text-on-surface">
                            {item.name} — {item.service}
                          </h3>
                          <p className="font-body text-body-sm text-espresso-muted tabular-nums">
                            {item.date} at {item.time} · {item.phone}
                            {item.notes ? ` · “${item.notes}”` : ''}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {item.status === 'Pending' && (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(item.ref, 'Confirmed')}
                              className="px-4 py-2 bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase tracking-wider hover:bg-espresso-muted cursor-pointer whitespace-nowrap"
                            >
                              Confirm
                            </button>
                          )}
                          {item.status === 'Confirmed' && (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(item.ref, 'Completed')}
                              className="px-4 py-2 bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase tracking-wider hover:bg-espresso-muted cursor-pointer whitespace-nowrap"
                            >
                              Mark Completed
                            </button>
                          )}
                          {item.status !== 'Cancelled' && item.status !== 'Completed' && (
                            <button
                              type="button"
                              onClick={() => onUpdateStatus(item.ref, 'Cancelled')}
                              className="px-4 py-2 border border-outline-variant bg-surface text-on-surface rounded-sm font-label text-label-sm uppercase tracking-wider hover:bg-secondary cursor-pointer whitespace-nowrap"
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            )}

            {/* TAB 2: CALENDAR & SLOTS */}
            {activeTab === 'calendar' && (
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 bg-surface-warm border border-outline-variant p-6 md:p-8 flex flex-col gap-6">
                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Opening Hours &amp; Salon Holidays
                    </h2>
                    <p className="font-body text-body-sm text-espresso-muted mt-1">
                      Blocked dates are immediately disabled on the public Appointment Booking calendar.
                    </p>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-md uppercase text-on-surface">
                      Studio Opening Hours
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={hoursDraft}
                        onChange={(e) => setHoursDraft(e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={handleSaveHours}
                        className="px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase tracking-widest hover:bg-espresso-muted cursor-pointer whitespace-nowrap"
                      >
                        {hoursSaved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </label>

                  <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
                    <span className="font-label text-label-md uppercase text-on-surface">
                      Block Unavailable Date
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={blockDateInput}
                        onChange={(e) => setBlockDateInput(e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={handleBlockDate}
                        className="px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase tracking-widest hover:bg-espresso-muted cursor-pointer whitespace-nowrap"
                      >
                        Block Date
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {settings.blockedDates.length === 0 ? (
                        <span className="font-body text-body-sm text-espresso-subtle">
                          No dates currently blocked.
                        </span>
                      ) : (
                        settings.blockedDates.map((d) => (
                          <span
                            key={d}
                            className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface border border-outline-variant font-mono text-mono-sm text-on-surface tabular-nums"
                          >
                            {d}
                            <button
                              type="button"
                              aria-label={`Unblock ${d}`}
                              onClick={() => handleUnblockDate(d)}
                              className="text-espresso-subtle hover:text-error cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 bg-surface-warm border border-outline-variant p-6 md:p-8 flex flex-col gap-6">
                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Available Appointment Slots
                    </h2>
                    <p className="font-body text-body-sm text-espresso-muted mt-1">
                      Add or remove daily time slots shown to clients during booking.
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSlotInput}
                      onChange={(e) => setNewSlotInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSlot();
                        }
                      }}
                      placeholder="e.g. 06:30 PM"
                      className="flex-1 px-4 py-2.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md text-on-surface focus:outline-none focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={handleAddSlot}
                      className="px-5 py-2.5 bg-primary text-on-primary rounded-sm font-label text-label-sm uppercase tracking-widest hover:bg-espresso-muted cursor-pointer whitespace-nowrap"
                    >
                      Add Slot
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {settings.slots.map((slot) => (
                      <div
                        key={slot}
                        className="px-3 py-2.5 bg-surface border border-outline-variant flex items-center justify-between gap-2"
                      >
                        <span className="font-body text-body-sm text-on-surface tabular-nums">
                          {slot}
                        </span>
                        <button
                          type="button"
                          aria-label={`Remove ${slot}`}
                          onClick={() => handleRemoveSlot(slot)}
                          className="text-espresso-subtle hover:text-error font-label text-label-sm cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* TAB 3: SERVICES */}
            {activeTab === 'services' && (
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 bg-surface-warm border border-outline-variant p-6 md:p-8 flex flex-col gap-5">
                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      Add New Service
                    </h2>
                    <p className="font-body text-body-sm text-espresso-muted mt-1">
                      Services marked active appear in Step 1 of the booking flow.
                    </p>
                  </div>

                  <form onSubmit={handleAddServiceSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-on-surface">
                        Service Name
                      </span>
                      <input
                        type="text"
                        required
                        value={newServiceName}
                        onChange={(e) => setNewServiceName(e.target.value)}
                        placeholder="e.g. Keratin Ritual"
                        className="px-4 py-2.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md focus:outline-none focus:border-primary"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-sm uppercase text-on-surface">
                        Short Description
                      </span>
                      <textarea
                        rows={2}
                        required
                        value={newServiceDesc}
                        onChange={(e) => setNewServiceDesc(e.target.value)}
                        placeholder="Brief editorial description"
                        className="px-4 py-2.5 bg-surface border border-outline-variant rounded-sm font-body text-body-md focus:outline-none focus:border-primary"
                      />
                    </label>
                    <button
                      type="submit"
                      className="py-3 bg-primary text-on-primary rounded-sm font-label text-label-md uppercase tracking-widest hover:bg-espresso-muted cursor-pointer"
                    >
                      Add to Catalog
                    </button>
                  </form>
                </div>

                <div className="lg:col-span-7 flex flex-col gap-4">
                  <h2 className="font-headline text-headline-md text-on-surface">
                    Active Service Catalog
                  </h2>
                  <div className="grid grid-cols-1 gap-3">
                    {services.map((svc) => (
                      <div
                        key={svc.id}
                        className="bg-surface border border-outline-variant p-5 flex items-center justify-between gap-4"
                      >
                        <div>
                          <h3 className="font-headline text-title-lg text-on-surface">{svc.name}</h3>
                          <p className="font-body text-body-sm text-espresso-muted mt-0.5">
                            {svc.desc}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleServiceActive(svc.id)}
                          className={`px-4 py-2 border border-outline-variant rounded-sm font-label text-label-sm uppercase cursor-pointer whitespace-nowrap shrink-0 ${
                            svc.active !== false
                              ? 'bg-surface-warm text-accent-deep'
                              : 'bg-surface-container text-espresso-subtle'
                          }`}
                        >
                          {svc.active !== false ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        </main>
      )}
    </div>
  );
}
