import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext({
  ids: [],
  addFavorite: (id) => {},
  removeFavorite: (id) => {},
});

export default function FavoriteProvider({ children }) {
  const [ids, setIds] = useState([]);
  function addFavorite(id) {
    const idx = ids.findIndex((el) => el.id === id);
    if (idx === -1) setIds((prev) => [...prev, id]);
  }
  function removeFavorite(id) {
    setIds((prev) => prev.filter((el) => el !== id));
  }

  return (
    <FavoritesContext.Provider value={{ ids, addFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  let ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("Wrong location");
  return ctx;
}
