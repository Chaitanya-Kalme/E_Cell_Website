import { ArrowUpRight } from "lucide-react";
import EventConstellation from "./EventConstellation";
import { asset } from "@/context/E-Summit-27/constants";
import type { HighlightedEvent } from "@/context/E-Summit-27/homeData";

export default function EventCard27({ event: ev, showImage = false }: { event: HighlightedEvent; showImage?: boolean }) {
  const registrationUrl = /^https?:\/\//i.test(ev.registrationUrl.trim()) ? ev.registrationUrl.trim() : "";
  return (
    <article id={ev.id} className="e27-card e27-event-card group scroll-mt-28">
      {showImage && <img src={asset(ev.image)} alt={ev.title} width={640} height={360} loading="lazy" decoding="async" className="mb-5 aspect-video w-full rounded-xl object-cover" />}
      <div className="flex items-center justify-between gap-3">
        <span className="e27-event-category">{ev.category}</span>
        <EventConstellation category={ev.tag} />
      </div>
      <h3>{ev.title}</h3>
      <p>{ev.description}</p>
      <span className="mt-5 self-start rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">Free for all · ₹0</span>
      {registrationUrl ? (
        <a href={registrationUrl} target="_blank" rel="noopener noreferrer" className="e27-btn e27-btn-primary mt-5 self-start">
          Register Now <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      ) : (
        <button type="button" disabled className="e27-btn e27-btn-ghost mt-5 self-start cursor-not-allowed opacity-60">Registration opening soon</button>
      )}
    </article>
  );
}
