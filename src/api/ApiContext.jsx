import { createContext, useContext, useState } from "react";

import { useAuth } from "../auth/AuthContext";

export const Api = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

const ApiContext = createContext();

export function ApiProvider({ children }) {
  const { token } = useAuth();
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const request = async (resource, options) => {
    const res = await fetch(Api + resource, { ...options, headers });

    const isJson = /json/.test(res.headers.get("Content-Type"));
    const results = isJson ? await res.json() : undefined;
    if (!res.ok) throw new Error(results?.message || "Request failed:( ");
    return results;
  };

  const [tags, setTags] = useState({});

  const provideTag = (tag, query) => {
    setTags({ ...tags, [tag]: query });
  };

  const invalidateTags = (tagsToInvalidate) => {
    tagsToInvalidate.forEach((tag) => {
      const query = tags[tag];
      if (query) query();
    });
  };

  const value = { request, provideTag, invalidateTags };

  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
}

export function useApi() {
  const context = useContext(ApiContext);
  if (!context) throw Error("useApi must be used within an ApiProvider");
  return context;
}
