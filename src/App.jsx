import Layout from "./layout/Layout";
import Login from "./auth/Login.jsx";
import Register from "./auth/Register.jsx";
import Account from "./auth/Account.jsx";
import BookDetail from "./books/BookDetail";
import BookList from "./books/BookList.jsx";
import Error404 from "./Error404.jsx";

/*import routes*/
import { Routes, Route } from "react-router";
export default function App() {
  return (
    <Routes>
      {/*import routes the parent route any URL using / will use layout as A wrapper  - it will wrap all other pages with the navbar and main content area*/}
      <Route path="/" element={<Layout />}>
        {/* Show the Book page as default page   */}
        <Route index element={<BookList />} />
        {/* show the register component when URL is register */}
        <Route path="register" element={<Register />} />
        {/* show the account component when URL is account */}
        <Route path="account" element={<Account />} />
        {/* show the login component when URL is login */}
        <Route path="login" element={<Login />} />
        {/* show the book detail page */}
        <Route path="books/:id" element={<BookDetail />} />
        {/* show the books route */}
        <Route path="books" element={<BookList />} />
          {/* 404 catch*/}
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
