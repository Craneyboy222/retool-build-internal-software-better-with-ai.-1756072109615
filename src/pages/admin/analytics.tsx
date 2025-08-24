import { useEffect, useState } from 'react';
import axios from 'axios';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminAnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/analytics')
      .then(response => {
        setAnalytics(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load analytics." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Analytics Dashboard</h1>
      {analytics ? <AnalyticsDashboard data={analytics} /> : <div>No analytics data available.</div>}
    </div>
  );
};

export default AdminAnalyticsPage;