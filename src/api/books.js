import { API } from "./constants";

export async function getBooks() {
  try {
    const response = await fetch(API + "/books");
    const result = await response.json();
    return result.books ?? result;
  } catch (e) {
    console.error(e);
    return [];
  }
}

export async function getBook(id) {
  try {
    const response = await fetch(API + "/books/" + id);
    const result = await response.json();
    return result.books ?? result;
  } catch (e) {
    console.error(e);
    return null;
  }
}
export async function reserveBook(token, id) {
  if (!token) {
    throw Error("You must be signed in to reserve a book!");
  }

  const response = await fetch(API + "/books/" + id, {
    method: "PATCH",
    headers: { 
        "Content-Type": "application/json",
        Authorization: "Bearer " + token },
        body: JSON.stringify({ available: false }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}
export async function returnBook(token, id) {
  if (!token) {
    throw Error("You must be signed in to return a book!");
  }

  const response = await fetch(API + "/reservations/" + id, {
    method: "DELETE",
     headers: { 
        "Content-Type": "application/json",
        Authorization: "Bearer " + token },
        body: JSON.stringify({ available: true }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}