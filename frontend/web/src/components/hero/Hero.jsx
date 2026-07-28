import CrystalHologram from "./CrystalHologram";
import FloatingStats from "./FloatingStats";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center pt-20">

      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-12 px-10">

        {/* Left */}
        <div className="flex flex-col justify-center">

          <p className="mb-3 text-2xl font-semibold tracking-wider text-cyan-300">
            THE FUTURE OF
          </p>

          <h1 className="text-8xl font-black leading-none">
            <span className="bg-gradient-to-r from-cyan-300 to-purple-500 bg-clip-text text-transparent">
              CRICKET
            </span>
          </h1>

          <h2 className="mt-2 text-6xl font-black text-white">
            HAS BEEN
          </h2>

          <h2 className="text-6xl font-black text-cyan-300">
            SUMMONED
          </h2>

          <p className="mt-8 text-xl text-gray-400">
            AI Powered Cricket Platform
          </p>

          <div className="mt-10 flex gap-5">

            <button className="rounded-xl border border-purple-500 bg-purple-600 px-10 py-4 font-bold shadow-[0_0_40px_rgba(139,92,246,.5)] transition hover:scale-105">
              START JOURNEY
            </button>

            <button className="rounded-xl border border-cyan-500 bg-cyan-500/10 px-10 py-4 text-cyan-300 transition hover:bg-cyan-500/20">
              WATCH DEMO
            </button>

          </div>

        </div>

        {/* Right */}
        <div className="relative flex items-center justify-center">
            <CrystalHologram />
            <FloatingStats />
        </div>

      </div>

    </section>
  );
}