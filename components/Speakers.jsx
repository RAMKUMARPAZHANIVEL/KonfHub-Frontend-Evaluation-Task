
export default function Speakers({ speakers }) {
  if (!speakers?.length) return null;

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Speakers</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {speakers.map(sp => (
          <div key={sp.id} className="bg-white p-4 rounded-lg shadow text-center">
            <img src={sp.profile_pic} className="w-24 h-24 rounded-full mx-auto mb-3" />
            <h4 className="font-semibold">{sp.name}</h4>
            <p className="text-sm text-gray-500">{sp.designation}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
