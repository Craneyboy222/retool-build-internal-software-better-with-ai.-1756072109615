import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <div>
      <header>
        <h1>Enterprise App</h1>
      </header>
      <main>{children}</main>
      <footer>
        <p>© 2025 Enterprise App, Inc.</p>
      </footer>
    </div>
  );
};

export default Layout;