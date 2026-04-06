import { NavLink } from "react-router-dom";
import { X } from "lucide-react";

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navActiveUnderline =
  "underline decoration-[hsl(37_95%_55%)] decoration-2 underline-offset-8";

const drawerNavClass = ({ isActive }: { isActive: boolean }) =>
  [
    "px-4 py-3 rounded-2xl hover:bg-black/5 border border-[color:var(--surface-border)] font-semibold transition-colors",
    isActive
      ? `text-[color:var(--app-text)] ${navActiveUnderline}`
      : "text-[color:var(--app-text)]/85",
  ].join(" ");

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
        className="absolute right-0 top-0 h-full w-[85vw] max-w-[320px] bg-[color:var(--surface-strong)] backdrop-blur-xl border-l border-[color:var(--surface-border)] shadow-2xl p-4"
      >
        <div className="flex items-center justify-between">
          <div className="text-sm font-extrabold tracking-tight text-[color:var(--app-text)]">
            Menu
          </div>
          <button
            type="button"
            className="p-2 rounded-xl hover:bg-black/5 transition-colors text-[color:var(--app-text)]"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-4 flex flex-col gap-2">
          <NavLink to="/" end onClick={onClose} className={drawerNavClass}>
            Map
          </NavLink>
          <NavLink to="/devlog" onClick={onClose} className={drawerNavClass}>
            DevNotes
          </NavLink>
          <NavLink to="/feedback" onClick={onClose} className={drawerNavClass}>
            Feedback / Contact
          </NavLink>
        </nav>
      </div>
    </div>
  );
};

export default SideMenu;

