import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Register from "./auth/Register";
import Login from "./auth/Login";
import BooksPage from "./books/BooksPage";
import BookDetails from "./books/BookDetails";
import Account from "./auth/Account";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<BooksPage />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="books/:id" element={<BookDetails />} />
        <Route path="account" element={<Account />} />
      </Route>
    </Routes>
  );
}
