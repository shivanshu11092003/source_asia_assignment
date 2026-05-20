const router = new Bun.FileSystemRouter({
  style: "nextjs",
  dir: import.meta.dir + "/api",
});

export default {
  port: process.env.PORT || 3000,
  async fetch(req: Request) {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        },
      });
    }

    const match = router.match(req);

    if (!match) {
      return new Response(JSON.stringify({ error: "Not Found" }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    try {
      const module = await import(match.filePath);
      
      const method = req.method as string;
      const handler = module[method];

      if (!handler) {
        return new Response(JSON.stringify({ error: `Method ${method} Not Allowed` }), {
          status: 405,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      const res = await handler(req);
      
      // Add CORS headers automatically if not present
      const newHeaders = new Headers(res.headers);
      newHeaders.set('Access-Control-Allow-Origin', '*');
      if (!newHeaders.has('Content-Type')) {
        newHeaders.set('Content-Type', 'application/json');
      }

      return new Response(res.body, {
        status: res.status,
        headers: newHeaders,
      });
    } catch (err: any) {
      console.error(err);
      return new Response(JSON.stringify({ error: "Internal Server Error" }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  },
};

console.log(`🚀 Bun Server running at http://localhost:${process.env.PORT || 3000}`);
