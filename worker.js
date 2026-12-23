/* One small answer for the boarding pass in the loader: roughly which city the visitor is connecting from.
   Cloudflare already works this out for every request. Nothing is stored or logged, and no IP address is returned. */
export default {
  fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/here') return env.ASSETS.fetch(request);
    const { city = '', country = '' } = request.cf || {};
    let place = city;
    if (!place && /^[A-Z]{2}$/.test(country) && country !== 'T1' && country !== 'XX') {
      try { place = new Intl.DisplayNames(['en'], { type: 'region' }).of(country) || ''; } catch { place = ''; }
    }
    return Response.json({ city: place }, { headers: { 'cache-control': 'private, no-store' } });
  },
};
