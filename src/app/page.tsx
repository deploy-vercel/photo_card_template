import { Studio } from "@/components/studio/Studio";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#080b10]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 15% 0%, rgba(16,185,129,0.18), transparent 70%), radial-gradient(ellipse 50% 60% at 90% 0%, rgba(14,165,233,0.16), transparent 70%), radial-gradient(ellipse 40% 40% at 55% 0%, rgba(168,85,247,0.08), transparent 70%)",
        }}
      />
      <div className="relative">
        <Studio />
      </div>
    </div>
  );
}

