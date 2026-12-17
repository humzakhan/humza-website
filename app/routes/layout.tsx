import { Outlet } from "react-router";
import { AsciiBackground } from "~/components/AsciiBackground";
import { Nav } from "~/components/Nav";

/** Shared frame: the background and nav stay mounted, so they never move between pages. */
export default function SiteLayout() {
  return (
    <>
      <AsciiBackground />
      <div className="content">
        <Nav />
        <Outlet />
      </div>
    </>
  );
}
