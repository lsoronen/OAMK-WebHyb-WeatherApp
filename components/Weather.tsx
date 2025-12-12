import React from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { useFetch } from '../hooks/useFetch';
import { WeatherResponse } from '../types/WeatherTypes';

const API_URL = "https://api.openweathermap.org/data/2.5/weather?";
const ICON_URL = "https://openweathermap.org/img/wn/";

//======================
// Add API KEY here
//======================
const API_KEY = 'Add API KEY here';

export default function Weather({ lat, lng }: { lat: number; lng: number }) {
    const url =
        `${API_URL}lat=${lat}&lon=${lng}&units=metric&appid=${API_KEY}`;

    const { data, loading, error } = useFetch<WeatherResponse>(url);

    if (loading) return <ActivityIndicator size="large" />;
    if (error) return <Text>Error loading weather</Text>;
    if (!data) return null;

    return (
        <View style={styles.container}>
            <Text style={styles.temp}>
                {data.main.temp}°C
            </Text>
            <Text style={styles.text}>
                {data.wind.speed} m/s — {data.wind.deg}°
            </Text>
            <Text style={styles.text}>
                {data.weather[0].description}
            </Text>

            <Image
                source={{ uri: `${ICON_URL}${data.weather[0].icon}@2x.png` }}
                style={styles.icon}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginVertical: 10
    },
    temp: {
        fontSize: 32,
        fontWeight: 'bold'
    },
    centerText: {
        textAlign: 'center',
        width: '100%',
    },
    text: {
        fontSize: 18,
        marginVertical: 4
    },
    icon: {
        width: 100,
        height: 100
    },
});
