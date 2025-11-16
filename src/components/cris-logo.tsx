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
      <rect width="100" height="100" rx="10" fill="#E7F0FF" />
      <text
        x="50"
        y="40"
        fontSize="28"
        fill="#0053A0"
        textAnchor="middle"
        fontWeight="bold"
      >
        क्रिस
      </text>
      <text
        x="50"
        y="75"
        fontSize="28"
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
