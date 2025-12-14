import { useState, useEffect } from 'react';
import axios from 'axios';

function useApi(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get(url);
                setData(response.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (url) {
            fetchData();
        } else {
            setLoading(false);
        }
    }, [url]);

    const refetch = () => {
        if (url) {
            fetchData();
        }
    };

    return { data, loading, error, refetch };
}

export default useApi;