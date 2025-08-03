const { configureStore } = require("@reduxjs/toolkit");
import favoriteReducer from "./favorites";
export const store = configureStore({
  reducer: {
    favoriteMeals: favoriteReducer,
  },
});
