import SiteHeader from "../components/SiteHeader";

const About = () => {
  return (
    <div className="min-h-screen bg-[hsl(222_47%_11%)] text-white">
      <SiteHeader showSearch={false} />
      <main className="pt-20 px-4 mx-auto max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight">
          About AlerTAPS
        </h1>
        <p className="mt-4 text-white/70 leading-relaxed">
          AlerTAPS is a community safety map for parking enforcement sightings.
          Users can report what they see and view active alerts on a live map.
        </p>

        <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-sm font-semibold text-white/90">
            Design goals
          </p>
          <p className="mt-2 text-sm text-white/70 leading-relaxed">
            High contrast for outdoor readability, quick actions via bottom-sheet
            drawers, and lightweight reporting that works in the background.
          </p>
        </div>
      </main>
    </div>
  );
};

export default About;

