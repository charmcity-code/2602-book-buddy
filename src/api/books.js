const API = import.meta.env.VITE_API || "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, options);

  if (response.status === 204) {
    return null;
  }

  const result = await response.json();

  if (!response.ok) {
    throw Error(result.message || "Something went wrong.");
  }

  return result;
}

function authHeaders(token) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getBooks() {
  const result = await request("/books");
  return result;
}

export async function getBook(bookId) {
  const result = await request(`/books/${bookId}`);
  return result;
}

export async function reserveBook(token, bookId) {
  const result = await request("/reservations", {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ bookId: Number(bookId) }),
  });

  return result;
}

export async function getAccount(token) {
  return request("/users/me", {
    headers: authHeaders(token),
  });
}

export async function getReservations(token) {
  return request("/reservations", {
    headers: authHeaders(token),
  });
}

export async function returnBook(token, reservationId) {
  return request(`/reservations/${reservationId}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
}
