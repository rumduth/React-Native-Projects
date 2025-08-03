import { useFavorites } from "../store/context/favorites-context";
import { MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";
import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

export default function FavoriteScreen() {
  // const { ids } = useFavorites();
  const ids = useSelector((state) => state.favoriteMeals.ids);
  const meals = MEALS.filter((meal) => ids.includes(meal.id));
  if (meals.length === 0)
    return (
      <View style={styles.rootContainer}>
        <Text style={styles.text}>You have not favorite meals yet.</Text>
      </View>
    );
  return <MealsList data={meals} />;
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
  },
});
