import React from 'react';
import { useSession } from 'next-auth/client';
import { useQuery } from 'react-query';
import { fetchUserProjects } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ProjectList from '../components/ProjectList';

const DashboardPage: React.FC = () => {
  const [session] = useSession();
  const { data, error, isLoading } = useQuery('userProjects', () => fetchUserProjects(session?.user.id));

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load your projects" />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <ProjectList projects={data} />
    </div>
  );
};

export default DashboardPage;
