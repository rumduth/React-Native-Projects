import { Alert, Button, Image, View, Text, StyleSheet } from "react-native";
import {
  requestCameraPermissionsAsync,
  launchCameraAsync,
} from "expo-image-picker";
import { useState } from "react";
import { Colors } from "../../constants/colors";

export default function ImagePicker({ onImageTaken }) {
  const [pickedImage, setPickedImage] = useState("");

  async function takeImageHandler() {
    try {
      const permissionResult = await requestCameraPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          "Insufficient Permissions!",
          "You need to grant camera permissions to use this app."
        );
        return;
      }
      const image = await launchCameraAsync({
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.5,
      });
      if (!image.canceled) {
        setPickedImage(image.assets[0].uri);
        onImageTaken(image.assets[0].uri);
      }
    } catch (error) {}
  }

  let imagePreview = (
    <Text style={styles.fallbackText}>No image taken yet.</Text>
  );
  if (pickedImage) {
    imagePreview = <Image source={{ uri: pickedImage }} style={styles.image} />;
  }

  return (
    <View>
      <View style={styles.imagePreview}>{imagePreview}</View>
      <Button title="Take image" onPress={takeImageHandler} />
    </View>
  );
}

const styles = StyleSheet.create({
  imagePreview: {
    width: "100%",
    height: 200,
    marginVertical: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.primary100,
    borderRadius: 4,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  fallbackText: {
    textAlign: "center",
    color: Colors.primary500,
    fontWeight: "bold",
  },
});
