import React from 'react';

interface PropertyHeaderProps {
  status?: 'available' | 'sold' | 'pending';
  refNumber?: string;
  name?: string;
  location?: string;
  price?: string;
  beds?: number;
  baths?: number;
  sqft?: number;
}

const PropertyHeader: React.FC<PropertyHeaderProps> = ({
  status = 'available',
  refNumber = '#NYC-UPP-402',
  name = 'Skyline Penthouse: Luxury Unit in Manhattan',
  location = 'Upper East Side, New York, NY',
  price = '8,950,000',
  beds = 4,
  baths = 4,
  sqft = 4200
}) => {
  const statusConfig = {
    available: {
      bg: 'bg-[#E0E8E3]',
      dotColor: 'bg-[#22C55E]',
      textColor: 'text-[#4A6356]',
      label: 'Available'
    },
    sold: {
      bg: 'bg-[#FEE2E2]',
      dotColor: 'bg-[#EF4444]',
      textColor: 'text-[#991B1B]',
      label: 'Sold'
    },
    pending: {
      bg: 'bg-[#FEF3C7]',
      dotColor: 'bg-[#F59E0B]',
      textColor: 'text-[#92400E]',
      label: 'Pending'
    }
  };

  const currentStatus = statusConfig[status];

  return (
    <div className="bg-white border-b border-[rgba(229,224,216,0.6)]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-6 md:py-8">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-8">
          {/* Left - Property Info */}
          <div className="flex-1">
            {/* Status Badge & Ref Number */}
            <div className="flex items-center gap-4 mb-4 md:mb-6">
              <div className={`${currentStatus.bg} rounded-full px-3 py-0.5 md:px-4 md:py-1 flex items-center gap-2`}>
                <div className={`${currentStatus.dotColor} w-1.5 h-1.5 md:w-2 md:h-2 rounded-full`} />
                <span className={`font-manrope font-extralight text-[10px] md:text-xs ${currentStatus.textColor} uppercase tracking-wider`}>
                  {currentStatus.label}
                </span>
              </div>
              <span className="font-manrope font-extralight text-xs text-[#64748B]">
                Ref: {refNumber}
              </span>
            </div>

            {/* Property Name */}
            <h1 className="font-manrope font-extralight text-2xl md:text-4xl text-[#0F172A] leading-tight tracking-tight mb-2 md:mb-3">
              {name}
            </h1>

            {/* Location */}
            <div className="flex items-center gap-2 text-[#64748B]">
              <span className="material-icons text-lg">
                location_on
              </span>
              <span className="font-manrope font-extralight text-sm">
                {location}
              </span>
            </div>
          </div>

          {/* Right - Price */}
          <div className="text-left md:text-right w-full md:w-auto mt-2 md:mt-0">
            <p className="font-manrope font-extralight text-[10px] md:text-sm text-[#64748B] mb-1 md:mb-2 uppercase tracking-wider">
              Listed Price
            </p>
            <div className="flex items-baseline gap-1">
              <span className="font-space-mono font-bold text-lg md:text-xl text-[#1E40AF]">
                $
              </span>
              <span className="font-space-mono font-bold text-2xl md:text-4xl text-[#1E40AF]">
                {price}
              </span>
            </div>
          </div>
        </div>

        {/* Key Specs */}
        <div className="flex items-center justify-between md:justify-start gap-4 md:gap-12 mt-6 md:mt-8 pt-6 md:pt-8 border-t border-[rgba(229,224,216,0.6)]">
          {/* Bedrooms */}
          <div className="flex flex-col items-center gap-2 md:gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[rgba(30,64,175,0.1)] rounded-lg flex items-center justify-center">
              <span className="material-icons text-xl md:text-2xl text-[#1E40AF]">
                bed
              </span>
            </div>
            <div className="text-center">
              <p className="font-space-mono font-bold text-xl md:text-2xl text-[#0F172A] mb-0.5">
                {beds}
              </p>
              <p className="font-manrope font-extralight text-[10px] text-[#64748B] uppercase tracking-wider">
                Beds
              </p>
            </div>
          </div>

          {/* Bathrooms */}
          <div className="flex flex-col items-center gap-2 md:gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[rgba(30,64,175,0.1)] rounded-lg flex items-center justify-center">
              <span className="material-icons text-xl md:text-2xl text-[#1E40AF]">
                bathtub
              </span>
            </div>
            <div className="text-center">
              <p className="font-space-mono font-bold text-xl md:text-2xl text-[#0F172A] mb-0.5">
                {baths}
              </p>
              <p className="font-manrope font-extralight text-[10px] text-[#64748B] uppercase tracking-wider">
                Baths
              </p>
            </div>
          </div>

          {/* Square Feet */}
          <div className="flex flex-col items-center gap-2 md:gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[rgba(30,64,175,0.1)] rounded-lg flex items-center justify-center">
              <span className="material-icons text-xl md:text-2xl text-[#1E40AF]">
                square_foot
              </span>
            </div>
            <div className="text-center">
              <p className="font-space-mono font-bold text-lg md:text-2xl text-[#0F172A] mb-0.5">
                {sqft.toLocaleString()}
              </p>
              <p className="font-manrope font-extralight text-[10px] text-[#64748B] uppercase tracking-wider">
                Sq Ft
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeader;