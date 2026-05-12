Book Buddy Checklist
Setup

 main.jsx — wrap app in <BrowserRouter>
 App.jsx — set up <Routes> and <Route> for each page
 Create a components folder inside src
 Create an API file to hold all your fetch calls

Pages to create

 BooksPage.jsx — shows all books
 BookDetail.jsx — shows one book (/books/:id)
 AccountPage.jsx — profile + reservations
 LoginPage.jsx
 RegisterPage.jsx
 Layout.jsx — navbar + <Outlet />

Auth

 Register form + API call
 Login form + API call
 Store token (like Fitness Tracker!)
 Pass token around to components that need it

Books

 Fetch and display all books
 Each book links to its detail page
 Fetch and display single book detail
 Show "Reserve" button if logged in and book is available
 Disable button if book is unavailable

Reservations

 Fetch and display user's reservations on account page
 Reserve a book (POST)
 Return a book (DELETE)

Account Page

 Show name + email if logged in
 Show "please login or register" link if not logged in
 List reserved books with return button



 Rubric

  Pull request with descriptive commit history
 All users can see list of books
 All users can view details of an individual book
 Users can register for a new account
 Users can log in to an existing account
 Logged in user can check out an available book
 User is prevented from reserving an unavailable book
 Logged in user can view their profile page
 Logged in user can see list of books they have reserved
 Logged in user can return a book they have checked out
 Pages are routed with React Router 