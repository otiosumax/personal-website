import { createBrowserRouter } from "react-router";
import SiteLayout from "./layout/SiteLayout";
import HomePage from "../pages/HomePage";

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
]);
