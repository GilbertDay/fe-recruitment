export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/20 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl p-8 md:p-12 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-blue-500/10 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Tailwind is Back
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Experience a beautiful, premium design built using Tailwind CSS v4. Clean utilities, modern features, and exceptional performance.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-105 transition-all shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.8)] border-none cursor-pointer">
            Get Started
          </button>
          <button className="px-8 py-4 rounded-full font-semibold text-white bg-transparent border border-white/20 hover:bg-white/10 hover:scale-105 transition-all cursor-pointer">
            Documentation
          </button>
        </div>
      </div>
    </main>
  );
}
