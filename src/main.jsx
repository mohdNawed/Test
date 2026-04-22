import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.jsx";
import Nawed from "./Component/Nawed.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    {/* <Nawed></Nawed> */}
  </StrictMode>
);
