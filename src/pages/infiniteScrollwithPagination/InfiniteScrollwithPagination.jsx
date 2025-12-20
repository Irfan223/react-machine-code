import { useCallback, useState, useRef, useEffect } from "react";

const InfiniteScrollwithPagination = () => {
    const url = 'https://dummyjson.com/users';
    const [users, setUsers] = useState([]);
    const [skip, setSkip] = useState(0);
    const [limit] = useState(30);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);


    const controllerRef = useRef(null);

    async function fetchItem() {
        if (loading || !hasMore) return;

        if (controllerRef.current) {
            controllerRef.current.abort();
        }
        const controller = new AbortController();
        controllerRef.current = controller;

        const { signal } = controller;

        setLoading(true);
        try {
            const res = await fetch(`${url}?skip=${skip}&limit=${limit}`, { signal });
            const data = await res.json();
            setUsers(prev => [...prev, ...data.users]); // append, don't replace
            const nextSkip = skip + limit;
            setSkip(nextSkip);
            setHasMore(nextSkip < data.total);
        } catch (err) {
            if (err.name !== "AbortError") {
                console.error(err);
            }
        } finally {
            setLoading(false);
        }
    }

    const observerRef = useRef();

    const lastUserRef = useCallback(node => {
        if (loading) return;

        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                fetchItem();
            }
        })
        if (node) observerRef.current.observe(node);
    }, [loading, hasMore, skip, fetchItem])

    useEffect(() => {
        fetchItem();
    }, [])
    return (
        <div>
            {users.map((user, index) => (
                <div
                    key={user.id}
                    ref={index === users.length - 1 ? lastUserRef : null}
                >
                   <span>{user.id} </span> <span>{user.firstName}  {user.lastName}</span>
                </div>
            ))}

            {loading && <p>Loading...</p>}
        </div>
    )
}

export default InfiniteScrollwithPagination;