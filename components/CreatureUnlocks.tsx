import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Creature } from '../types';

interface CreatureUnlocksProps {
  unlockedCreatures: { [key: string]: boolean };
  ownedPictures: { [key: string]: boolean };
  creatures: Creature[];
  points: number;
  onBuyPicture: (creatureId: string, cost: number) => void;
}

export default function CreatureUnlocks({
  unlockedCreatures,
  ownedPictures,
  creatures,
  points,
  onBuyPicture,
}: CreatureUnlocksProps) {
  const unlocked = creatures.filter((creature) => unlockedCreatures[creature.id]);

  if (unlocked.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>✨ Unlocked Creatures</Text>
        <Text style={styles.empty}>Keep clicking to unlock creatures!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✨ Unlocked Creatures</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {unlocked.map((creature) => (
          <View key={creature.id} style={styles.creatureCard}>
            <Text style={styles.creatureEmoji}>{creature.emoji}</Text>
            <Text style={styles.creatureName}>{creature.name}</Text>
            {!ownedPictures[creature.id] ? (
              <Pressable
                onPress={() => onBuyPicture(creature.id, creature.pictureCost)}
                style={({ pressed }) => [
                  styles.buyButton,
                  pressed && styles.buyButtonPressed,
                  points < creature.pictureCost && styles.buyButtonDisabled,
                ]}
              >
                <Text style={styles.buyButtonText}>Buy Picture</Text>
                <Text style={styles.buyButtonCost}>{creature.pictureCost}</Text>
              </Pressable>
            ) : (
              <View style={styles.owned}>
                <Text style={styles.ownedText}>✓ Owned</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  empty: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  creatureCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
    alignItems: 'center',
    minWidth: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  creatureEmoji: {
    fontSize: 50,
  },
  creatureName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
    color: '#333',
  },
  buyButton: {
    backgroundColor: '#8B4CFF',
    padding: 8,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
    minWidth: 100,
  },
  buyButtonPressed: {
    opacity: 0.7,
  },
  buyButtonDisabled: {
    backgroundColor: '#ccc',
  },
  buyButtonText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  buyButtonCost: {
    fontSize: 10,
    color: '#fff',
    marginTop: 2,
  },
  owned: {
    marginTop: 10,
    padding: 5,
  },
  ownedText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
});

