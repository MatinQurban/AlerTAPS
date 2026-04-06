import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface MapInstructionsPanelProps {
  open: boolean;
  onToggle: () => void;
}

/**
 * Panel is fixed to the bottom; cap height using the live header height so the
 * toggle row never sits under the fixed header. Content scrolls inside.
 */
const panelMaxHeight =
  "max-h-[calc(100dvh-var(--site-header-h,6rem)-0.5rem-max(0.75rem,env(safe-area-inset-bottom,0px)))]";
/** ~toggle row (py + line + icon); subtract from panel max for scroll region only */
const instructionsScrollMaxHeight =
  "max-h-[calc(100dvh-var(--site-header-h,6rem)-0.5rem-max(0.75rem,env(safe-area-inset-bottom,0px))-3.25rem)]";

const MapInstructionsPanel = ({ open, onToggle }: MapInstructionsPanelProps) => {
  return (
    <div
      className={[
        "fixed left-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[840] pointer-events-auto",
        "max-w-md w-[min(28rem,calc(100vw-6.5rem))] sm:w-[min(28rem,calc(100vw-5rem))]",
        panelMaxHeight,
      ].join(" ")}
    >
      <div className="rounded-2xl bg-[color:var(--surface-strong)] border border-[color:var(--surface-border)] backdrop-blur-xl shadow-lg overflow-hidden flex flex-col max-h-full">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls="map-instructions-content"
          className="w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50 shrink-0"
        >
          <span className="flex items-center gap-2 min-w-0">
            <HelpCircle
              size={18}
              className="shrink-0 text-[hsl(37_95%_55%)]"
              aria-hidden
            />
            <span className="text-sm font-semibold text-[color:var(--app-text)] truncate">
              How to use
            </span>
          </span>
          {open ? (
            <ChevronUp size={18} className="shrink-0 text-[color:var(--app-text-dim)]" />
          ) : (
            <ChevronDown size={18} className="shrink-0 text-[color:var(--app-text-dim)]" />
          )}
        </button>

        <div
          id="map-instructions-content"
          hidden={!open}
          className={[
            "overflow-y-auto overscroll-contain px-3 pb-3 pt-0 border-t border-[color:var(--surface-border)]",
            open ? instructionsScrollMaxHeight : "",
          ].join(" ")}
        >
          <ul className="mt-2 space-y-2 text-xs text-[color:var(--app-text)]/95 leading-relaxed list-disc pl-4 marker:text-[hsl(37_95%_55%)]">
            <li>
              <strong className="font-semibold">Report:</strong> tap anywhere
              to on campus to open report form. Delete your own reports by 
              tapping it on the map (reports fade out and disappear after 2 hours).
            </li>
            <li>
              <strong className="font-semibold">Search:</strong> use the bar in
              the header to filter recent reports; pick a result to focus it on
              the map.
            </li>
            <li>
              <strong className="font-semibold">Campus:</strong> use{" "}
              <span className="whitespace-nowrap">View · …</span> (top right) to
              switch between main and coastal campus maps.
            </li>
            <li>
              <strong className="font-semibold">Map style:</strong> use{" "}
              <span className="whitespace-nowrap">Light / Dark</span> button
              to change the basemap color mode.
            </li>
            <li>
              <strong className="font-semibold">Your location:</strong> the blue
              dot shows GPS when your browser allows it.
            </li>
            <li>
              <strong className="font-semibold">More pages:</strong> use the menu
              on mobile or the links in the header on desktop (DevNotes,
              Feedback).
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MapInstructionsPanel;
