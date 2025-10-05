

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import App from "./App";
import {Home} from "./pages/Home";
import {Design} from "./pages/Design";
import { Provider } from "react-redux";
import store from "./store/store";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Home />} />
      <Route path="design" element={<Design/>} />
    </Route>
  )
);
  
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>  {/* تأكد من أن الـ Provider هو الأعلى في الشجرة */}
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);



