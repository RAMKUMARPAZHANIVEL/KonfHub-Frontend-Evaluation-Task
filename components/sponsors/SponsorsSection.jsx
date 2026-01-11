import SponsorCategory from './SponsorCategory';

async function getSponsors() {
  const res = await fetch(
    'https://dev-api.konfhub.com/event/public/konfhub-frontend-evaluation-task/entity/1',
    { cache: 'no-store' }
  );

  if (!res.ok) throw new Error('Failed to fetch sponsors');
  return res.json();
}

export default async function SponsorsSection() {
  const data = await getSponsors();
  console.log("###data",data);

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-8 items-start">
      
      <div>
        <h2 className="text-lg font-semibold tracking-wide mb-2">
          THIS IS EVENT SPONSORS
        </h2>
        <p className="text-sm text-gray-500">
          This is description of sponsors section.
        </p>
      </div>

      <div className="space-y-12">
        {data.uncategorized?.length > 0 && (
          <SponsorCategory
            title="SPONSOR"
            sponsors={data.uncategorized}
          />
        )}

        {data.categorized?.map(category => (
          <SponsorCategory
            key={category.category_id}
            title={category.category_name.toUpperCase()}
            sponsors={category.entity || []}
          />
        ))}
      </div>

      <div className="hidden md:block border-l h-full" />
    </section>
  );
}
