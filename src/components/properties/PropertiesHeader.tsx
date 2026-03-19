import React, { useState } from 'react';

interface PropertiesHeaderProps {
  totalProperties?: number;
  onSortChange?: (sort: string) => void;
  onViewChange?: (view: 'grid' | 'list') => void;
  onToggleFilters?: () => void;
}

const PropertiesHeader: React.FC<PropertiesHeaderProps> = ({ 
  totalProperties = 107,
  onSortChange,
  onViewChange,
  onToggleFilters
}) => {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onSortChange?.(value);
  };

  const handleViewChange = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    onViewChange?.(mode);
  };

  return (
    <div className="border-b border-[#E6E0DA] bg-white sticky top-0 z-10">
      <div className="max-w-[1440px] mx-auto px-8 py-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-4">
          {/* Left - Title and Count */}
          <div className="flex flex-col xs:flex-row xs:items-center justify-between sm:justify-start gap-4">
            <div className="flex items-center gap-3">
              <h1 className="font-syne text-xl md:text-3xl text-[#221410] whitespace-nowrap">
                All Properties
              </h1>
              {/* Mobile Filter Toggle */}
              <button 
                onClick={onToggleFilters}
                className="lg:hidden flex items-center gap-2 bg-[#F8F6F6] border border-[#E6E0DA] px-3 py-1.5 rounded-lg text-[#1E40AF] font-manrope font-semibold text-xs active:scale-95 transition-all"
              >
                <span className="material-icons text-base">tune</span>
                Filter
              </button>
            </div>
          </div>

          {/* Right - Sort and View Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3 md:gap-4">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-manrope font-extralight text-xs md:text-sm text-[#6B7280] whitespace-nowrap">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="bg-white border border-[#E6E0DA] rounded-lg px-2 md:px-4 py-2 font-manrope text-xs md:text-sm text-[#221410] cursor-pointer focus:outline-none focus:border-[#1E40AF] appearance-none pr-7 md:pr-8 bg-no-repeat bg-right truncate max-w-[120px] md:max-w-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 12 12'%3E%3Cpath fill='%23221410' d='M6 8L2 4h8z'/%3E%3C/svg%3E")`,
                  backgroundPosition: 'right 0.5rem center'
                }}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="beds">Most Beds</option>
              </select>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-[#F8F6F6] rounded-lg p-0.5 md:p-1 flex-shrink-0">
              <button
                onClick={() => handleViewChange('grid')}
                className={`p-1.5 md:p-2 rounded transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#1E40AF] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1E40AF]'
                }`}
                title="Grid View"
              >
                <span className="material-icons text-lg md:text-xl">grid_view</span>
              </button>
              <button
                onClick={() => handleViewChange('list')}
                className={`p-1.5 md:p-2 rounded transition-all ${
                  viewMode === 'list'
                    ? 'bg-white text-[#1E40AF] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#1E40AF]'
                }`}
                title="List View"
              >
                <span className="material-icons text-lg md:text-xl">view_list</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertiesHeader;