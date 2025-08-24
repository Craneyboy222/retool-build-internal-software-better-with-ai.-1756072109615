import React from 'react';
import Navigation from './Navigation';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-500 text-white p-4">
      <h1 className="text-lg font-bold">Enterprise App</h1>
      <Navigation />
    </header>
  );
};

export default Header;