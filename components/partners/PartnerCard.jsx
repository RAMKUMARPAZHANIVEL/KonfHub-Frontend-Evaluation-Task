import Image from 'next/image';

export default function PartnerCard({ partner }) {
  return (
    <div className="rounded-xl border bg-white p-3 shadow-sm hover:shadow-md transition">
      <Image
        src={partner.image_url}
        alt={partner.entity_name}
        width={220}
        height={120}
        className="rounded-lg object-contain"
      />
    </div>
  );
}
