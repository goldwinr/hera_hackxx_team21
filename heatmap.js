import MapView, { Marker } from "react-native-maps";
import firestore from "@react-native-firebase/firestore";
import React, { useEffect, useState } from "react";

export default function SafeZoneMap() {
  const [markers, setMarkers] = useState([]);

  useEffect(() => {
    firestore()
      .collection("sos_alerts")
      .onSnapshot(snapshot => {
        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setMarkers(data);
      });
  }, []);

  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{
        latitude: 20.5937,
        longitude: 78.9629,
        latitudeDelta: 5,
        longitudeDelta: 5
      }}
    >
      {markers.map(marker => (
        <Marker
          key={marker.id}
          coordinate={{
            latitude: marker.latitude,
            longitude: marker.longitude
          }}
        />
      ))}
    </MapView>
  );
}