export default {
  async fetch(request, { ASSETS }) {
    const range = request.headers.get("Range");
    if (request.method !== "GET" || !range || !new URL(request.url).pathname.endsWith(".mp4")) {
      return ASSETS.fetch(request);
    }
    const headers = new Headers(request.headers);
    headers.delete("Range");
    const asset = await ASSETS.fetch(new Request(request, { headers }));
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (asset.status !== 200 || !match || (!match[1] && !match[2])) return asset;
    const bytes = await asset.arrayBuffer();
    const start = match[1] ? Number(match[1]) : Math.max(0, bytes.byteLength - Number(match[2]));
    const end = match[1] && match[2] ? Math.min(bytes.byteLength - 1, Number(match[2])) : bytes.byteLength - 1;
    const resultHeaders = new Headers(asset.headers);
    resultHeaders.set("Accept-Ranges", "bytes");
    resultHeaders.delete("Content-Length");
    if (start > end || start >= bytes.byteLength) {
      resultHeaders.set("Content-Range", `bytes */${bytes.byteLength}`);
      return new Response(null, { status: 416, headers: resultHeaders });
    }
    resultHeaders.set("Content-Range", `bytes ${start}-${end}/${bytes.byteLength}`);
    resultHeaders.set("Content-Length", String(end - start + 1));
    return new Response(bytes.slice(start, end + 1), { status: 206, headers: resultHeaders });
  },
};
