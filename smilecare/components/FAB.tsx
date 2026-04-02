"use client";

export default function FAB() {
  return (
    <a
      href="#booking"
      className="fixed bottom-8 right-8 bg-primary text-on-primary w-14 h-14 rounded-full flex items-center justify-center ambient-shadow hover:scale-110 active:scale-95 transition-all z-40"
    >
      <span
        className="material-symbols-outlined"
        style={{ fontVariationSettings: "'FILL' 1" }}
      >
        calendar_today
      </span>
    </a>
  );
}
