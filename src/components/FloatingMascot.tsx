import React from "react";

interface Props {
  onClick?: () => void;
}

const FloatingMascot: React.FC<Props> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 left-6 z-50"
      aria-label="Mascot Button"
    >
      {/* Cute paw emoji or image */}
      <div className="w-16 h-16 rounded-full bg-white shadow-lg border flex items-center justify-center hover:scale-105 transition-transform">
        🐾
      </div>
    </button>
  );
};

export default FloatingMascot;
