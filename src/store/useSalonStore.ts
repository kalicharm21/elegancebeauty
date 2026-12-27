import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  getDefaultAppointments,
  STORAGE_KEYS,
} from '../data/salonData';
import { AppointmentRecord, AppointmentStatus, ServiceItem, StudioSettings } from '../types';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useSalonStore() {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => {
    const saved = readJson<AppointmentRecord[] | null>(STORAGE_KEYS.APPOINTMENTS, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    const defaults = getDefaultAppointments();
    try {
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(defaults));
    } catch {
      // ignore storage quota errors
    }
    return defaults;
  });

  const [services, setServices] = useState<ServiceItem[]>(() => {
    const saved = readJson<ServiceItem[] | null>(STORAGE_KEYS.SERVICES, null);
    if (Array.isArray(saved) && saved.length > 0) return saved;
    try {
      localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(DEFAULT_SERVICES));
    } catch {
      // ignore storage quota errors
    }
    return DEFAULT_SERVICES;
  });

  const [settings, setSettings] = useState<StudioSettings>(() => {
    const saved = readJson<Partial<StudioSettings> | null>(STORAGE_KEYS.SETTINGS, null);
    return saved ? { ...DEFAULT_SETTINGS, ...saved } : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.APPOINTMENTS) {
        const next = readJson<AppointmentRecord[]>(STORAGE_KEYS.APPOINTMENTS, getDefaultAppointments());
        setAppointments(Array.isArray(next) ? next : []);
      } else if (event.key === STORAGE_KEYS.SERVICES) {
        const next = readJson<ServiceItem[]>(STORAGE_KEYS.SERVICES, DEFAULT_SERVICES);
        setServices(Array.isArray(next) ? next : DEFAULT_SERVICES);
      } else if (event.key === STORAGE_KEYS.SETTINGS) {
        const next = readJson<Partial<StudioSettings>>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
        setSettings({ ...DEFAULT_SETTINGS, ...next });
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addAppointment = useCallback((record: AppointmentRecord) => {
    setAppointments((prev) => {
      const next = [record, ...prev];
      try {
        localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const updateAppointmentStatus = useCallback((ref: string, status: AppointmentStatus) => {
    setAppointments((prev) => {
      const next = prev.map((item) => (item.ref === ref ? { ...item, status } : item));
      try {
        localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const updateSettings = useCallback((updater: (prev: StudioSettings) => StudioSettings) => {
    setSettings((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const addService = useCallback((name: string, desc: string) => {
    const newItem: ServiceItem = {
      id: `svc-${Date.now()}`,
      name,
      icon: 'spa',
      desc,
      active: true,
    };
    setServices((prev) => {
      const next = [...prev, newItem];
      try {
        localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  const toggleServiceActive = useCallback((id: string) => {
    setServices((prev) => {
      const next = prev.map((svc) => (svc.id === id ? { ...svc, active: !svc.active } : svc));
      try {
        localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  return {
    appointments,
    services,
    activeServices: services.filter((s) => s.active !== false),
    settings,
    addAppointment,
    updateAppointmentStatus,
    updateSettings,
    addService,
    toggleServiceActive,
  };
}
