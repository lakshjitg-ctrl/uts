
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
      
      <line x1="68.0" y1="61.6" x2="132.0" y2="61.6" stroke="#D43535" strokeWidth="1.5" />
      <line x1="59.9" y1="71.2" x2="140.1" y2="71.2" stroke="#D43535" strokeWidth="1.5" />
      <line x1="54.4" y1="80.8" x2="145.6" y2="80.8" stroke="#D43535" strokeWidth="1.5" />
      <line x1="52.0" y1="90.4" x2="148.0" y2="90.4" stroke="#D4T3535" strokeWidth="1.5" />
      <line x1="52" y1="100" x2="148" y2="100" stroke="#D43535" strokeWidth="1.5" />
      <line x1="52.0" y1="109.6" x2="148.0" y2="109.6" stroke="#D43535" strokeWidth="1.5" />
      <line x1="54.4" y1="119.2" x2="145.6" y2="119.2" stroke="#D43535" strokeWidth="1.5" />
      <line x1="59.9" y1="128.8" x2="140.1" y2="128.8" stroke="#D43535" strokeWidth="1.5" />
      <line x1="68.0" y1="138.4" x2="132.0" y2="138.4" stroke="#D43535" strokeWidth="1.5" />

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
