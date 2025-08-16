import { useState, useEffect } from 'react';
import axiosClient from '../api/axios';

const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axiosClient.get(url);
        setData(response.data);
      } catch (err) {
        setError(err);
        console.error(`Error fetching data from ${url}:`, err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error, setData }; // Tambahkan setData agar bisa update manual
};

export default useFetch;