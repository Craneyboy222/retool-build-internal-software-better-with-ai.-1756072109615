import { useState, useEffect } from 'react';

export const useWebSocket = (url: string) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ws = new WebSocket(url);

    ws.onmessage = (event) => {
      setData(event.data);
    };

    ws.onerror = (event) => {
      setError('WebSocket error');
    };

    return () => {
      ws.close();
    };
  }, [url]);

  return { data, error };
};