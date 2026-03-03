import React, { useEffect } from "react";
import { View, Text } from "react-native";
import RNShake from "react-native-shake";
import Geolocation from "@react-native-community/geolocation";
import axios from "axios";

export default function App() {

  useEffect(() => {
    const subscription = RNShake.addListener(() => {
      sendSOS();
    });

    return () => subscription.remove();
  }, []);

  const sendSOS = () => {
    Geolocation.getCurrentPosition(
      position => {
        axios.post("https://your-backend-url.com/api/sendSOS", {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      error => console.log(error),
      { enableHighAccuracy: true }
    );
  };

  return (
    <View>
      <Text>Safety App Running...</Text>
    </View>
  );
}