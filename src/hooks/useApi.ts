import { useState, useEffect, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export const useApi = <T>(url: string, options?: AxiosRequestConfig) => {
  const [state, setState] = useState<ApiState<T>>({ data: null, loading: true, error: null });

  const fetchData = useCallback(async () => {
    try {
      setState({ data: null, loading: true, error: null });
      const response = await axios.get<T>(url, options);
      setState({ data: response.data, loading: false, error: null });
    } catch (err) {
      setState({ data: null, loading: false, error: err.message });
    }
  }, [url, options]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ...state, refetch: fetchData };
};