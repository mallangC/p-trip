import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center min-h-screen bg-linear-to-b from-sky-400 via-sky-300 to-sky-100 relative overflow-hidden">
      <div className="absolute top-16 left-12 w-40 h-40 bg-white/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-24 right-10 w-56 h-56 bg-sky-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center px-6 max-w-lg">
        <div className="text-7xl animate-bounce">✈️</div>

        <h1 className="text-5xl sm:text-7xl font-black text-white drop-shadow-lg leading-tight tracking-tight">
          P들아<br />놀러가자!
        </h1>

        <p className="text-lg sm:text-xl text-white/90 font-medium leading-relaxed">
          어디로 떠날지 모르겠다고?<br />
          딱 맞는 여행 일정을 짜드릴게요! 🗺️
        </p>

        <Link
          href="/plan"
          className="mt-4 px-10 py-4 bg-white text-sky-600 font-black text-xl rounded-full shadow-xl hover:shadow-2xl hover:scale-105 active:scale-100 transition-all duration-200"
        >
          여행 떠나볼까? 🚀
        </Link>

        {/*<p className="text-white/60 text-sm mt-2">*/}
        {/*  ✨ Gemini AI 기반 맞춤 여행 일정*/}
        {/*</p>*/}
      </div>
    </main>
  );
}
