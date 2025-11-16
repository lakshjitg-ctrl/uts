import React from "react";
import { cn } from "@/lib/utils";

const whiteCircleRadius = 48;
const redCircleRadius = 23;
const center = 100;
const numLines = 9;

// Calculate lines
const linesData = Array.from({ length: numLines }).map((_, i) => {
  const y = center - whiteCircleRadius + ((whiteCircleRadius * 2) / (numLines + 1)) * (i + 1);
  
  const full_x_offset = Math.sqrt(whiteCircleRadius*whiteCircleRadius - (y-center)*(y-center));
  const full_x1 = center - full_x_offset;
  const full_x2 = center + full_x_offset;

  if (y < center - redCircleRadius || y > center + redCircleRadius) {
    return [{ y, x1: full_x1, x2: full_x2 }];
  }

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
const starRadius = 66;
const starSize = 5;

const stars = Array.from({ length: numStars }).map((_, i) => {
    const angle = (i / numStars) * 2 * Math.PI - Math.PI / 2;
    const cx = center + starRadius * Math.cos(angle);
    const cy = center + starRadius * Math.sin(angle);

    let points = "";
    for (let j = 0; j < 5; j++) {
        const outerAngle = angle + (j * 2 * Math.PI) / 5;
        const innerAngle = outerAngle + Math.PI / 5;
        const outerX = cx + starSize * Math.cos(outerAngle);
        const outerY = cy + starSize * Math.sin(outerAngle);
        const innerX = cx + (starSize / 2) * Math.cos(innerAngle);
        const innerY = cy + (starSize / 2) * Math.sin(innerAngle);
        points += `${Number(outerX.toFixed(3))},${Number(outerY.toFixed(3))} `;
        points += `${Number(innerX.toFixed(3))},${Number(innerY.toFixed(3))} `;
    }
    return points.trim();
});


const IndianRailwaysLogo = ({ className }: { className?: string }) => {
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
          d="M 100, 175 A 75 75 0 0 1 100 25"
        />
        <path
          id="rightCurve"
          fill="none"
          d="M 100, 25 A 75 75 0 0 1 100 175"
        />
      </defs>
      
      <circle cx="100" cy="100" r="95" fill="#D43535" />
      <circle cx="71" cy="30" r="7" fill="white" />
      <circle cx="100" cy="100" r="48" fill="white" />
      
      {linesData.map((line, index) => (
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

      <circle cx="100" cy="100" r="52" fill="none" stroke="white" strokeWidth="2" />
      <circle cx="100" cy="100" r="23" fill="#D43535" />
      <circle cx="100" cy="100" r="18" fill="none" stroke="white" strokeWidth="2" />
      <circle cx="100" cy="100" r="13" fill="white" />
      <circle cx="100" cy="100" r="6" fill="#D43535" stroke="white" strokeWidth="1" />
      <circle cx="100" cy="82" r="6" fill="#D43535" stroke="white" strokeWidth="1" />
      <rect x="96" y="62" width="8" height="15" fill="white" />

      {/* 16 small red squares */}
      {Array.from({ length: 8 }).map((_, i) => (
        <React.Fragment key={`row1-${i}`}>
          <rect x={82 + i * 4.5} y={139} width={2} height={2} fill="#D43535" />
          <rect x={82 + i * 4.5} y={142} width={2} height={2} fill="#D43535" />
        </React.Fragment>
      ))}

      <polygon points="57,150 77,140 77,90" fill="white" stroke="#D43535" strokeWidth="1" />
      
      {/* 6 small red squares on inverted triangle */}
      <rect x="70" y="95" width="2" height="2" fill="#D43535" />
      <rect x="74" y="100" width="2" height="2" fill="#D43535" />
      <rect x="65" y="115" width="2" height="2" fill="#D43535" />
      <rect x="70" y="120" width="2" height="2" fill="#D4353D" />
      <rect x="62" y="125" width="2" height="2" fill="#D43535" />
      <rect x="68" y="130" width="2" height="2" fill="#D43535" />
      
      <rect x="78" y="120" width="10" height="10" fill="#D43535" />
      <circle cx="83" cy="125" r="2" fill="white" />
      <rect x="110" y="120" width="10" height="10" fill="#D43535" />
      <circle cx="115" cy="125" r="2" fill="white" />
      <rect x="82" y="130" width="36" height="5" fill="white" stroke="#D43535" strokeWidth="1"/>
      
      <rect x="81" y="138" width="38" height="8" fill="white" />
      <circle cx="90" cy="130.5" r="4" fill="white" stroke="#D43535" strokeWidth="1" />
      <circle cx="110" cy="130.5" r="4" fill="white" stroke="#D43535" strokeWidth="1" />
      <polygon points="81,146 119,146 100,156" fill="white" />
      <rect x="81" y="138" width="38" height="8" fill="white" />
      
      {/* existing red squares */}
      {Array.from({ length: 8 }).map((_, i) => (
        <React.Fragment key={`row1-existing-${i}`}>
          <rect x={82 + i * 4.5} y={139} width={2} height={2} fill="#D43535" />
          <rect x={82 + i * 4.5} y={142} width={2} height={2} fill="#D43535" />
        </React.Fragment>
      ))}

      <rect x="87" y="147" width="2" height="2" fill="#D43535" />
      <rect x="94" y="147" width="2" height="2" fill="#D43535" />
      <rect x="101" y="147" width="2" height="2" fill="#D43535" />
      <rect x="108" y="147" width="2" height="2" fill="#D43535" />
      <rect x="91" y="150" width="2" height="2" fill="#D43535" />
      <rect x="98" y="150" width="2" height="2" fill="#D43535" />
      <rect x="105" y="150" width="2" height="2" fill="#D43535" />
      <rect x="87" y="153" width="2" height="2" fill="#D43535" />
      <rect x="94" y="153" width="2" height="2" fill="#D43535" />
      <rect x="101" y="153" width="2" height="2" fill="#D43535" />
      <rect x="108" y="153" width="2" height="2" fill="#D43535" />
      <rect x="91" y="156" width="2" height="2" fill="#D43535" />
      <rect x="98" y="156" width="2" height="2" fill="#D43535" />
      <rect x="105" y="156" width="2" height="2" fill="#D43535" />

      <text
        fill="white"
        fontSize="23"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        <textPath href="#leftCurve" startOffset="50%" textAnchor="middle">
          भारतीय रेल
        </textPath>
      </text>
      <text
        fill="white"
        fontSize="23"
        fontWeight="bold"
        fontFamily="sans-serif"
      >
        <textPath href="#rightCurve" startOffset="50%" textAnchor="middle">
          INDIAN RAILWAYS
        </textPath>
      </text>
    </svg>
  );
};

export default IndianRailwaysLogo;
