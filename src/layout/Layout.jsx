import Navbar from "./Navbar";
import { Outlet, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { useLincoln } from "../auth/LincolnContext";

/** The shared layout for all pages of the app
 * outlet is how react router tells the layout wrapper to render all of the child routes.
 */
export default function Layout() {
  const { cheer, message, showBubble } = useLincoln();
  const location = useLocation();

  useEffect(() => {
    cheer();
  }, [location]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <img
        src="/LincolnDrawing.png"
        alt="Lincoln the library dog"
        className="lincoln"
      />
      {showBubble && (
        <div className="lincoln-bubble">
          <p>{message}</p>
        </div>
      )}
    </>
  );
}
