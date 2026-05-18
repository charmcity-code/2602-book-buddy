import { Outlet } from "react-router";

export default function Layout() {
  return (
    <div>
      <nav style={{ padding: "10px", background: "#eee" }}>
        <h1>Library App Navbar</h1>
      </nav>
      <Outlet />
    </div>
  );
}
