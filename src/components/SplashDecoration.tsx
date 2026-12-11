import { StyleSheet } from "react-native";
import Svg, { Defs, LinearGradient as SvgGradient, Path, Stop } from "react-native-svg";

// One slab of the stack. Moving it down by dy draws the layers underneath.
function slab(dy: number): string {
  return `M70 ${540 + dy} L190 ${500 + dy} L295 ${540 + dy} L175 ${580 + dy} Z`;
}

// Soft background shapes for the splash screen: a light wave at the top,
// a blue wave at the bottom and a stack of three layers above the button.
// Drawn on a 360 x 760 canvas that is anchored to the bottom of the screen.
export default function SplashDecoration() {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      width="100%"
      height="100%"
      viewBox="0 0 360 760"
      preserveAspectRatio="xMidYMax slice"
      pointerEvents="none"
    >
      <Defs>
        <SvgGradient id="topWave" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#7FB2FF" stopOpacity="0.35" />
          <Stop offset="1" stopColor="#EAF2FF" stopOpacity="0.05" />
        </SvgGradient>
        <SvgGradient id="bottomWave" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#7FB2FF" stopOpacity="0.55" />
          <Stop offset="1" stopColor="#CFE2FF" stopOpacity="0.15" />
        </SvgGradient>
        <SvgGradient id="slabTop" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" />
          <Stop offset="1" stopColor="#CFE2FF" stopOpacity="0.85" />
        </SvgGradient>
      </Defs>

      <Path
        d="M360 40 C300 90 250 120 190 150 C120 185 60 215 0 300 L0 120 C60 60 120 20 190 0 L360 0 Z"
        fill="url(#topWave)"
      />
      <Path
        d="M0 640 C70 560 150 600 230 540 C290 495 330 470 360 440 L360 760 L0 760 Z"
        fill="url(#bottomWave)"
      />
      <Path
        d="M0 700 C90 660 170 700 260 640 C310 606 340 590 360 575 L360 760 L0 760 Z"
        fill="#9CC4FF"
        fillOpacity={0.35}
      />

      {/* Three stacked layers, bottom one first. A round-joined stroke rounds the corners. */}
      <Path
        d={slab(34)}
        fill="#B9D4FF"
        fillOpacity={0.6}
        stroke="#B9D4FF"
        strokeOpacity={0.6}
        strokeWidth={22}
        strokeLinejoin="round"
      />
      <Path
        d={slab(17)}
        fill="#CFE2FF"
        fillOpacity={0.8}
        stroke="#CFE2FF"
        strokeOpacity={0.8}
        strokeWidth={22}
        strokeLinejoin="round"
      />
      <Path
        d={slab(0)}
        fill="url(#slabTop)"
        stroke="url(#slabTop)"
        strokeWidth={22}
        strokeLinejoin="round"
      />
    </Svg>
  );
}
