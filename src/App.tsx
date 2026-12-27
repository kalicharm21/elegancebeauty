import { useState } from 'react';
import { AppRoute } from './types';
import { useSalonStore } from './store/useSalonStore';
import { Homepage } from './pages/Homepage';
import { BookingPage } from './pages/BookingPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  const {
    appointments,
    services,
    activeServices,
    settings,
    addAppointment,
    updateAppointmentStatus,
    updateSettings,
    addService,
    toggleServiceActive,
  } = useSalonStore();

  const navigateHome = () => {
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateBooking = (serviceName?: string) => {
    setPreselectedService(serviceName);
    setRoute('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateAdmin = () => {
    setRoute('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (route === 'booking') {
    return (
      <BookingPage
        services={activeServices}
        settings={settings}
        appointments={appointments}
        initialService={preselectedService}
        onAddAppointment={addAppointment}
        onBackHome={navigateHome}
      />
    );
  }

  if (route === 'admin') {
    return (
      <AdminPage
        appointments={appointments}
        services={services}
        settings={settings}
        onUpdateStatus={updateAppointmentStatus}
        onUpdateSettings={updateSettings}
        onAddService={addService}
        onToggleServiceActive={toggleServiceActive}
        onBackHome={navigateHome}
      />
    );
  }

  return (
    <Homepage
      openingHours={settings.openingHours}
      onNavigateBooking={navigateBooking}
      onNavigateAdmin={navigateAdmin}
    />
  );
}
