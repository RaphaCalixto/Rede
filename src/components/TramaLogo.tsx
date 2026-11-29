import React from 'react';

interface TramaLogoProps {
  className?: string;
}

export const TramaLogo: React.FC<TramaLogoProps> = ({ className = 'w-6 h-6' }) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6.5 8.5C10.5 8.5 14 12.2 16 16C14 19.8 10.5 23.5 6.5 23.5C4.5 23.5 3.5 21.8 4.4 19.8C5.4 17.5 8 16 8 16C8 16 5.4 14.5 4.4 12.2C3.5 10.2 4.5 8.5 6.5 8.5Z"
        stroke="#B8F947"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 8.5C21.5 8.5 18 12.2 16 16C18 19.8 21.5 23.5 25.5 23.5C27.5 23.5 28.5 21.8 27.6 19.8C26.6 17.5 24 16 24 16C24 16 26.6 14.5 27.6 12.2C28.5 10.2 27.5 8.5 25.5 8.5Z"
        stroke="#B8F947"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.2" fill="#D7FF82" />
    </svg>
  );
};
