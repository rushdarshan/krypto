import React from 'react';
import svgPaths from '../imports/Frame1973341030/svg-ck7pqenxoe';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-2">
        <div className="w-[120px] h-[40px] relative">
          <svg className="absolute inset-0 size-full" viewBox="0 0 826 209" fill="none">
            <text x="0" y="150" fontFamily="Inter, sans-serif" fontSize="140" fontWeight="600" fill="#0052FE">
              KoinX
            </text>
          </svg>
        </div>
      </div>
    </header>
  );
};
