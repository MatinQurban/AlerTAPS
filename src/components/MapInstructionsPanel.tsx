import { useEffect } from "react";
import { HelpCircle, X } from "lucide-react";

interface MapInstructionsPanelProps {
  open: boolean;
  onToggle: () => void;
}

/** Top of slide panel + help FAB: below SiteHeader, gap, and map control row. Keep in sync with Index. */
const MAP_CONTROLS_TOP =
  "calc(var(--site-header-h,6rem) + 0.75rem + 3rem)";

/** Full map area below fixed header — dimmer covers map + bottom UI (e.g. Recent Reports). */
const backdropMapAreaStyle = {
  top: "var(--site-header-h, 6rem)",
  left: 0,
  right: 0,
  bottom: 0,
} as const;

/** Slide sheet: below header + map buttons; full height to bottom safe area. */
const sheetStripStyle = {
  top: MAP_CONTROLS_TOP,
  bottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
} as const;

/** Leaflet zoom is `position: bottomright` (~two ~34px tiles + margins). Sit the help FAB just above it. */
const HELP_FAB_BOTTOM =
  "calc(5.75rem + max(0.75rem, env(safe-area-inset-bottom, 0px)))";

const MapInstructionsPanel = ({ open, onToggle }: MapInstructionsPanelProps) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onToggle]);

  return (
    <>
      {/* Full-map dimmer (below site header only). Above Recent Reports (830), below map controls (850). */}
      <button
        type="button"
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        className={[
          "fixed z-[843] bg-black/40 transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
        style={backdropMapAreaStyle}
        onClick={onToggle}
      />

      {/* Slide-in sheet — above backdrop + recent reports */}
      <div
        className={[
          "fixed z-[844] flex min-h-0 w-[min(100%,22rem)] max-w-[calc(100vw-0.75rem)] flex-col overflow-hidden border-l border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out rounded-l-3xl",
          open ? "translate-x-0" : "translate-x-full pointer-events-none",
        ].join(" ")}
        style={{
          ...sheetStripStyle,
          right: 0,
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="map-instructions-title"
        aria-hidden={!open}
      >
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[color:var(--surface-border)] px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <HelpCircle
              size={18}
              className="shrink-0 text-[hsl(37_95%_55%)]"
              aria-hidden
            />
            <h2
              id="map-instructions-title"
              className="truncate text-sm font-semibold text-[color:var(--app-text)]"
            >
              How to use
            </h2>
          </div>
          <button
            type="button"
            onClick={onToggle}
            className="shrink-0 rounded-xl p-2 text-[color:var(--app-text-dim)] hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50"
            aria-label="Close instructions"
          >
            <X size={18} />
          </button>
        </div>

        <div
          id="map-instructions-content"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3"
        >
          <ul className="space-y-2 text-xs text-[color:var(--app-text)]/95 leading-relaxed list-disc pl-4 marker:text-[hsl(37_95%_55%)]">
            <li>
              <strong className="font-semibold">Report:</strong> tap anywhere to
              on campus to open report form. Delete your own reports by tapping
              it on the map (reports fade out and disappear after 2 hours).
            </li>
            <li>
              <strong className="font-semibold">Search:</strong> use the bar in
              the header to filter recent reports; pick a result to focus it on
              the map.
            </li>
            <li>
              <strong className="font-semibold">Recent reports:</strong> open
              the list at the lower left to browse all active reports by time;
              tap one to focus it on the map.
            </li>
            <li>
              <strong className="font-semibold">Campus:</strong> use{" "}
              <span className="whitespace-nowrap">View · …</span> (top right) to
              switch between main and coastal campus maps.
            </li>
            <li>
              <strong className="font-semibold">Map style:</strong> use{" "}
              <span className="whitespace-nowrap">Light / Dark</span> button to
              change the basemap color mode.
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

      {/* Help FAB — flush right, above Leaflet zoom (bottom right) */}
      <div
        className={[
          "fixed z-[845] pointer-events-none right-0",
          open ? "hidden" : "",
        ].join(" ")}
        style={{ bottom: HELP_FAB_BOTTOM, right: 0 }}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls="map-instructions-content"
          className="pointer-events-auto border-y border-l border-[color:var(--surface-border)] bg-[color:var(--surface-strong)] py-2.5 pl-2.5 pr-[max(0.5rem,env(safe-area-inset-right))] shadow-lg backdrop-blur-xl hover:bg-[color:var(--surface-hover)] active:bg-[color:var(--surface-press)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(37_95%_55%)]/50 rounded-l-2xl"
          aria-label="How to use the map"
        >
          <HelpCircle size={22} className="text-[hsl(37_95%_55%)]" aria-hidden />
        </button>
      </div>
    </>
  );
};

export default MapInstructionsPanel;
