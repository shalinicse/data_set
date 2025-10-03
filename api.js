const BASE = process.env.API_BASE_URL || 'https://api.datakeep.civicdays.in/api/search/dataset/';

export async function fetchDatasets({ query='', geography='', sectors='', tags='', formats='', page=1, size=10, sort='recent', order='desc' }) {
  const params = new URLSearchParams();
  console.log(`${BASE}?${params.toString()}`);
  if (query) params.append('query', query);
  if (geography) params.append('Geography', geography);
  if (sectors) params.append('sectors', sectors);
  if (tags) params.append('tags', tags);
  if (formats) params.append('formats', formats);
  params.append('page', String(page));
  params.append('size', String(size));
  if (sort) params.append('sort', sort);
  if (order) params.append('order', order);

  const url = `${BASE}?${params.toString()}`;
  console.log('Fetching:', url); // <--- debug

  const res = await fetch(url);
  console.log(res)
  if (!res.ok) {
    const txt = await res?.text();
    throw new Error(`API error ${res?.status}: ${txt}`);
  }

  return await res.json();
}
