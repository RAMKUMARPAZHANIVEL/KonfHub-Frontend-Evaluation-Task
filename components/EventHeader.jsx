import Tabs from "./Tabs";

export default function EventHeader({ event }) {
  return (
    <div className="flex flex-col gap-5">
      <section className="bg-white rounded-xl shadow p-6">
        <img src={event.event_poster_url} className="rounded-lg mb-4" />
      </section>
      <Tabs />
    </div>
  );
}
