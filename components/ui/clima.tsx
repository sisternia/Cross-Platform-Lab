import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Location from "expo-location";
import LottieView from "lottie-react-native";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = "c7ffa6be377a3302dbabee32234a6480";

type WeatherType = {
  name: string;
  main: { temp: number };
  weather: [{ description: string }];
};

type WeatherForecast = {
  main: { temp: number };
  dt: number;
};

const ForecastItem = ({ forecast }: { forecast: WeatherForecast }) => {
  return (
    <BlurView intensity={30} style={styles.forecastItem}>
      <Text style={styles.forecastTemp}>{Math.round(forecast.main.temp)}°C</Text>
      <Text style={styles.forecastDate}>
        {new Date(forecast.dt * 1000).toLocaleString("en-US", {
          weekday: "short",
          hour: "numeric",
        })}
      </Text>
    </BlurView>
  );
};

export default function ClimaScreen() {
  const [weather, setWeather] = useState<WeatherType>();
  const [forecast, setForecast] = useState<WeatherForecast[]>();
  const [location, setLocation] = useState<Location.LocationObject>();
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchWeather = async (city?: string) => {
    try {
      let url = `${BASE_URL}/weather?appid=${API_KEY}&units=metric`;
      if (city) url += `&q=${city}`;
      else if (location)
        url += `&lat=${location.coords.latitude}&lon=${location.coords.longitude}`;
      else return;

      const res = await fetch(url);
      const data = await res.json();
      if (!data.main) return;
      setWeather(data);
    } catch {
      setErrorMsg("Failed to load weather.");
    }
  };

  const fetchForecast = async () => {
    if (!location) return;

    const url = `${BASE_URL}/forecast?lat=${location.coords.latitude}&lon=${location.coords.longitude}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.list) setForecast(data.list);
  };

  useEffect(() => {
    fetchWeather();
    fetchForecast();
  }, [location]);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setErrorMsg("Permission denied");
        return;
      }
      const loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
    })();
  }, []);

  if (errorMsg)
    return (
      <View style={styles.center}>
        <Text>{errorMsg}</Text>
      </View>
    );

  if (!weather)
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );

  return (
    <ImageBackground
      source={{
        uri: "https://i.pinimg.com/564x/6b/f0/03/6bf00353acb97adfc092c1f7d997387d.jpg",
      }}
      style={styles.container}
    >
      <View style={styles.overlay} />

      <View style={styles.content}>

        <View style={styles.searchBar}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for a city"
            placeholderTextColor="lightgray"
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
          <Ionicons
            name="search"
            size={28}
            color="white"
            style={styles.icon}
            onPress={() => fetchWeather(searchTerm)}
          />
        </View>

        <View style={styles.weatherRow}>
          <LottieView
            source={
              weather.main.temp < 20
                ? require("@/assets/lottie/rain.json")
                : require("@/assets/lottie/sunny.json")
            }
            autoPlay
            loop
            style={styles.lottie}
          />

          <View style={styles.weatherTextCol}>
            <Text style={styles.city}>{weather.name}</Text>
            <Text style={styles.temp}>{Math.round(weather.main.temp)}°</Text>
            <Text style={styles.desc}>{weather.weather[0].description}</Text>
          </View>
        </View>
      </View>

      <FlatList
        horizontal
        style={styles.forecastList}
        contentContainerStyle={{ gap: 10, paddingHorizontal: 10 }}
        showsHorizontalScrollIndicator={false}
        data={forecast}
        renderItem={({ item }) => <ForecastItem forecast={item} />}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  container: { flex: 1, justifyContent: "flex-start", alignItems: "center" },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  content: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 60,         
  },

  searchBar: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 10,
    height: 45,
    alignItems: "center",
    overflow: "hidden",     
    width: "85%",
  },

  searchInput: {
    color: "white",
    paddingLeft: 10,
    width: "80%",
  },

  icon: { paddingHorizontal: 10 },

  forecastList: { 
    height: 200,
    marginBottom: 50,     
  },

  forecastItem: {
    padding: 10,
    aspectRatio: 3 / 4,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderColor: "white",
    borderWidth: 2,
  },

  forecastTemp: {
    fontSize: 35,
    fontWeight: "900",
    color: "white",
  },

  forecastDate: {
    fontSize: 16,
    color: "ghostwhite",
    fontWeight: "600",
  },
  weatherRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    gap: 20,
  },
  
  weatherTextCol: {
    justifyContent: "center",
    alignItems: "flex-start",
  },
  
  lottie: {
    width: 160,
    height: 160,
  },
  
  city: {
    fontSize: 32,
    color: "white",
    marginBottom: 5,
  },
  
  temp: {
    fontSize: 30,
    fontWeight: "900",
    color: "white",
    marginBottom: 5,
  },
  
  desc: {
    fontSize: 20,
    color: "lightgray",
  },
  
});
