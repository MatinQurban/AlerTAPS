import SiteHeader from "../components/SiteHeader";

const Feedback = () => {
  return (
    <div className="min-h-screen bg-[hsl(222_47%_11%)] text-white">
      <SiteHeader showSearch={false} />
      <main className="pt-20 px-4 mx-auto max-w-3xl">
        <h1 className="text-2xl font-extrabold tracking-tight">
          Submit feedback / Contact
        </h1>
        <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-sm text-white/70 leading-relaxed">
            Email me below or reach out on instagram @ma.tinqur......
            Your feedback is super valuable, so please share any thoughts, suggestions, or issues you have! 🙏
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="mailto:mqbanz@gmail.com"
              className="inline-flex items-center px-4 py-2 rounded-2xl bg-[hsl(37_95%_55%)] text-[hsl(222_47%_11%)] font-bold hover:bg-[hsl(34_94%_50%)]"
            >
              Email
            </a>
            <a
              href="/"
              className="inline-flex items-center px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-white/85 hover:bg-white/7"
            >
              Back to map
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Feedback;

