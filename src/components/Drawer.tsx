import { X } from "lucide-react";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxWidthClassName?: string; // e.g. "max-w-md"
  showCloseButton?: boolean;
}

const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  maxWidthClassName = "max-w-md",
  showCloseButton = true,
}: DrawerProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000]"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Drawer"}
    >
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-label="Close drawer"
      />

      {/* Panel */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ animation: "alerDrawerIn 240ms ease-out both" }}
      >
        <div
          className={[
            "w-full mx-auto",
            maxWidthClassName,
            "bg-[color:var(--surface)] backdrop-blur-xl",
            "border border-[color:var(--surface-border)]",
            "rounded-t-3xl shadow-2xl",
            "overflow-hidden",
          ].join(" ")}
        >
          <div className="relative px-5 pt-4 pb-3">
            <div className="w-12 h-1.5 bg-white/15 rounded-full mx-auto" />
            {title ? (
              <div className="mt-3 flex items-start justify-between gap-3">
                <h2 className="text-base font-semibold text-[color:var(--app-text)]">
                  {title}
                </h2>
                {showCloseButton && (
                  <button
                    type="button"
                    className="p-2 rounded-xl hover:bg-black/5 transition-colors text-[color:var(--app-text)]"
                    onClick={onClose}
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ) : showCloseButton ? (
              <div className="absolute right-3 top-3">
                <button
                  type="button"
                  className="p-2 rounded-xl hover:bg-black/5 transition-colors text-[color:var(--app-text)]"
                  onClick={onClose}
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            ) : null}
          </div>

          <div className="px-5 pb-6">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Drawer;

