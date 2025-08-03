import { StyleSheet, Text, Pressable } from "react-native";

export default function GoalItem({ itemData, onDeleteItem }) {
  return (
    <Pressable
      onPress={() => onDeleteItem(itemData.item.id)}
      style={({ pressed }) => pressed && styles.pressedItem}
    >
      <Text key={itemData.item.id} style={styles.goalItem}>
        {itemData.item.goal}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,
    borderRadius: 6,
    backgroundColor: "#5e08cc",
    padding: 8,
    color: "white",
  },
  pressedItem: {
    opacity: 0.5,
  },
});
