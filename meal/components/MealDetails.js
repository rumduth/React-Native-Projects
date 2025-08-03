import { StyleSheet, Text, View } from "react-native";

export default function MealDetails({
  duration,
  affordability,
  complexity,
  style,
  textStyle,
}) {
  return (
    <View style={[styles.details, style]}>
      <Text style={textStyle}>{duration}m</Text>
      <Text style={textStyle}>{complexity.toUpperCase()}</Text>
      <Text style={textStyle}>{affordability.toUpperCase()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  details: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    justifyContent: "space-between",
  },
});
