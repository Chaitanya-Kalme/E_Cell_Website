import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";
import SplitHeading from "../SplitHeading";
import EventCard27 from "./EventCard27";
import { highlightedEvents } from "@/context/E-Summit-27/homeData";
import { BASE } from "@/context/E-Summit-27/constants";

export default function HighlightedEvents() {
  return (
    <section
      id="events"
      aria-labelledby="e27-events-title"
      className="e27-section e27-section-bg px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
      style={{ containIntrinsicSize: "auto 1100px" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <SplitHeading id="e27-events-title" className="e27-heading text-4xl sm:text-6xl">
              Highlighted <span className="text-white">events</span>
            </SplitHeading>
            <p className="mt-4 text-sm text-emerald-200">All events are free for everyone.</p>
          </div>
          <Link href={`${BASE}/events`} className="e27-btn e27-btn-ghost">
            View all events <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ul className="e27-event-grid">
          {highlightedEvents.map((ev, i) => (
            <li key={ev.title}>
              <Reveal delay={(i % 3) * 0.07} className="h-full">
                <EventCard27 event={ev} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
