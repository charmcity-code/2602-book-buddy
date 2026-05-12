import Layout from "./layout/Layout";

import Register from "./auth/Register";
import Login from "./auth/Login";
import BooksPage from "./books/BooksPage";
import BookDetails from "./books/BookDetails";
import Account from "./auth/Account";
import Error404 from "./Error404.jsx";
import { Route, Routes } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<BooksPage />} />
        <Route path="books" element={<BooksPage />} />
        <Route path="books/:bookId" element={<BookDetails />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
