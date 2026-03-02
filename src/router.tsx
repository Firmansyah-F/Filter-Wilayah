import { createBrowserRouter } from "react-router-dom";
import FilterRegion, { regionLoader } from "./pages/FilterRegion";

export const router = createBrowserRouter([
  {
    path: "/",
    loader: regionLoader,
    element: <FilterRegion />,
  },
]);
