import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

export const html = renderToStaticMarkup(
  createElement("section", null, "Worker render is available."),
);
