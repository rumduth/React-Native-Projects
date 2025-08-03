import { useNavigation } from "@react-navigation/native";
import { View, FlatList, StyleSheet } from "react-native";
import MealItem from "./MealItem";
export default function MealsList({ data }) {
  const navigation = useNavigation();
  function handlePress(item) {
    navigation.navigate("MealDetail", { item });
  }
  function renderItem(itemData) {
    return (
      <MealItem
        item={itemData.item}
        onPress={() => handlePress(itemData.item)}
      />
    );
  }
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
