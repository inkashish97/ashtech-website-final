import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";

const root = document.getElementById("root");
const app = <React.StrictMode><App /></React.StrictMode>;
// Pages are prerendered at build time: attach to that HTML instead of rebuilding it.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
