import React from 'react';
import { useSession } from 'next-auth/client';

const ProfilePage: React.FC = () => {
  const [session] = useSession();

  if (!session) return <p>You need to be authenticated to view this page.</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <div>
        <p><strong>Name:</strong> {session.user.name}</p>
        <p><strong>Email:</strong> {session.user.email}</p>
      </div>
    </div>
  );
};

export default ProfilePage;
