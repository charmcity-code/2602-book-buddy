import { Route, Routes } from "react-router";

import Login from "./auth/Login.jsx";
import Register from "./auth/Register.jsx";
import Error404 from "./Error404.jsx";
import Layout from "./layout/Layout.jsx";
import BooksPage from "./books/BookPage.jsx";
import AccountPage from "./account/AccountPage.jsx";
import BookDetails from "./books/BookDetails.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" index element={<BooksPage />} />
        <Route path="/books/:id" element={<BookDetails />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
