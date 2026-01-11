
export async function getEventData() {
  const res = await fetch(
    'https://dev-api.konfhub.com/event/public/konfhub-frontend-evaluation-task',
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('API failed');
  return res.json();
}
