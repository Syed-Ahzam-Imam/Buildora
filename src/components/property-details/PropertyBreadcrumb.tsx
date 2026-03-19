import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

interface PropertyBreadcrumbProps {
  city?: string;
  propertyName?: string;
}

const PropertyBreadcrumb: React.FC<PropertyBreadcrumbProps> = ({ 
  city = "New York",
  propertyName = "Skyline Towers" 
}) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border-b border-[#E6E0DA]">
      <div className="max-w-[1280px] mx-auto px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Back Button */}
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#64748B] hover:text-[#1E40AF] transition-colors group w-fit"
          >
            <span className="material-icons text-base">
              arrow_back
            </span>
            <span className="font-manrope font-extralight text-xs md:text-sm">
              Back to Properties
            </span>
          </button>

          {/* Breadcrumb Trail */}
          <nav className="flex items-center gap-2 text-[10px] md:text-xs tracking-wider uppercase opacity-80 overflow-x-auto pb-1 scrollbar-hide whitespace-nowrap">
            <Link to="/" className="font-manrope font-extralight text-[#64748B] hover:text-[#1E40AF] transition-colors">
              Home
            </Link>
            <span className="font-manrope text-[#CBD5E1]">
              /
            </span>
            <Link to="/properties" className="font-manrope font-extralight text-[#64748B] hover:text-[#1E40AF] transition-colors">
              Properties
            </Link>
            <span className="font-manrope text-[#CBD5E1]">
              /
            </span>
            <span className="font-manrope font-extralight text-[#64748B] hidden xs:inline">
              {city}
            </span>
            <span className="font-manrope text-[#CBD5E1] hidden xs:inline">
              /
            </span>
            <span className="font-manrope font-extralight text-[#1E3A8A]">
              {propertyName}
            </span>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default PropertyBreadcrumb;