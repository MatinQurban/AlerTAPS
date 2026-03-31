import { Link } from "react-router-dom";
import { X } from "lucide-react";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SideMenu = ({ isOpen, onClose }: SideMenuProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000]"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-label="Close menu"
      />

      {/* Panel */}
      <div
        className="absolute right-0 top-0 h-full w-[85vw] max-w-[320px] bg-[hsl(222_47%_11%)]/60 backdrop-blur-xl border-l border-white/10 shadow-2xl p-4"
      >
        <div className="flex items-center justify-between">
          <div className="text-sm font-extrabold tracking-tight text-white">
            Menu
          </div>
          <button
            type="button"
            className="p-2 rounded-xl hover:bg-white/5 transition-colors text-white/90"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-4 flex flex-col gap-2">
          <Link
            to="/"
            onClick={onClose}
            className="px-4 py-3 rounded-2xl hover:bg-white/5 border border-white/10 text-white/85 font-semibold"
          >
            Map
          </Link>
          <Link
            to="/devlog"
            onClick={onClose}
            className="px-4 py-3 rounded-2xl hover:bg-white/5 border border-white/10 text-white/85 font-semibold"
          >
            DevNotes
          </Link>
          <Link
            to="/about"
            onClick={onClose}
            className="px-4 py-3 rounded-2xl hover:bg-white/5 border border-white/10 text-white/85 font-semibold"
          >
            About
          </Link>
          <Link
            to="/feedback"
            onClick={onClose}
            className="px-4 py-3 rounded-2xl hover:bg-white/5 border border-white/10 text-white/85 font-semibold"
          >
            Feedback / Contact
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default SideMenu;

