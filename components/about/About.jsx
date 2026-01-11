
export default function About({ event }) {
  return (
    <section id="about" className="bg-white rounded-xl shadow p-6 grid md:grid-cols-3 gap-4 text-sm">
      <div className="md:col-span-3 prose max-w-none"
        dangerouslySetInnerHTML={{ __html: event.description }} />
    </section>
  );
}
