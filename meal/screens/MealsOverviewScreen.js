import { MEALS } from "../data/dummy-data";
import MealsList from "../components/MealsList/MealsList";
export default function MealsOverviewScreen({ route }) {
  const { params } = route;
  const catId = params.categoryId;
  const displayedMeals = MEALS.filter((mealItem) =>
    mealItem.categoryIds.includes(catId)
  );

  return <MealsList data={displayedMeals} />;
}
