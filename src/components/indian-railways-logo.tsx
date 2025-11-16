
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

  const numStars = 17;
  const starRadius = 62;
  const starSize = 3;
  const stars = Array.from({ length: numStars }).map((_, i) => {
    const angle = (i / numStars) * 2 * Math.PI - Math.PI / 2;
    const cx = center + starRadius * Math.cos(angle);
    const cy = center + starRadius * Math.sin(angle);
    
    let points = "";
    for (let j = 0; j < 5; j++) {
        const outerAngle = angle + (j * 2 * Math.PI) / 5;
        const innerAngle = outerAngle + Math.PI / 5;
        points += `${cx + starSize * Math.cos(outerAngle)},${cy + starSize * Math.sin(outerAngle)} `;
        points += `${cx + (starSize/2) * Math.cos(innerAngle)},${cy + (starSize/2) * Math.sin(innerAngle)} `;
    }
    return points;
  });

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
      <circle cx="100" cy="10" r="5" fill="white" />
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

      {stars.map((points, index) => (
        <polygon key={index} points={points} fill="white" />
      ))}

      <circle cx="100" cy="100" r="25" fill="#D43535" />
      <circle cx="100" cy="100" r="15" fill="white" />
      <path
          d="M 100 92 C 95 97, 95 103, 100 108 C 105 103, 105 97, 100 92 Z M 93 100 C 96 103, 104 103, 107 100 C 104 97, 96 97, 93 100 Z"
          fill="#D43535"
      />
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
      <rect x="81" y="139" width="38" height="7" fill="white" />
      
      {/* Pattern on the horizontal rectangle */}
      {/* Row 1 */}
      <rect x="83" y="140.5" width="2" height="2" fill="#D43535" />
      <polygon points="87,142.5 89,142.5 88,140.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="91" y="140.5" width="2" height="2" fill="#D43535" />
      <polygon points="95,142.5 97,142.5 96,140.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="99" y="140.5" width="2" height="2" fill="#D43535" />
      <polygon points="103,142.5 105,142.5 104,140.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="107" y="140.5" width="2" height="2" fill="#D43535" />
      <polygon points="111,142.5 113,142.5 112,140.5" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="115" y="140.5" width="2" height="2" fill="#D43535" />

      {/* Row 2 */}
      <polygon points="83,145 85,145 84,143" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="87" y="143" width="2" height="2" fill="#D43535" />
      <polygon points="91,145 93,145 92,143" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="95" y="143" width="2" height="2" fill="#D43535" />
      <polygon points="99,145 101,145 100,143" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="103" y="143" width="2" height="2" fill="#D43535" />
      <polygon points="107,145 109,145 108,143" fill="none" stroke="#D43535" strokeWidth="0.5" />
      <rect x="111" y="143" width="2" height="2" fill="#D43535" />
      <polygon points="115,145 117,145 116,143" fill="none" stroke="#D43535" strokeWidth="0.5" />
      
      <polygon points="81,146 119,146 100,156" fill="white" />
      
      {/* Pattern on inverted triangle */}
      <rect x="88" y="147" width="2.5" height="2.5" fill="#D43535" />
      <rect x="92.5" y="147" width="2.5" height="2.5" fill="#D43535" />
      <rect x="97" y="147" width="2.5" height="2.5" fill="#D43535" />
      <rect x="101.5" y="147" width="2.5" height="2.5" fill="#D43535" />
      <rect x="106" y="147" width="2.5" height="2.5" fill="#D43535" />
      <rect x="90.25" y="149.5" width="2.5" height="2.5" fill="#D43535" />
      <rect x="94.75" y="149.5" width="2.5" height="2.5" fill="#D43535" />
      <rect x="99.25" y="149.5" width="2.5" height="2.5" fill="#D43535" />
      <rect x="103.75" y="149.5" width="2.5" height="2.5" fill="#D43535" />
      <polygon points="55, 150 75, 140 75, 90" fill="white" stroke="#D43535" strokeWidth="1" />
      <polygon points="71,117 74,121 71,125 67,121" fill="#D43535" />
      <line x1="55" y1="145" x2="75" y2="140" stroke="#D43535" strokeWidth="1" />
      <line x1="55" y1="141" x2="75" y2="140" stroke="#D43535" strokeWidth="1" />
      <line x1="55" y1="137" x2="75" y2="140" stroke="#D43535" strokeWidth="1" />
    </svg>
  );
};

export default IndianRailwaysLogo;
