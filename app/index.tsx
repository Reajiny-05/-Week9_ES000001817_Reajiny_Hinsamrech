import { Camera } from "expo-camera";
import { copyAsync, Paths } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import { useState } from "react";
import { Alert, Button, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const [image, setImage] = useState<string | null>(null);

  // OPEN CAMERA 
  const openCamera = async () => {
    const permission = await Camera.requestCameraPermissionsAsync();

    if (!permission.granted) {
      alert("Camera permission is required!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // OPEN GALLERY
  const openGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Gallery permission is required!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // SAVE IMAGE
  const saveImage = async () => {
    if (!image) {
      Alert.alert("No image", "Please select or capture an image first");
      return;
    }

    const permission = await MediaLibrary.requestPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Media library permission is required to save images");
      return;
    }

    try {
      const fileName = image.split("/").pop();

      if (!fileName) {
        Alert.alert("Error", "File path is not available.");
      return;
      }

      const newPath = Paths.document.uri + "/" + fileName;

      await copyAsync({
        from: image,
        to: newPath,
      });

      await MediaLibrary.saveToLibraryAsync(newPath);

      Alert.alert("Success", "Image has been saved to your device gallery.");
      } catch (error) {
      Alert.alert("Error", "Failed to save image.");
      console.log(error);
      }
    };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Name - NIM
      </Text>
      
      <View style={styles.button}>
        <Button title="OPEN CAMERA" onPress={openCamera} />
      </View>
      
      <View style={styles.button}>
        <Button title="OPEN GALLERY" onPress={openGallery} />
      </View>

      <View style={styles.button}>
        <Button title="SAVE IMAGE" onPress={saveImage} />
      </View>

      {image && (
        <Image source={{ uri: image }} style={styles.image} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    marginBottom: 10,
  },
  button: {
    marginVertical: 5,
    width: 150,
  },
  image: {
    width: 250,
    height: 200, 
    marginTop: 20,
  },
});