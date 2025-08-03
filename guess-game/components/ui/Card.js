import { StyleSheet, View } from "react-native";
import Colors from "../../constants/colors";
export default function Card({ children, style }) {
  return <View style={[styles.inputContainer, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  inputContainer: {
    padding: 16,
    backgroundColor: Colors.primary800,
    marginHorizontal: 24,
    borderRadius: 8,
    elevation: 4,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.5,
    justifyContent: "center",
    alignItems: "center",
  },
});
