const API = import.meta.env.VITE_API;

/**
 * Requests the API to delete the reservation with the
 * givenID.
 * A valid token is required.
 */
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

// reserve a book



