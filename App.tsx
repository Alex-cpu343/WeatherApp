import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Keyboard,
  Alert,
  StyleSheet
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const API_KEY = "";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return Alert.alert("Enter a city name!");
    setLoading(true);
    Keyboard.dismiss();

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        Alert.alert("City not found!");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      Alert.alert("Error fetching weather!");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#ff9a9e", "#fad0c4"]} style={styles.container}>
      <Text style={styles.title}>🌤 Weather App</Text>

      <TextInput
        value={city}
        onChangeText={setCity}
        placeholder="Enter city"
        placeholderTextColor="#555"
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={fetchWeather}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />}

      {weather && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>{weather.name}</Text>
          <Text style={styles.cardText}>🌡 Temperature: {weather.main.temp}°C</Text>
          <Text style={styles.cardText}>🌥 Weather: {weather.weather[0].description}</Text>
          <Text style={styles.cardText}>💧 Humidity: {weather.main.humidity}%</Text>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginVertical: 20,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: 15,
    borderRadius: 15,
    fontSize: 18,
    marginBottom: 15,
    color: "#333",
  },
  button: {
    backgroundColor: "#eb5d3d",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 25,
    borderRadius: 20,
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  cardText: {
    fontSize: 18,
    color: "#fff",
    marginBottom: 5,
  },
});
