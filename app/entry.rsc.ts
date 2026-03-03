import unstable_reactRouterServeConfig from "virtual:react-router/unstable_rsc/react-router-serve-config";

import { fetchRsc, fetchServer } from "./rsc-handler";

export { fetchServer };
export { unstable_reactRouterServeConfig };

export default {
  fetch(request: Request) {
    return fetchRsc(request);
  },
};

if (import.meta.hot) {
  import.meta.hot.accept();
}
