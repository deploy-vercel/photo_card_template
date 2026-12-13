import { Studio } from "@/components/studio/Studio";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#0b0f14]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 20% 0%, rgba(16,185,129,0.16), transparent 70%), radial-gradient(ellipse 50% 60% at 85% 0%, rgba(14,165,233,0.14), transparent 70%)",
        }}
      />
      <header className="relative mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-3 px-3 pt-6 sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-sky-500 text-xl font-bold text-slate-950 shadow-lg shadow-emerald-500/30">
            ফ
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight text-white sm:text-2xl">
              নির্বাচনী ফটোকার্ড স্টুডিও
            </h1>
            <p className="text-xs text-slate-400 sm:text-sm">
              ছবি দিন, বার্তা লিখুন – ১৪টি পেশাদার ডিজাইন উচ্চ রেজোলিউশনে ডাউনলোড করুন
            </p>
          </div>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
          সম্পূর্ণ ব্রাউজারে প্রসেস হয় · কোনো ছবি সার্ভারে যায় না
        </span>
      </header>
      <div className="relative">
        <Studio />
      </div>
    </div>
  );
}
