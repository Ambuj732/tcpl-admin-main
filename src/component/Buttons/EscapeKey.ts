"use client";
const EscapeKey = ({
  Modal,
  onClose,
}: {
  Modal: boolean;
  onClose: () => void;
}) => {
  const handleEscKey = (event: KeyboardEvent) => {
    if (event.key === "Escape" && Modal) {
      onClose();
    }
  };

  document.addEventListener("keydown", handleEscKey);
  return () => {
    document.removeEventListener("keydown", handleEscKey);
  };
};

export default EscapeKey;
