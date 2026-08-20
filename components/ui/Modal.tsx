"use client";

type ModalProps = {
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modal({ onClose, children }: ModalProps) {
  return (
    <>
      {/* overlay - covers the whole screen, closes on click */}
      <div onClick={onClose} className="fixed inset-0 bg-black/70 z-50" />

      <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
        <div className="pointer-events-auto bg-black border border-gold/30 max-w-lg w-full p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gold cursor-pointer"
          >
            ✕
          </button>

          {children}
        </div>
      </div>
    </>
  );
}
