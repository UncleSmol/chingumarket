import React from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mb-6">
        <Search className="w-10 h-10 text-slate-600" />
      </div>
      <h1 className="text-4xl font-black mb-4">Page Not Found</h1>
      <p className="text-slate-500 font-bold mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-bento-primary">
        Go Home
      </Link>
    </div>
  );
};

export default NotFound;
