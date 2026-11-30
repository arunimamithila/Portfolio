import { useEffect, useState } from "react";

const formatDhakaTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  }).format(new Date());

function useDhakaTime() {
  const [time, setTime] = useState(formatDhakaTime);

  useEffect(() => {
    const id = setInterval(() => setTime(formatDhakaTime()), 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function Footer() {
  const time = useDhakaTime();

  return (
    <footer className="border-t border-graphite-line px-6 py-8 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-xs uppercase tracking-[0.12em] text-bone-dim sm:flex-row sm:justify-between">
        <span className="font-serif text-sm italic normal-case tracking-normal text-bone">Mithila</span>
        <span>Design / Code / Experiment</span>
        <span className="flex items-center gap-3">
          {time && <span>Dhaka — {time}</span>}
          <span>© 2026</span>
        </span>
      </div>
    </footer>
  );
}
