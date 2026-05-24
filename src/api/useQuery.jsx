import { useEffect, useState } from "react";
import { useApi } from "./ApiCpntext";

export default function useQuery(resourse, tag) {
  const { request, provideTag } = useApi();

  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const query = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await request(resourse);
      setData(result);
    } catch (e) {
      console.error(e);
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (tag) provideTag(tag, query);
    query();
  }, []);

  return { data, loading, error };
}
