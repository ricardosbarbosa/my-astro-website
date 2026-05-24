import { useState } from "react";

export default function Like() {
  const [likes, setLikes] = useState(147);

  return (
    <button
      type="button"
      onClick={() => setLikes((current) => current + 1)}
      className="group relative overflow-hidden rounded-full border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-black text-accent shadow-[0_0_35px_rgba(239,107,53,0.12)] transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-paper"
      aria-label="Like Ricardo Barbosa's portfolio"
    >
      <span className="relative z-10">Endorse this profile · {likes}</span>
      <span className="absolute inset-0 -translate-x-full bg-paper/35 transition group-hover:translate-x-full" />
    </button>
  );
}
