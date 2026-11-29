import { Outlet } from "react-router";
import SiteHeader from "./SiteHeader";

function SiteLayout() {
  return (
    <div>
      <SiteHeader />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default SiteLayout;
