import { StyleSheet, Text, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { COLORS } from "../constants/colors";

type Props = { percent: number; size?: number; strokeWidth?: number };

// Circular progress ring with the percentage in the middle. Used on Home and Progress.
export default function ProgressRing({ percent, size = 100, strokeWidth = 10 }: Props) {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference * (1 - clamped / 100);

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={COLORS.trackBlue}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {clamped > 0 && (
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={COLORS.blue}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            rotation="-90"
            origin={`${center}, ${center}`}
            fill="none"
          />
        )}
      </Svg>
      <View style={styles.label}>
        <Text style={[styles.percent, { fontSize: size * 0.22 }]}>{clamped}%</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { ...StyleSheet.absoluteFillObject, alignItems: "center", justifyContent: "center" },
  percent: { fontWeight: "800", color: COLORS.navy },
});
