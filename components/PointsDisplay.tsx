import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface PointsDisplayProps {
  points: number;
  pointsPerClick: number;
}

export default function PointsDisplay({ points, pointsPerClick }: PointsDisplayProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Magic Essence</Text>
      <Text style={styles.points}>{Math.floor(points)}</Text>
      <Text style={styles.subtitle}>{pointsPerClick} per click</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  points: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#8B4CFF',
    marginVertical: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
});

