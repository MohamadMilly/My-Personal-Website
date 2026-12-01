import { createElement } from "react";
import { createBrowserRouter } from "react-router";
import App from "./App";
import { BlackBookProjectPage } from "./pages/BlackBookProjectPage/BlackBookProjectPage";
import { MeloCodeProjectPage } from "./pages/MeloCodeProjectPage/MeloCodeProjectPage";
import { WheresWaldoProjectPage } from "./pages/WheresWaldoProjectPage/WheresWaldoProjectPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: createElement(App),
  },
  {
    path: "/projects/melocode",
    element: createElement(MeloCodeProjectPage),
  },
  {
    path: "/projects/wheres-waldo",
    element: createElement(WheresWaldoProjectPage),
  },
  {
    path: "/projects/blackbook",
    element: createElement(BlackBookProjectPage),
  },
]);
