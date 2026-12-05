"use client";

import { X } from "lucide-react";

type ModalProps = {
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ onClose, children }: ModalProps) {
  return (
    <>
      {/* a dark, slightly blurred layer over the page. clicking outside closes the modal. */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-50"
      />

      <div className="fixed inset-0 flex items-center justify-center z-50 px-4 pointer-events-none">
        {/* role and aria-modal tell screen readers that this is a dialog on top of the page. */}
        <div
          role="dialog"
          aria-modal="true"
          className="pointer-events-auto relative w-full max-w-lg p-8 bg-night border border-gold/40 shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
        >
          {/* aria-label tells screen readers what the button does, since it only shows an icon. */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 text-gold hover:text-cream transition-colors duration-300 cursor-pointer"
          >
            <X aria-hidden className="size-5" />
          </button>

          {children}
        </div>
      </div>
    </>
  );
}
