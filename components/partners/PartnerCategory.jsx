import PartnerCard from './PartnerCard';

export default function PartnerCategory({ title, partners = [] }) {
  if (!partners.length) return null;

  return (
    <div id="partners" className="w-full">
      <div className="flex items-center gap-6 mb-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
          {title}
        </h3>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <div className="flex flex-wrap gap-6">
        {partners.map(partner => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>
    </div>
  );
}
