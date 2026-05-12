import Layout from "./layout/Layout"
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import AccountPage from "./auth/AccountPage";
import BookDetail from "./books/BookDetail";
import BookPage from "./books/BookPage";
import Error404 from "./Error404.jsx";

/*import routes*/
import { Routes, Route } from "react-router"
export default function App() {
  return(
    <Routes>
      {/*import routes the parent route any URL using / will use layout as A wrapper  - it will wrap all other pages with the navbar and main content area*/}
      <Route path="/" element={<Layout />}>
      {/* Show the Book page as default  */}
      <Route index element={<BookPage />} />



export default function App() {
  return <></>;
}
