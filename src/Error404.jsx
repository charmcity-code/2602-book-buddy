import { Link } from "react-router";
import "./design/404.css";

/** Error page for when user tries to access a page that is not found */
export default function Error404() {
  return (
    <>
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/">Go back to {"Lincoln's"} Book Store</Link>
    </>
  );
}
