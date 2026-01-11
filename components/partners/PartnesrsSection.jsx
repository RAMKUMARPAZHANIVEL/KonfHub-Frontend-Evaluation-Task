import PartnerCategory from './PartnerCategory';

async function getPartners() {
  const res = await fetch(
    'https://dev-api.konfhub.com/event/public/konfhub-frontend-evaluation-task/entity/2',
    { cache: 'no-store' }
  );
  return res.json();
}

export default async function PartnersSection() {
  const data = await getPartners();

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-12 gap-12">
        
        <div className="col-span-12 lg:col-span-4">
          <h2 className="text-2xl font-bold leading-tight">
            THIS IS <br /> PARTNERS <br /> SECTION
          </h2>
          <p className="mt-6 text-gray-600 max-w-sm">
            This is to showcase all the partners associated for the event
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-14">
          
          {data.uncategorized?.length > 0 && (
            <PartnerCategory
              title="PARTNERS"
              partners={data.uncategorized}
            />
          )}

          {data.categorized?.map(category => (
            <PartnerCategory
              key={category.category_id}
              title={category.category_name.toUpperCase()}
              partners={category.entity}
            />
          ))}

        </div>
      </div>
    </section>
  );
}
