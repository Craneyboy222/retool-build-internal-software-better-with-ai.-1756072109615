import React from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useQuery } from 'react-query';
import { fetchProjects } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ProjectCard from '../components/ProjectCard';

const HomePage: React.FC = () => {
  const { data, error, isLoading } = useQuery('projects', fetchProjects);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load projects" />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Recent Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data?.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <Link href="/dashboard">
        <a className="mt-4 inline-block bg-blue-500 text-white py-2 px-4 rounded">
          Go to Dashboard
        </a>
      </Link>
    </div>
  );
};

export default HomePage;
