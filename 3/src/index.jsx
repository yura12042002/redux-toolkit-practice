import React from "react";
import { createRoot } from "react-dom/client";
import Root from "./Root.jsx";

const mountNode = document.getElementById("container");
createRoot(mountNode).render(<Root />);
