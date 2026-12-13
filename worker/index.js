export default {
  async fetch(request, env) {
    if (!env.SITE_USER || !env.SITE_PASSWORD) {
      return new Response("Not configured", { status: 503 });
    }
    const expected = "Basic " + btoa(`${env.SITE_USER}:${env.SITE_PASSWORD}`);
    if (request.headers.get("Authorization") !== expected) {
      return new Response("認証が必要です。", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="tokyo-exhibitions", charset="UTF-8"' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
