import Image from 'next/image';

export default function SponsorCategory({ title, sponsors = [] }) {
  if (!Array.isArray(sponsors) || sponsors.length === 0) return null;

  return (
    <div id="sponsors" className="flex flex-col items-center text-center">
      <span className="mb-6 text-sm font-medium">{title}</span>

      <div className="flex flex-col gap-6">
        {sponsors.map(sp => (
          <a
            key={sp.id}
            href={sp.website_url || '#'}
            target="_blank"
            className="border rounded-xl p-4 shadow-sm"
          >
            <Image
              src={sp.image_url}
              alt={sp.entity_name}
              width={220}
              height={120}
              className="object-contain"
            />
          </a>
        ))}
      </div>
    </div>
  );
}
