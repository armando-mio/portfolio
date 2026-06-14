export default function Header() {
  return (
    <header className="relative w-full h-full bg-transparent flex flex-col items-center justify-center px-8 py-6 md:py-8 overflow-hidden" role="banner">
      {/* Title */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none text-center text-zinc-900">
          Armando Mio
        </h1>
        <p className="text-xs md:text-sm font-medium tracking-[0.2em] text-zinc-500 uppercase text-center mt-1">
          Full Stack Engineer & Aspiring Sports Data Scientist
        </p>
      </div>
    </header>
  );
}
