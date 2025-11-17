import React from 'react';
import { cn } from '@/lib/utils';

const CrisLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      fontFamily="sans-serif"
    >
      <circle cx="50" cy="50" r="50" fill="white" />
      <text
        x="50"
        y="45"
        fontSize="42"
        fill="#0053A0"
        textAnchor="middle"
        fontWeight="bold"
      >
        क्रिस
      </text>
      <text
        x="50"
        y="85"
        fontSize="44"
        fill="#0053A0"
        textAnchor="middle"
        fontWeight="bold"
      >
        CRIS
      </text>
    </svg>
  );
};

export default CrisLogo;
