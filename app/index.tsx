import React, { useEffect, useState } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";

import * as Location from "expo-location";

const { width, height } = Dimensions.get("window");

export default function App() {
  const [location, setLocation] = useState<any>(null);
  const [drivers, setDrivers] = useState<any>([]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") return;

      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc.coords);

      generateDummyDrivers(loc.coords);
    })();
  }, []);

  // Create fake drivers near user
  const generateDummyDrivers = (coords: any) => {
    const list = [];

    for (let i = 0; i < 5; i++) {
      list.push({
        id: i.toString(),
        latitude: coords.latitude + (Math.random() - 0.5) * 0.01,
        longitude: coords.longitude + (Math.random() - 0.5) * 0.01,
      });
    }

    setDrivers(list);
  };

  // Animate driver movement
  useEffect(() => {
    const interval = setInterval(() => {
      setDrivers((prev: any) =>
        prev.map((d: any) => ({
          ...d,
          latitude: d.latitude + (Math.random() - 0.5) * 0.0005,
          longitude: d.longitude + (Math.random() - 0.5) * 0.0005,
        })),
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!location) return <View style={styles.container} />;

  return (
    <View style={styles.container}>
      {/*<MapView
        style={styles.map}
        showsUserLocation
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.04,
          longitudeDelta: 0.04,
        }}
      >
        {drivers.map((driver: any) => (
          <Marker
            key={driver.id}
            coordinate={{
              latitude: driver.latitude,
              longitude: driver.longitude,
            }}
            title="Driver"
          />
        ))}
      </MapView>*/}
      <Button variant="destructive">
        <Text>Click me</Text>
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width,
    height,
  },
});
