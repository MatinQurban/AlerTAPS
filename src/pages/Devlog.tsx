import SiteHeader from "../components/SiteHeader";

const Devlog = () => {
  const devlogMarkdown = `# AlerTAPS Devlog

---

## TODO (Next)

- [ ] Better marker UI (custom SVG, category colors)
- [ ] Marker clustering at lower zoom levels
- [ ] Report details drawer: show recent activity / history
- [ ] Add "Report reviewed" state (optional moderation flow)
- [ ] Add "Edit/Delete my report" (if/when users/auth exist)

## In Progress

- [x] Campus-locked map + bounds validation (initial)
- [x] Frosted bottom drawers for forms/search/details
- [x] High-contrast dark mode (HSL slate-900 / amber-500)
- [x] Simple user identity system (anonymous slug)
- [x] Soft placement bounds, prevents placing markers outside campus area.

## Ideas (Parking Enforcement UX)

- [ ] Quick filters: type (truck/motorcycle/foot/other)
- [ ] Proximity mode: highlight nearest active reports
- [ ] Accessibility pass: keyboard navigation + contrast audits

## Notes

### 2026-03-30
- Switching from infinite world map to a campus-locked. I don't want reports all the way in fkn bakersfield lol.
- Add soft placement bounds, prevents placing markers outside campus area.
`;

  return (
    <div className="min-h-screen bg-[hsl(222_47%_11%)] text-white">
      <SiteHeader showSearch={false} />
      <main className="pt-20 px-4 mx-auto max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight">Devlog</h1>

        <p className="mt-2 text-sm text-white/70 leading-relaxed">
        Features, notes, thoughts, ideas, etc. feedback welcome.
        </p>

        <pre
          className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/10 overflow-auto text-[13px] text-white/80 leading-relaxed font-mono"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {devlogMarkdown}
        </pre>
      </main>
    </div>
  );
};

export default Devlog;

