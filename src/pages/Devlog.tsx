import SiteHeader from "../components/SiteHeader";

const Devlog = () => {
  return (
    <div className="min-h-screen bg-[hsl(222_47%_11%)] text-white">
      <SiteHeader showSearch={false} />
      <main className="pt-20 px-4 mx-auto max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight">Devlog</h1>
        <div className="mt-6 space-y-4">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-sm font-semibold text-white/90">
              Drawer UI overhaul
            </p>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              Upgraded the map page with frosted-glass bottom drawers, a full
              header layout, and high-contrast controls for sunlight
              readability.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-sm font-semibold text-white/90">
              Search + focus
            </p>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              Added search over active reports, with results that focus the
              map and show an actionable report details panel.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Devlog;

