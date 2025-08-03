import { useEffect, useState } from "react";
import PlacesList from "../components/Places/PlacesList";
import { StyleSheet } from "react-native";
import { fetchPlaces } from "../util/database";

export default function AllPlaces({ route }) {
  const [loadedPlaces, setLoadedPlaces] = useState([]);
  useEffect(() => {
    if (route.params?.place) {
      fetchPlaces().then((res) => setLoadedPlaces(res));
    }
  }, [route]);
  return <PlacesList places={loadedPlaces} />;
}

const styte = StyleSheet.create({});
