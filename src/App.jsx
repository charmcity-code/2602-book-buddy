import { Routes, Route } from "react-router";
import Layout from "./Layout";
import BookDetails from "./BookDetails";
import Books from "./Books";
import Login from "./auth/Login";
import Register from "./auth/Register";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Books />} />
        <Route path="/books" element={<Books />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<h1>404: Page Not Found</h1>} />
      </Route>
    </Routes>
  );
}
