declare const __REPRO_FIXED__: boolean;

export default {
  async fetch(request: Request) {
    const url = new URL(request.url);

    if (url.pathname === "/worker-render") {
      try {
        const [{ createElement }, { renderToStaticMarkup }] = await Promise.all([
          import("react"),
          import("react-dom/server"),
        ]);

        const html = renderToStaticMarkup(
          createElement("section", null, "Worker render is available."),
        );

        return Response.json({
          ok: true,
          topology: __REPRO_FIXED__ ? "fixed" : "broken",
          html,
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return Response.json(
          {
            ok: false,
            topology: __REPRO_FIXED__ ? "fixed" : "broken",
            error: message,
          },
          { status: 500 },
        );
      }
    }

    if (__REPRO_FIXED__) {
      const rsc = await import.meta.viteRsc.loadModule<typeof import("../app/entry.rsc")>(
        "rsc",
        "index",
      );
      return rsc.default.fetch(request);
    }

    const { fetchRsc } = await import("../app/rsc-handler");
    return fetchRsc(request);
  },
};
