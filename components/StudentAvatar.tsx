import * as React from "react";
import { Avatar } from "react-native-paper";
import { View } from "react-native";

const colors = [
  "#1976d2",
  "#03dac6",
  "#ff9800",
  "#9c27b0",
  "#f44336",
  "#4caf50",
  "#2196f3",
  "#e91e63",
];

function getColor(name: string) {
  // simple hash to pick a color based on name
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function StudentAvatar({ name }: { name: string }) {
  const initials = name
    ? name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "?";

  const backgroundColor = getColor(name);

  return (
    <View style={{ marginRight: 8 }}>
      <Avatar.Text
        label={initials}
        size={42}
        style={{
          backgroundColor,
          elevation: 3,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 2,
        }}
      />
    </View>
  );
}
