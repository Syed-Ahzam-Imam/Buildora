import React from 'react';
import { Link } from 'react-router-dom';

const AuthHeader: React.FC = () => {
  return (
    <Link to="/" className="flex flex-col items-center justify-center gap-4 mb-10">
      <img src="/buildora.png" alt="Buildora" className="h-20 w-auto" />
    </Link>
  );
};

export default AuthHeader;