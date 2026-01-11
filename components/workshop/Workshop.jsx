import WorkshopCard from './WorkshopCard';

async function getWorkshops() {
  const res = await fetch(
    'https://dev-api.konfhub.com/event/public/konfhub-frontend-evaluation-task/workshops',
    { cache: 'no-store' }
  );

  if (!res.ok) throw new Error('Failed to fetch workshops');
  return res.json();
}

export default async function WorkshopsSection() {
  const workshops = await getWorkshops();
console.log(workshops, "workshops");
  return (
    <section id="workshops" className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-lg font-semibold tracking-wide mb-2">
        THIS IS WORKSHOP SECTION
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        This is the description for workshop sections.
      </p>

      <div className="flex gap-6 overflow-x-auto pb-4">
        {workshops.map(workshop => (
          <WorkshopCard key={workshop.workshop_order} workshop={workshop} />
        ))}
      </div>
    </section>
  );
}
