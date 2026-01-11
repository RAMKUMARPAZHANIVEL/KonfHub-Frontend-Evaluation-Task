
import { getEventData } from '@/lib/api';
import EventHeader from '@/components/EventHeader';
import EventDetails from '@/components/about/About';
import Speakers from '@/components/Speakers';
import TicketsSection from '@/components/Tickets/Tickets';
import WorkshopsSection from '@/components/workshop/Workshop';
import SponsorCategory from '@/components/sponsors/SponsorCategory';
import SponsorsSection from '@/components/sponsors/SponsorsSection';
import PartnersSection from '@/components/partners/PartnesrsSection';

export default async function Page() {
  const event = await getEventData();
console.log("events")
  return (
    <main className="max-w-6xl mx-auto p-4 space-y-8">
      <EventHeader event={event} />
      <EventDetails event={event} />
      <Speakers speakers={event.speakers} />
      <TicketsSection />
      <WorkshopsSection />
      <SponsorsSection />
      <PartnersSection />
    </main>
  );
}
