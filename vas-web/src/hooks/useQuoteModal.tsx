"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { ServiceOptionValue } from "@/types";

interface QuoteContextValue {
  isOpen: boolean;
  defaultService: ServiceOptionValue;
  openQuoteModal: (service?: ServiceOptionValue) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultService, setDefaultService] =
    useState<ServiceOptionValue>("Invisible Grills");

  const openQuoteModal = useCallback((service?: ServiceOptionValue) => {
    if (service) {
      setDefaultService(service);
    }
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteContext.Provider
      value={{ isOpen, defaultService, openQuoteModal, closeQuoteModal }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used inside QuoteProvider");
  }
  return ctx;
}
