import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    ids: [],
  },
  reducers: {
    addFavorite(state, action) {
      let id = action.payload;
      if (!state.ids.includes(id)) state.ids.push(id);
    },
    removeFavorite(state, action) {
      let id = action.payload;
      state.ids = state.ids.filter((x) => x !== id);
    },
  },
});

export const { addFavorite, removeFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
