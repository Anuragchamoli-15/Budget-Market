import { StrictMode } from "react";
import { RouterProvider } from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";

import router from "./router";
import DataProvider from "./Component/Store.jsx"; 


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DataProvider>
     <RouterProvider router={router}/>
    </DataProvider>
  </StrictMode>,
)


