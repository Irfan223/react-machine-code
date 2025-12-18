
import { useEffect, useState } from "react";
const useFetch = (url, options = {}) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) return;
        const controller = new AbortController();
        const { signal } = controller;

        async function getData() {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(url, { ...options, signal });
                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }
                const data = await response.json();
                setData(data);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setError(err.message || "Something went wrong");
                }
            } finally {
                // 🔴 IMPORTANT FIX
                if (!signal.aborted) {
                    setLoading(false);
                }
            }
        }
        getData();

        return () => controller.abort(); //Cancel request on unmount or URL change

    }, [url]) //re-fetch on URL change

    return { data, loading, error }
}

export default useFetch;