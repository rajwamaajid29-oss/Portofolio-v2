import { useEffect } from "react";

export const ease = [0.22, 1, 0.36, 1];

// Kunci scroll + tutup dengan Escape untuk semua modal
export function useModal(open, onClose) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", key);
    };
  }, [open, onClose]);
}
