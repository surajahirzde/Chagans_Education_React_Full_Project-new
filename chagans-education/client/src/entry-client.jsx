import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";
const root = document.getElementById("root"),
  data = document.getElementById("initial-data"),
  initial = data ? JSON.parse(data.textContent) : undefined;
const tree = (
  <BrowserRouter>
    <App initial={initial} />
  </BrowserRouter>
);
if (initial && root.hasChildNodes()) hydrateRoot(root, tree);
else createRoot(root).render(tree);
