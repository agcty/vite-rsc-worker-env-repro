export default {
  async fetch(request: Request) {
    const url = new URL(request.url);

    if (url.pathname === "/worker-render") {
      const { html } = await import.meta.viteRsc.loadModule<
        typeof import("./worker-ssr")
      >("ssr", "worker-ssr");

      return Response.json({
        ok: true,
        html,
      });
    }

    const { fetchRsc } = await import("../app/rsc-handler");
    return fetchRsc(request);
  },
};
