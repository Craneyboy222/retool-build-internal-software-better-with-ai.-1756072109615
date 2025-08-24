import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="flex space-x-4">
      <NavLink to="/" className="hover:underline" activeClassName="font-bold">Home</NavLink>
      <NavLink to="/projects" className="hover:underline" activeClassName="font-bold">Projects</NavLink>
      <NavLink to="/analytics" className="hover:underline" activeClassName="font-bold">Analytics</NavLink>
    </nav>
  );
};

export default Navigation;