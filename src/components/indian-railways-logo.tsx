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
          d="M 40,115 A 60,60 0 1 1 160,115"
        />
        <path
          id="lowerCurve"
          fill="none"
          d="M 160,85 A 60,60 0 0 1 40,85"
        />
      </defs>
      
      <circle cx="100" cy="100" r="98" fill="#D43535" />
      
      <text
        fill="white"
        fontSize="22"
        fontWeight="bold"
        letterSpacing="2"
        fontFamily="var(--font-roboto), sans-serif"
      >
        <textPath href="#upperCurve" startOffset="50%" textAnchor="middle">
          INDIAN RAILWAYS
        </textPath>
      </text>
      
      <text
        fill="white"
        fontSize="28"
        fontWeight="bold"
        fontFamily="var(--font-noto-sans-devanagari), sans-serif"
      >
        <textPath href="#lowerCurve" startOffset="50%" textAnchor="middle">
          भारतीय रेल
        </textPath>
      </text>

       <path d="M99.5,62.5 L99.5,72.5 M100.5,62.5 L100.5,72.5 M96,75 L104,75" stroke="white" strokeWidth="1.5" />
        <circle cx="100" cy="80" r="7" fill="none" stroke="white" strokeWidth="1.5" />
        <path d="M96,88 L104,88 M93,92 L107,92 L107,98 L93,98 Z" stroke="white" fill="none" strokeWidth="1.5" />
        <circle cx="96" cy="102" r="2" fill="white" />
        <circle cx="104" cy="102" r="2" fill="white" />
        <path d="M85,106 L115,106 L120,130 L80,130 Z" fill="none" stroke="white" strokeWidth="1.5" />
        <path d="M88,110 L112,110 L112,114 L88,114 Z" fill="white" />
        <path d="M88,118 L94,124" stroke="white" strokeWidth="1" />
        <path d="M98,118 L104,124" stroke="white" strokeWidth="1" />
        <path d="M108,118 L112,122" stroke="white" strokeWidth="1" />
    </svg>
  );
};

export default IndianRailwaysLogo;
