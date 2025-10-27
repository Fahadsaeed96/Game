import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

interface CreatureButtonProps {
  onPress: () => void;
  currentCreature: string;
  emoji: string;
}

export default function CreatureButton({ onPress, currentCreature, emoji }: CreatureButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <View style={styles.innerButton}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.label}>Tap to Collect</Text>
        <Text style={styles.creature}>{currentCreature}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#8B4CFF',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    margin: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  buttonPressed: {
    transform: [{ scale: 0.95 }],
    backgroundColor: '#7A3CE8',
  },
  innerButton: {
    alignItems: 'center',
  },
  emoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginTop: 10,
  },
  creature: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 5,
  },
});

