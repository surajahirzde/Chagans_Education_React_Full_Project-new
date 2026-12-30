import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import App from "./App.jsx";
export {
  resolveRoute,
  allPublicPaths,
  portalPages,
  adminPages,
} from "./utils/routes.js";
export function render(url, initial) {
  return renderToString(
    <StaticRouter location={url}>
      <App initial={initial} />
    </StaticRouter>,
  );
}
