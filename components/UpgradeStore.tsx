import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Upgrade, Building } from '../types';

interface UpgradeStoreProps {
  upgrades: { [key: string]: boolean };
  buildings: Building[];
  ownedUpgrades: { [key: string]: boolean };
  onBuyUpgrade: (id: string, cost: number) => void;
  onBuyBuilding: (id: string, cost: number) => void;
}

export default function UpgradeStore({
  upgrades,
  buildings,
  ownedUpgrades,
  onBuyUpgrade,
  onBuyBuilding,
}: UpgradeStoreProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚡ Upgrades & Buildings</Text>
      
      {/* Upgrades Section */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Upgrades</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {Object.entries(upgrades).map(([id, available]) => {
            if (!available || ownedUpgrades[id]) return null;
            const upgrade = require('../gameData').UPGRADES.find((u: Upgrade) => u.id === id);
            if (!upgrade) return null;
            return (
              <Pressable
                key={id}
                onPress={() => onBuyUpgrade(id, upgrade.cost)}
                style={({ pressed }) => [
                  styles.upgradeCard,
                  pressed && styles.cardPressed,
                ]}
              >
                <Text style={styles.upgradeName}>{upgrade.name}</Text>
                <Text style={styles.upgradeDesc}>{upgrade.description}</Text>
                <Text style={styles.upgradeCost}>💰 {upgrade.cost}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Buildings Section */}
      <View style={styles.sectionContainer}>
        <Text style={styles.sectionTitle}>Buildings</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {buildings.map((building) => {
            return (
              <Pressable
                key={building.id}
                onPress={() => onBuyBuilding(building.id, building.cost)}
                style={({ pressed }) => [
                  styles.upgradeCard,
                  pressed && styles.cardPressed,
                ]}
              >
                <Text style={styles.upgradeName}>{building.name}</Text>
                <Text style={styles.upgradeDesc}>
                  +{building.pointsPerSecond}/sec
                </Text>
                <Text style={styles.upgradeCost}>💰 {building.cost}</Text>
                {building.count > 0 && (
                  <Text style={styles.count}>Owned: {building.count}</Text>
                )}
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  sectionContainer: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  scrollContent: {
    paddingRight: 10,
  },
  upgradeCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    marginRight: 10,
    minWidth: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.7,
  },
  upgradeName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  upgradeDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  upgradeCost: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B4CFF',
    marginTop: 8,
  },
  count: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 4,
    fontWeight: '600',
  },
});

