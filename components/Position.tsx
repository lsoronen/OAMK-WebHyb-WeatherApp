import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Position({ lat, lng }: { lat: number; lng: number }) {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Latitude: {lat}</Text>
            <Text style={styles.label}>Longitude: {lng}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 10
    },
    label: {
        fontSize: 18
    }
});
