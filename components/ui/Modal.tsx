"use client";

import { X } from "lucide-react";

type ModalProps = {
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ onClose, children }: ModalProps) {
  return (
    <>
      {/* overlay, covers the whole screen, closes on click */}
      <div onClick={onClose} className="fixed inset-0 bg-black/70 z-50" />

      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
        <div className="pointer-events-auto bg-black border border-gold/30 max-w-lg w-full p-8 relative">
          {/* aria-label tells screen readers what the icon button does, since it has no text. */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 text-gold hover:text-cream transition-colors cursor-pointer"
          >
            <X aria-hidden className="size-5" />
          </button>

          {children}
        </div>
      </div>
    </>
  );
}
