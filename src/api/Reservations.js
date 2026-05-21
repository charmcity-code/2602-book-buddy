import { API } from "../auth/AuthContext";

export async function getReservations(token) {
  if (!token) throw Error("You must be logged in.");

  try {
    const response = await fetch(API + "/reservations", {
      headers: { Authorization: "Bearer " + token },
    });
    const result = await response.json();
    return result;
  } catch (e) {
    console.error(e);
    return [];
  }
}
export async function addReservation(token, bookId) {
  if (!token) {
    throw Error("You must be signed in to check out a book");
  }

  const response = await fetch(API + "/reservations", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify({ bookId }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}

export async function returnBook(token, id) {
  if (!token) {
    throw Error("You must be signed in to return a book.");
  }

  const response = await fetch(API + "/reservations/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}
