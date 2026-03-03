import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Worker/RSC Topology Repro" },
    {
      name: "description",
      content: "Repro for worker attached to rsc vs worker as parent environment.",
    },
  ];
};

export function ServerComponent() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.8", padding: 24 }}>
      <h1>Worker/RSC Topology Repro</h1>
      <p>
        This app exposes <code>/worker-render</code> to test whether Worker code can import
        <code>react-dom/server</code>.
      </p>
      <p>
        Run in broken mode and fixed mode, then compare:
      </p>
      <pre style={{ whiteSpace: "pre-wrap" }}>
        {`REPRO_TOPOLOGY=broken bun run dev
curl -i http://localhost:5173/worker-render

REPRO_TOPOLOGY=fixed bun run dev
curl -i http://localhost:5173/worker-render`}
      </pre>
    </div>
  );
}
