import React, { createContext, useContext, useState, useCallback } from 'react';
import PackageDetailModal from '../components/PackageDetailModal';
import ReservationFormModal from '../components/ReservationFormModal';
import { getPackageById, getPackageByDestinationName } from '../data/packages';

const TravelContext = createContext(null);

export function TravelProvider({ children }) {
  const [packageModal, setPackageModal] = useState(null);
  const [reservationModal, setReservationModal] = useState(null);

  const openPackageModal = useCallback((packageOrIdOrDestination) => {
    let pkg = null;
    if (typeof packageOrIdOrDestination === 'object' && packageOrIdOrDestination?.id) {
      pkg = packageOrIdOrDestination;
    } else if (typeof packageOrIdOrDestination === 'string') {
      pkg = getPackageById(packageOrIdOrDestination) || getPackageByDestinationName(packageOrIdOrDestination);
    }
    setPackageModal(pkg);
  }, []);

  const closePackageModal = useCallback(() => setPackageModal(null), []);

  const openReservationForm = useCallback((packageData = null) => {
    setReservationModal(packageData || packageModal);
    setPackageModal(null);
  }, [packageModal]);

  const closeReservationForm = useCallback(() => setReservationModal(null), []);

  const openWhatsApp = useCallback((packageData) => {
    const pkg = packageData || packageModal;
    const text = pkg?.name
      ? `Hola, me interesa consultar sobre: ${pkg.name}`
      : 'Hola, me gustaría recibir información sobre sus paquetes de viaje.';
    const msg = encodeURIComponent(text);
    const phone = '5491112345678';
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank', 'noopener,noreferrer');
  }, [packageModal]);

  return (
    <TravelContext.Provider
      value={{
        openPackageModal,
        closePackageModal,
        openReservationForm,
        closeReservationForm,
        openWhatsApp
      }}
    >
      {children}
      <PackageDetailModal
        packageData={packageModal}
        onClose={closePackageModal}
        onReservar={openReservationForm}
        onWhatsApp={openWhatsApp}
      />
      {reservationModal !== null && (
        <ReservationFormModal
          packageData={reservationModal}
          onClose={closeReservationForm}
          onSubmit={() => {}}
        />
      )}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error('useTravel must be used within TravelProvider');
  return ctx;
}
