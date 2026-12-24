"use client";

import { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "vas_pwa_banner_dismissed_v1";

export function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIosGuide, setIsIosGuide] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV === "production") {
        navigator.serviceWorker.register("/sw.js").catch(() => {
          // Service worker registration failed silently
        });
      } else {
        // Unregister any previously registered SW in development to prevent stale HMR chunks
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((reg) => reg.unregister());
        });
        if ("caches" in window) {
          caches.keys().then((keys) => {
            keys.forEach((key) => caches.delete(key));
          });
        }
      }
    }

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;

    if (isStandalone) return;
    if (localStorage.getItem(DISMISS_KEY) === "1") return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    const ua = window.navigator.userAgent;
    const isIos = /iPad|iPhone|iPod/.test(ua);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
    if (isIos && isSafari) {
      const timer = window.setTimeout(() => {
        setIsIosGuide(true);
        setShowBanner(true);
      }, 4000);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener(
          "beforeinstallprompt",
          handleBeforeInstallPrompt
        );
      };
    }

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem(DISMISS_KEY, "1");
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label="Install Vijay and Sons App"
      className="fixed bottom-20 left-3 right-3 z-40 mx-auto max-w-md rounded-[16px] border border-[#A5E849]/35 bg-[#073B35] p-4 text-white shadow-2xl md:bottom-6 md:left-6 md:right-auto"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="font-heading text-sm font-bold text-white">
            Install Vijay &amp; Sons App
          </p>
          {isIosGuide ? (
            <p className="text-xs leading-relaxed text-[#E4F0E9]/85">
              Tap{" "}
              <Share
                className="mx-0.5 inline h-3.5 w-3.5 text-[#A5E849]"
                aria-hidden="true"
              />{" "}
              in Safari and choose{" "}
              <span className="font-semibold text-white">
                Add to Home Screen
              </span>{" "}
              for quick offline-ready access.
            </p>
          ) : (
            <p className="text-xs leading-relaxed text-[#E4F0E9]/85">
              Add Vijay and Sons to your home screen for faster access to
              invisible grills, sports nets, and quick quote enquiries.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss install banner"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {!isIosGuide && deferredPrompt && (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={handleInstall}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-[10px] bg-[#A5E849] px-3 py-2 font-heading text-xs font-semibold text-[#073B35] hover:bg-[#96DC37] cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Install App
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] border border-white/15 px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10 cursor-pointer"
          >
            Not now
          </button>
        </div>
      )}
    </div>
  );
}
