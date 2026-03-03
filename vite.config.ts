import { defineConfig } from "vite";
import { unstable_reactRouterRSC as reactRouterRSC } from "@react-router/dev/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import rsc from "@vitejs/plugin-rsc";

const topology = process.env.REPRO_TOPOLOGY === "fixed" ? "fixed" : "broken";
const isFixedTopology = topology === "fixed";

export default defineConfig({
  logLevel: "info",
  define: {
    __REPRO_FIXED__: JSON.stringify(isFixedTopology),
  },
  plugins: [
    cloudflare({
      configPath: "./wrangler.jsonc",
      viteEnvironment: {
        name: isFixedTopology ? "worker" : "rsc",
        childEnvironments: isFixedTopology ? ["rsc", "ssr"] : ["ssr"],
      },
    }),
    reactRouterRSC(),
    rsc(),
  ],
  environments: {
    ...(isFixedTopology
      ? {
          worker: {
            optimizeDeps: {
              noDiscovery: false,
              include: ["react", "react-dom", "react-router"],
            },
          },
        }
      : {}),
    rsc: {
      optimizeDeps: {
        noDiscovery: false,
        include: ["react", "react-dom", "react-router"],
      },
    },
    ssr: {
      optimizeDeps: {
        noDiscovery: false,
        include: ["react", "react-dom", "react-router"],
      },
    },
  },
});
