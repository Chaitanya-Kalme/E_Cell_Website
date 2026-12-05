import type { Metadata } from "next";
import { BedDouble, Mail, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/E-Summit-27/Reveal";
import SplitHeading from "@/components/E-Summit-27/SplitHeading";
import { EVENT_DATES, VENUE, CONTACT_EMAIL } from "@/context/E-Summit-27/constants";

export const metadata: Metadata = { title: "Accommodation | E-Summit'27 | IIT Ropar", description: "Accommodation information for E-Summit'27 visitors and participants." };

// Add verified booking form URLs once the hospitality team releases them.
const bookings = [
  { title: "Participants", description: "For registered competition, showcase and summit participants who require a stay during the event.", url: "" },
  { title: "Visitors", description: "For visitors travelling to IIT Ropar for the summit and its activities.", url: "" },
];

export default function AccommodationPage() {
  return (
    <main id="top" className="px-4 pb-24 pt-36 sm:px-6 lg:px-8 lg:pt-44">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="e27-label mb-4">{EVENT_DATES} · {VENUE}</p>
          <SplitHeading className="e27-heading text-4xl sm:text-6xl">Accommodation</SplitHeading>
          <p className="mx-auto mt-6 max-w-2xl text-[var(--e27-muted)]">Planning your visit? Booking details, availability, charges and check-in instructions will be announced by the hospitality team.</p>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {bookings.map((booking) => <Reveal key={booking.title} className="h-full"><article className="e27-card flex h-full flex-col items-start gap-5 p-8">
            <BedDouble size={36} className="text-[var(--e27-lavender)]" aria-hidden="true" />
            <h2 className="text-2xl font-semibold text-white">{booking.title}</h2>
            <p className="flex-1 leading-7 text-[var(--e27-muted)]">{booking.description}</p>
            {/^https?:\/\//i.test(booking.url) ? <a href={booking.url} target="_blank" rel="noopener noreferrer" className="e27-btn e27-btn-primary">Book accommodation <ArrowUpRight size={16} /></a> : <button type="button" disabled className="e27-btn e27-btn-ghost cursor-not-allowed opacity-60">Bookings opening soon</button>}
          </article></Reveal>)}
        </div>
        <Reveal className="mt-8"><section className="e27-card p-8">
          <h2 className="text-2xl font-semibold text-white">Before you travel</h2>
          <p className="mt-4 leading-7 text-[var(--e27-muted)]">All E-Summit events are free to participate in. Accommodation is separate: please wait for official confirmation of booking, charges and availability before making travel plans.</p>
          <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("E-Summit'27 Accommodation Enquiry")}`} className="e27-btn e27-btn-ghost mt-5"><Mail size={16} /> Contact the organising team</a>
        </section></Reveal>
      </div>
    </main>
  );
}
