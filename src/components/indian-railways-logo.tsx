
import { cn } from "@/lib/utils";

const IndianRailwaysLogo = ({ className }: { className?: string }) => {
  const whiteCircleRadius = 48;
  const redCircleRadius = 25;
  const center = 100;
  const numLines = 9;
  const lines = Array.from({ length: numLines }).map((_, i) => {
    const y = center - whiteCircleRadius + ((whiteCircleRadius * 2) / (numLines + 1)) * (i + 1);
    
    // Full width of the line across the white circle
    const full_x_offset = Math.sqrt(whiteCircleRadius*whiteCircleRadius - (y-center)*(y-center));
    const full_x1 = center - full_x_offset;
    const full_x2 = center + full_x_offset;

    // Check if the line is outside the inner red circle's vertical bounds
    if (y < center - redCircleRadius || y > center + redCircleRadius) {
      return [{ y, x1: full_x1, x2: full_x2 }];
    }

    // Line is inside the red circle's vertical bounds, so we need to split it
    const red_x_offset = Math.sqrt(redCircleRadius*redCircleRadius - (y-center)*(y-center));
    const segment1_x1 = full_x1;
    const segment1_x2 = center - red_x_offset;
    const segment2_x1 = center + red_x_offset;
    const segment2_x2 = full_x2;

    return [
        { y, x1: segment1_x1, x2: segment1_x2 },
        { y, x1: segment2_x1, x2: segment2_x2 }
    ];

  }).flat();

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
      
      {lines.map((line, index) => (
        <line
          key={index}
          x1={line.x1}
          y1={line.y}
          x2={line.x2}
          y2={line.y}
          stroke="#D43535"
          strokeWidth="1.5"
        />
      ))}

      <circle cx="100" cy="100" r="25" fill="#D43535" />
      <circle cx="100" cy="100" r="15" fill="white" />
      <circle cx="100" cy="80" r="6" fill="#D43535" stroke="white" strokeWidth="2" />
      <circle cx="100" cy="100" r="20" fill="none" stroke="white" strokeWidth="2" />
      <circle cx="100" cy="100" r="52" fill="none" stroke="white" strokeWidth="2" />
      
      <rect x="80" y="120" width="8" height="8" fill="#D43535" />
      <rect x="83" y="123" width="2" height="2" fill="white" />
      <rect x="112" y="120" width="8" height="8" fill="#D43535" />
      <rect x="115" y="123" width="2" height="2" fill="white" />

      <rect x="81" y="130" width="38" height="5" fill="white" stroke="#D43535" strokeWidth="1" />
      <circle cx="92.5" cy="132.5" r="3.5" fill="white" stroke="#D43535" strokeWidth="0.5" />
      <circle cx="107.5" cy="132.5" r="3.5" fill="white" stroke="#D43535" strokeWidth="0.5" />
      <rect x="81" y="140" width="38" height="5" fill="white" />
      <polygon points="81,145 119,145 100,156" fill="white" />
      <rect x="85" y="143" width="2" height="2" fill="#D43535" />
      <rect x="89" y="143" width="2" height="2" fill="#D43535" />
      <rect x="93" y="143" width="2" height="2" fill="#D43535" />
      <rect x="97" y="143" width="2" height="2" fill="#D43535" />
      <rect x="101" y="143" width="2" height="2" fill="#D43535" />
      <rect x="105" y="143" width="2" height="2" fill="#D43535" />
      <rect x="109" y="143" width="2" height="2" fill="#D43535" />
      <rect x="113" y="143" width="2" height="2" fill="#D43535" />
      <rect x="89" y="147" width="2" height="2" fill="#D43535" />
      <rect x="93" y="147" width="2" height="2" fill="#D43535" />
      <rect x="97" y="147" width="2" height="2" fill="#D43535" />
      <rect x="101" y="147" width="2" height="2" fill="#D43535" />
      <rect x="105" y="147" width="2" height="2" fill="#D43535" />
      <rect x="109" y="147" width="2" height="2" fill="#D43535" />
      <rect x="93" y="151" width="2" height="2" fill="#D43535" />
      <rect x="97" y="151" width="2" height="2" fill="#D43535" />
      <rect x="101" y="151" width="2" height="2" fill="#D43535" />
      <rect x="105" y="151" width="2" height="2" fill="#D43535" />
      
      <polygon points="35,135 70,100 70,135" fill="white" />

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
