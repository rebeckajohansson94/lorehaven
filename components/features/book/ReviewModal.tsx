"use client";

import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

type ReviewModalProps = {
  onClose: () => void;
};

export default function ReviewModal({ onClose }: ReviewModalProps) {
  return (
    <Modal onClose={onClose}>
      <p className="text-sm italic text-gold">Write a review</p>
      <h2 className="text-2xl">Book title</h2>
      <p className="italic text-gray-300 mb-4">Author name</p>

      <div className="border-t border-gold/20 pt-4 mb-4">
        <p className="text-xs text-gold tracking-widest uppercase mb-2">
          Your rating
        </p>
        <span className="text-gold text-xl">☆ ☆ ☆ ☆ ☆</span>
      </div>

      <div className="mb-6">
        <p className="text-xs text-gold tracking-widest uppercase mb-2">
          Your review
        </p>
        <textarea
          placeholder="Write your thoughts here....."
          rows={5}
          className="w-full bg-transparent border border-gold/30 p-3 text-white placeholder:text-gray-500"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={onClose}
          className="text-sm text-gold underline cursor-pointer"
        >
          Cancel
        </button>
        <Button variant="filled">Submit review</Button>
      </div>
    </Modal>
  );
}
