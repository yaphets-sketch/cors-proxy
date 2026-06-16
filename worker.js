export default {
  async fetch(request) {
    const url = new URL(request.url).searchParams.get('url');
    if (!url) return new Response('Missing ?url=', { status: 400 });
    const proxy = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const res = new Response(proxy.body, proxy);
    res.headers.set('Access-Control-Allow-Origin', '*');
    return res;
  }
}
