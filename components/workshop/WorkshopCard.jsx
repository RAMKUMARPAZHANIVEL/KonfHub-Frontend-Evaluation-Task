import Image from 'next/image';

export default function WorkshopCard({ workshop }) {
  const {
    workshop_title,
    workshop_banner_url,
    start_timestamp,
    is_virtual,
    venue,
    workshop_speakers
  } = workshop;

  const date = new Date(start_timestamp);

  return (
    <div className="min-w-[320px] max-w-[320px] bg-white border rounded-lg shadow-sm flex flex-col">
      
      <div className="relative h-40 w-full">
        <Image
          src={workshop_banner_url}
          alt={workshop_title}
          fill
          className="object-cover rounded-t-lg"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium mb-2 line-clamp-2">
          {workshop_title}
        </h3>

        <p className="text-sm text-gray-600 mb-3 flex items-start gap-2">
          📅
          <span>
            {date.toLocaleDateString('en-IN', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}{' '}
            at{' '}
            {date.toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit'
            })}{' '}
            (GMT+05:30)
          </span>
        </p>

        <div className="mt-auto flex items-center justify-between">
          
          <div className="flex -space-x-2">
            {workshop_speakers?.slice(0, 3).map(sp => (
              <img
                key={sp.speaker_id}
                src={sp.image_url}
                alt={sp.name}
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            ))}
          </div>

          <button className="bg-black text-white text-sm px-4 py-2 rounded-md">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
