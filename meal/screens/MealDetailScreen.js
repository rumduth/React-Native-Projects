import { useNavigation, useRoute } from "@react-navigation/native";
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import MealDetails from "../components/MealDetails";
import Subtitle from "../components/MealDetail/Subtitle";
import List from "../components/MealDetail/List";
import { useLayoutEffect } from "react";
import IconButton from "../components/IconButton";
import { useFavorites } from "../store/context/favorites-context";
import { addFavorite, removeFavorite } from "../store/redux/favorites";
import { useDispatch, useSelector } from "react-redux";

export default function MealDetailScreen() {
  const router = useRoute();
  const navigation = useNavigation();
  const meal = router.params.item;
  //For Context API
  // const { addFavorite, ids, removeFavorite } = useFavorites();

  //For Redux
  const ids = useSelector((state) => state.favoriteMeals.ids);
  const dispatch = useDispatch();
  const mealIsFavorite = ids.includes(meal.id);

  function headerButtonPressHandler() {
    //For Context API
    // if (mealIsFavorite) removeFavorite(meal.id);
    // else addFavorite(meal.id);
    if (mealIsFavorite) dispatch(removeFavorite(meal.id));
    else dispatch(addFavorite(meal.id));
  }

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <IconButton
          onPress={headerButtonPressHandler}
          icon="star"
          color={mealIsFavorite ? "white" : "black"}
        />
      ),
    });
  }, [navigation, headerButtonPressHandler, mealIsFavorite]);
  return (
    <ScrollView style={styles.screen}>
      <Image source={{ uri: meal.imageUrl }} style={styles.image} />
      <Text style={styles.title}>{meal.title}</Text>
      <MealDetails
        duration={meal.duration}
        complexity={meal.complexity}
        affordability={meal.affordability}
        textStyle={styles.detailText}
      />
      <View style={styles.listContainer}>
        <Subtitle>Ingredients</Subtitle>
        <List data={meal.ingredients} />

        <Subtitle>Steps</Subtitle>
        <List data={meal.steps} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginBottom: 30,
  },
  image: {
    width: "100%",
    height: 350,
  },
  title: {
    fontWeight: "bold",
    fontSize: 20,
    margin: 8,
    textAlign: "center",
    color: "white",
  },
  detailText: {
    color: "white",
  },
  listContainer: {
    width: "80%",
    marginHorizontal: "auto",
  },
});
