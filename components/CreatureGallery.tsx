import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Modal, StyleSheet } from 'react-native';
import { Creature } from '../types';

interface CreatureGalleryProps {
  ownedPictures: { [key: string]: boolean };
  creatures: Creature[];
}

export default function CreatureGallery({ ownedPictures, creatures }: CreatureGalleryProps) {
  const [selectedCreature, setSelectedCreature] = useState<Creature | null>(null);
  const ownedCreatures = creatures.filter((creature) => ownedPictures[creature.id]);

  if (ownedCreatures.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🖼️ Gallery</Text>
        <Text style={styles.empty}>No pictures purchased yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🖼️ Gallery - {ownedCreatures.length} Collected</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {ownedCreatures.map((creature) => (
          <Pressable
            key={creature.id}
            onPress={() => setSelectedCreature(creature)}
            style={({ pressed }) => [
              styles.pictureCard,
              pressed && styles.pictureCardPressed,
            ]}
          >
            <Text style={styles.pictureEmoji}>{creature.emoji}</Text>
            <Text style={styles.pictureName}>{creature.name}</Text>
            <Text style={styles.pictureCulture}>{creature.culture}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Modal
        visible={selectedCreature !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedCreature(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedCreature && (
              <>
                <Text style={styles.modalEmoji}>{selectedCreature.emoji}</Text>
                <Text style={styles.modalName}>{selectedCreature.name}</Text>
                <Text style={styles.modalCulture}>📚 {selectedCreature.culture} Mythology</Text>
                <Text style={styles.modalHistory}>{selectedCreature.history}</Text>
                <Pressable
                  onPress={() => setSelectedCreature(null)}
                  style={styles.closeButton}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  pictureCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
    alignItems: 'center',
    minWidth: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pictureEmoji: {
    fontSize: 50,
  },
  pictureName: {
    fontSize: 12,
    marginTop: 5,
    color: '#666',
    fontWeight: '600',
  },
  pictureCulture: {
    fontSize: 10,
    color: '#8B4CFF',
    marginTop: 2,
  },
  pictureCardPressed: {
    transform: [{ scale: 0.95 }],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    margin: 20,
    maxWidth: 400,
    alignItems: 'center',
  },
  modalEmoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  modalName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  modalCulture: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  modalHistory: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#8B4CFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

