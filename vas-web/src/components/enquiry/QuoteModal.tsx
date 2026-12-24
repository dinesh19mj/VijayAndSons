"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useQuoteModal } from "@/hooks/useQuoteModal";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";

export function QuoteModal() {
  const { isOpen, defaultService, closeQuoteModal } = useQuoteModal();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuoteModal();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeQuoteModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuoteModal}
            className="fixed inset-0 bg-[#062E29]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[24px] bg-[#F6F8F3] shadow-2xl sm:rounded-[24px]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DCE6DE] bg-[#073B35] px-5 py-4 text-white sm:px-7">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A5E849]">
                  Vijay and Sons
                </p>
                <h2
                  id="quote-modal-title"
                  className="font-heading text-lg font-bold sm:text-xl"
                >
                  Request a Free Customized Quote
                </h2>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close quote modal"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <EnquiryForm
                defaultService={defaultService}
                compact
                onSuccessClose={closeQuoteModal}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
