// Public visitor summary for the footer of bpe.boehm.vc.
// Reads Vercel Web Analytics (no cookies) and returns only totals:
// page views, countries and referring sites. Needs the environment
// variable VERCEL_ANALYTICS_TOKEN; without it the footer stays hidden.
const TEAM = 'team_fdbHOjEeqxOPGcwxzcWUMY14';
const PROJECT = 'prj_ROGbCcFXTyzCrJq7IRAGRyYdByAL';
const SINCE = '2026-11-23T00:00:00Z';
const OWN_HOSTS = ['bpe.boehm.vc', 'test.boehm.vc'];

function count(row) {
  for (const k of ['pageviews', 'pageViews', 'views', 'visits', 'count', 'total', 'value']) {
    if (typeof row[k] === 'number') return row[k];
    if (typeof row[k] === 'string' && row[k] !== '' && !isNaN(row[k])) return Number(row[k]);
  }
  return 0;
}

async function aggregate(token, by, until) {
  const u = new URL('https://api.vercel.com/v1/query/web-analytics/visits/aggregate');
  u.searchParams.set('teamId', TEAM);
  u.searchParams.set('projectId', PROJECT);
  u.searchParams.set('since', SINCE);
  u.searchParams.set('until', until);
  u.searchParams.set('by', by);
  u.searchParams.set('limit', '100');
  const r = await fetch(u, { headers: { Authorization: 'Bearer ' + token } });
  if (!r.ok) throw new Error('Vercel answered ' + r.status);
  const j = await r.json();
  return Array.isArray(j.data) ? j.data : [];
}

// Top entries plus one "other" bucket, so the numbers always add up.
function top(rows, key, n, skip) {
  const list = rows
    .map(r => [String(r[key] ?? ''), count(r)])
    .filter(([k, v]) => v > 0 && !skip(k))
    .sort((a, b) => b[1] - a[1]);
  const head = list.slice(0, n);
  const rest = list.slice(n).reduce((s, [, v]) => s + v, 0);
  if (rest > 0) head.push(['*', rest]);
  return { list: head, distinct: list.length };
}

module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  if (!token) {
    res.statusCode = 503;
    res.setHeader('Cache-Control', 'no-store');
    return res.end(JSON.stringify({ ok: false, reason: 'not configured' }));
  }
  try {
    const until = new Date().toISOString();
    const [byCountry, byRef] = await Promise.all([
      aggregate(token, 'country', until),
      aggregate(token, 'referrerHostname', until),
    ]);
    const views = byCountry.reduce((s, r) => s + count(r), 0);
    const isOther = k => /^others?$/i.test(k);
    const countries = top(byCountry, 'country', 4, k => isOther(k) || k === '');
    const refs = top(byRef, 'referrerHostname', 4, k => isOther(k) || k === '' || OWN_HOSTS.includes(k));
    // Visits without a referring site (or from our own pages) count as "direct".
    const direct = byRef.filter(r => !r.referrerHostname || OWN_HOSTS.includes(String(r.referrerHostname))).reduce((s, r) => s + count(r), 0);
    res.setHeader('Cache-Control', views > 0 ? 'public, s-maxage=600, stale-while-revalidate=3600' : 'public, s-maxage=60');
    return res.end(JSON.stringify({
      ok: true,
      since: SINCE.slice(0, 10),
      views,
      countryCount: countries.distinct,
      countries: countries.list,
      referrers: refs.list,
      direct,
    }));
  } catch (e) {
    res.statusCode = 502;
    res.setHeader('Cache-Control', 'no-store');
    return res.end(JSON.stringify({ ok: false, reason: 'analytics unavailable' }));
  }
};
