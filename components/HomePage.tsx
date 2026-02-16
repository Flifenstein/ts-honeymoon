"use client";

import { useState, useCallback } from "react";
import Navbar from "./Navbar";
import TravelMap from "./TravelMap";
import Modal from "./Modal";
import CountryModal from "./CountryModal";
import InfoModal from "./InfoModal";
import { getCountryByName, type Country } from "@/lib/countries";
import { modalContents } from "@/lib/modals";

type ActiveModal =
  | { type: "country"; country: Country }
  | { type: "info"; id: string }
  | null;

export default function HomePage() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const handleCountryClick = useCallback((name: string) => {
    const country = getCountryByName(name);
    if (country) {
      setActiveModal({ type: "country", country });
    }
  }, []);

  const handleNavClick = useCallback((id: string) => {
    setActiveModal({ type: "info", id });
  }, []);

  const handleClose = useCallback(() => {
    setActiveModal(null);
  }, []);

  return (
    <>
      <Navbar onNavClick={handleNavClick} />
      <TravelMap onCountryClick={handleCountryClick} />

      <Modal isOpen={activeModal !== null} onClose={handleClose}>
        {activeModal?.type === "country" && (
          <CountryModal country={activeModal.country} />
        )}
        {activeModal?.type === "info" && modalContents[activeModal.id] && (
          <InfoModal content={modalContents[activeModal.id]} />
        )}
      </Modal>

      {/* Wedding date badge */}
      <div className="fixed bottom-4 right-4 z-30 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 border border-wedding-gold/30 shadow-sm">
        <span className="font-serif text-sm text-wedding-warm">
          ✨ 13.03.2027 ✨
        </span>
      </div>
    </>
  );
}
