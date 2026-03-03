import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";

export default function StealthScreen() {
  const [stealth, setStealth] = useState(true);

  return (
    <View>
      {stealth ? (
        <Text style={{ fontSize: 30 }}>🌤 30°C Sunny</Text>
      ) : (
        <Text>Emergency Dashboard</Text>
      )}

      <TouchableOpacity onLongPress={() => setStealth(!stealth)}>
        <Text>Hold Here</Text>
      </TouchableOpacity>
    </View>
  );
}