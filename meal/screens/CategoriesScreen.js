import { FlatList } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoryGridTile from "../components/CategoryGridTile";

export default function CategoriesScreen({ navigation }) {
  function pressHandler(item) {
    navigation.navigate("MealsOverview", {
      categoryId: item.id,
    });
  }

  return (
    <FlatList
      data={CATEGORIES}
      key="categories-grid"
      numColumns={2}
      renderItem={(itemData) => (
        <CategoryGridTile
          key={itemData.item.id}
          color={itemData.item.color}
          title={itemData.item.title}
          onPress={() => pressHandler(itemData.item)}
        />
      )}
    />
  );
}
