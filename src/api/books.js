const API = import.meta.env.VITE_API;

/**
 * Requests the API to get the list of the books
 */
export async function getBooks() {
  const response = await fetch(API + "/books", {
    method: "GET",
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
    const result = await response.json();
    return result;
  }
}
