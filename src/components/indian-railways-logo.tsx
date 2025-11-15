
import { cn } from "@/lib/utils";

const IndianRailwaysLogo = ({ className }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
    >
      <defs>
        <path
          id="upperCurve"
          fill="none"
          d="M 40,115 A 65,65 0 1 1 160,115"
        />
        <path
          id="lowerCurve"
          fill="none"
          d="M 160,85 A 65,65 0 0 1 40,85"
        />
        <path
          id="rightCurve"
          fill="none"
          d="M 100, 35 A 65 65 0 0 1 100 165"
        />
        <path
          id="leftCurve"
          fill="none"
          d="M 100, 165 A 65 65 0 0 1 100 35"
        />
      </defs>
      
      <circle cx="100" cy="100" r="95" fill="#D43535" />
      <circle cx="100" cy="100" r="48" fill="white" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="white" strokeWidth="2" />
      <circle cx="100" cy="100" r="30" fill="#D43535" />

      <text
        fill="white"
        fontSize="23"
        fontWeight="bold"
        letterSpacing="2"
        fontFamily="var(--font-roboto), sans-serif"
      >
        <textPath href="#rightCurve" startOffset="50%" textAnchor="middle">
          INDIAN RAILWAYS
        </textPath>
      </text>
      
      <text
        fill="white"
        fontSize="26"
        fontWeight="bold"
        fontFamily="var(--font-noto-sans-devanagari), sans-serif"
      >
        <textPath href="#leftCurve" startOffset="50%" textAnchor="middle">
          भारतीय रेल
        </textPath>
      </text>
    </svg>
  );
};

export default IndianRailwaysLogo;
