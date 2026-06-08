import React from "react";
import { createRoot } from "react-dom/client";

// Styles
import "zmp-ui/zaui.css";
import "./css/app.scss";

// Root component
import App from "./components/app";

const root = createRoot(document.getElementById("app")!);
root.render(React.createElement(App));
