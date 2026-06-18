const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api" ;

export async function getBooks() {
  try {
    const response = await fetch(API + "/books");
    const result = await response.json();
    return result;
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function getBook(id) {
  try {
    const response = await fetch(API + "/books" + id);
    const result = await response.json();
    return result;
  } catch (e) {
    console.error(e);
    return null;
  }
}

export async function reserveBook(token, bookId) {
  if (!token) {
    throw Error("You must be signed in to reserve a book.");
  }
  const response = await fetch(API + "/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ bookId }),
  });
  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
  const result = await response.json();
  return result;
}
