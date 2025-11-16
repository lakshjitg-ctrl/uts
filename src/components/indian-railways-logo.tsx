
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
          id="leftCurve"
          fill="none"
          d="M 100, 170 A 70 70 0 0 1 100 30"
        />
        <path
          id="rightCurve"
          fill="none"
          d="M 100, 30 A 70 70 0 0 1 100 170"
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
      
      <text>
        <textPath href="#leftCurve" startOffset="50%" textAnchor="middle" fill="white" fontSize="26" fontWeight="bold">
          भारतीय रेल
        </textPath>
      </text>
      <text>
        <textPath href="#rightCurve" startOffset="50%" textAnchor="middle" fill="white" fontSize="22" fontWeight="bold">
          INDIAN RAILWAYS
        </textPath>
      </text>
      <rect x="79.5" y="122" width="7" height="7" fill="#D43535" />
      <rect x="113.5" y="122" width="7" height="7" fill="#D43535" />
      <rect x="82" y="124.5" width="2" height="2" fill="white" />
      <rect x="116" y="124.5" width="2" height="2" fill="white" />
      <rect x="81" y="130" width="38" height="5" fill="white" stroke="#D43535" strokeWidth="1" />
      <circle cx="90" cy="132.5" r="4" fill="white" stroke="#D43535" strokeWidth="1" />
      <circle cx="110" cy="132.5" r="4" fill="white" stroke="#D43535" strokeWidth="1" />
      <polygon points="81,146 119,146 100,156" fill="white" />
      <rect x="81" y="139" width="38" height="7" fill="white" />
      
      {/* Pattern on the triangle */}
      {/* Row 1 */}
      <rect x="88" y="147.5" width="1.5" height="1.5" fill="#D43535" />
      <polygon points="92,149 94,149 93,147.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="96.5" y="147.5" width="1.5" height="1.5" fill="#D43535" />
      <polygon points="100.5,149 102.5,149 101.5,147.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="105" y="147.5" width="1.5" height="1.5" fill="#D43535" />

      {/* Row 2 */}
      <polygon points="89.5,151.5 91.5,151.5 90.5,150" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="93.5" y="150" width="1.5" height="1.5" fill="#D43535" />
      <polygon points="97.5,151.5 99.5,151.5 98.5,150" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="102" y="150" width="1.5" height="1.5" fill="#D43535" />
      
      {/* Row 3 */}
      <rect x="91" y="152.5" width="1.5" height="1.5" fill="#D43535" />
      <polygon points="95,154 97,154 96,152.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="99.5" y="152.5" width="1.5" height="1.5" fill="#D43535" />

    </svg>
  );
};

export default IndianRailwaysLogo;
