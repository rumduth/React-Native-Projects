import { StyleSheet, View, Alert, Text, Image } from "react-native";
import OutlinedButton from "../UI/OutlinedButton";
import { Colors } from "../../constants/colors";
import {
  getCurrentPositionAsync,
  requestForegroundPermissionsAsync,
} from "expo-location";
import { useEffect, useState } from "react";
import { getAddress, getMapReview } from "../../util/location";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function LocationPicker({ onLocationPick }) {
  const [pickedLocation, setPickedLocation] = useState(null);
  const route = useRoute();
  const navigation = useNavigation();
  async function getLocationHandler() {
    try {
      const permissionResult = await requestForegroundPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          "Insufficient Permissions!",
          "You need to grant location permissions to use this app."
        );
        return;
      }
      const location = await getCurrentPositionAsync();
      setPickedLocation({
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      });
      let address = await getAddress(
        location.coords.latitude,
        location.coords.longitude
      );
      onLocationPick({
        address,
        lat: location.coords.latitude,
        lng: location.coords.longitude,
      });
    } catch (error) {
      Alert.alert(
        "Could not fetch location!",
        "Please try again later or pick a location on the map."
      );
    }
  }

  function pickOnMapHandler() {
    navigation.navigate("Map");
  }

  let locationPreview = (
    <Text style={styles.fallbackText}>No location picked yet.</Text>
  );

  if (pickedLocation) {
    locationPreview = (
      <Image
        source={{ uri: getMapReview(pickedLocation.lat, pickedLocation.lng) }}
        style={styles.image}
      />
    );
  }

  useEffect(() => {
    if (route.params?.pickedLat && route.params?.pickedLng) {
      setPickedLocation({
        lat: route.params.pickedLat,
        lng: route.params.pickedLng,
      });
      getAddress(route.params.pickedLat, route.params.pickedLng).then((res) =>
        onLocationPick({
          address: res,
          lat: route.params.pickedLat,
          lng: route.params.pickedLng,
        })
      );
    }
  }, [route.params?.pickedLat, route.params?.pickedLng]);

  return (
    <View>
      <View style={styles.mapPreview}>{locationPreview}</View>
      <View style={styles.actions}>
        <OutlinedButton icon="location" onPress={getLocationHandler}>
          Locate User
        </OutlinedButton>
        <OutlinedButton icon="map" onPress={pickOnMapHandler}>
          Pick on Map
        </OutlinedButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mapPreview: {
    marginVertical: 8,
    width: "100%",
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  fallbackText: {
    textAlign: "center",
    color: Colors.primary500,
    fontWeight: "bold",
  },
  locationText: {
    textAlign: "center",
    color: Colors.primary700,
    fontWeight: "bold",
    fontSize: 16,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
