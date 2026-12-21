import React from 'react';

interface SchoolMarkProps {
  className?: string;
}

export const SchoolMark: React.FC<SchoolMarkProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <img
      src="/assets/aistudio/logo_0582ba92.jpeg"
      alt="Swaranjali Music School logo"
      className={`${className} rounded-full object-cover shadow-sm`}
    />
  );
};

export const SectionOrnament: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-[#6D0863]/30" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1L10.2 5.8L15 8L10.2 10.2L8 15L5.8 10.2L1 8L5.8 5.8L8 1Z"
          stroke="#6D0863"
          strokeWidth="1.2"
          fill="#FDD71A"
          fillOpacity="0.45"
        />
      </svg>
      <span className="h-px w-10 bg-[#6D0863]/30" />
    </div>
  );
};
