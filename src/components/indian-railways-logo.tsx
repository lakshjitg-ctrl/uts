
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
      <circle cx="71" cy="30" r="5" fill="white" />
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
      <path d="M100,92.5 C 96,92.5 93,96 93,100 C 93,104 96,107.5 100,107.5 S 107,104 107,100 C 107,96 104,92.5 100,92.5z M100,94.5 A5.5,5.5 0 0,1 105.5,100 A5.5,5.5 0 0,1 100,105.5 A5.5,5.5 0 0,1 94.5,100 A5.5,5.5 0 0,1 100,94.5z" fill="red"/>
      <polygon points="55,150 75,140 75,90" fill="white" stroke="#D43535" strokeWidth="1.5" />
      <line x1="55" y1="145" x2="75" y2="140" stroke="#D43535" strokeWidth="1.5" />
      <line x1="55" y1="141" x2="75" y2="140" stroke="#D43535" strokeWidth="1.5" />
      <line x1="55" y1="137" x2="75" y2="140" stroke="#D43535" strokeWidth="1.5" />
      <polygon points="67,117 71,125 74,121 68,113" fill="#D43535" />
    </svg>
  );
};

export default IndianRailwaysLogo;
