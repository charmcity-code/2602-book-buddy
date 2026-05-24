import { Routes, Route } from "react-router";
import Layout from "./Layout";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<h1>Books</h1>} />
        <Route path="/books" element={<h1>Books</h1>} />
        <Route path="*" element={<h1>404: Page Not Found</h1>} />
      </Route>
    </Routes>
  );
}
