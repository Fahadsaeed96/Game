import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import PointsDisplay from './components/PointsDisplay';
import CreatureButton from './components/CreatureButton';
import UpgradeStore from './components/UpgradeStore';
import CreatureGallery from './components/CreatureGallery';
import CreatureUnlocks from './components/CreatureUnlocks';
import { ALL_CREATURES } from './allCreatures';
import { UPGRADES, BUILDINGS } from './gameData';

export default function App() {
  // Core game state
  const [points, setPoints] = useState(0);
  const [pointsPerClick, setPointsPerClick] = useState(1);
  
  // Creatures
  const [unlockedCreatures, setUnlockedCreatures] = useState<{ [key: string]: boolean }>({
    fae: true, // Start with Fae unlocked (earliest creature)
  });
  const [ownedPictures, setOwnedPictures] = useState<{ [key: string]: boolean }>({});
  
  // Upgrades
  const [availableUpgrades, setAvailableUpgrades] = useState<{ [key: string]: boolean }>({});
  const [ownedUpgrades, setOwnedUpgrades] = useState<{ [key: string]: boolean }>({});
  
  // Buildings
  const [buildings, setBuildings] = useState(BUILDINGS);
  
  // Current creature displayed
  const [currentCreature, setCurrentCreature] = useState('Fae');

  // Check for creature unlocks
  useEffect(() => {
    const newUnlocks: { [key: string]: boolean } = {};
    ALL_CREATURES.forEach((creature) => {
      if (points >= creature.unlockThreshold && !unlockedCreatures[creature.id]) {
        newUnlocks[creature.id] = true;
      }
    });
    
    if (Object.keys(newUnlocks).length > 0) {
      setUnlockedCreatures({ ...unlockedCreatures, ...newUnlocks });
    }
  }, [points]);

  // Update available upgrades based on owned buildings/points
  useEffect(() => {
    const upgrades: { [key: string]: boolean } = {};
    
    // Make upgrades available after reaching certain thresholds
    if (points >= 100) upgrades['click2'] = true;
    if (points >= 200) upgrades['passive2'] = true;
    if (points >= 500) upgrades['click3'] = true;
    if (points >= 1000) upgrades['passive3'] = true;
    if (points >= 2000) upgrades['click4'] = true;
    
    setAvailableUpgrades(upgrades);
  }, [points]);

  // Handle passive income from buildings
  useEffect(() => {
    const interval = setInterval(() => {
      const totalPassiveIncome = buildings.reduce((sum, building) => {
        let multiplier = 1;
        
        // Apply passive multipliers
        if (ownedUpgrades['passive2']) multiplier *= 2;
        if (ownedUpgrades['passive3']) multiplier *= 3;
        
        return sum + (building.count * building.pointsPerSecond * multiplier);
      }, 0);
      
      if (totalPassiveIncome > 0) {
        setPoints((prev) => prev + totalPassiveIncome);
      }
    }, 1000); // Update every second

    return () => clearInterval(interval);
  }, [buildings, ownedUpgrades]);

  // Update current creature based on points
  useEffect(() => {
    const unlockedArray = ALL_CREATURES
      .filter((c) => unlockedCreatures[c.id])
      .sort((a, b) => b.unlockThreshold - a.unlockThreshold);
    
    if (unlockedArray.length > 0) {
      setCurrentCreature(unlockedArray[0].name);
    }
  }, [unlockedCreatures]);

  const handleClick = () => {
    let multiplier = 1;
    
    // Apply click multipliers
    if (ownedUpgrades['click2']) multiplier *= 2;
    if (ownedUpgrades['click3']) multiplier *= 3;
    if (ownedUpgrades['click4']) multiplier *= 5;
    
    setPoints((prev) => prev + pointsPerClick * multiplier);
  };

  const handleBuyUpgrade = (id: string, cost: number) => {
    if (points < cost) {
      Alert.alert('Not enough points!', `You need ${cost} magic essence.`);
      return;
    }
    
    setPoints((prev) => prev - cost);
    setOwnedUpgrades({ ...ownedUpgrades, [id]: true });
    
    const upgrade = UPGRADES.find((u) => u.id === id);
    if (upgrade) {
      Alert.alert('Upgrade Purchased!', upgrade.name);
    }
  };

  const handleBuyBuilding = (id: string, cost: number) => {
    if (points < cost) {
      Alert.alert('Not enough points!', `You need ${cost} magic essence.`);
      return;
    }
    
    setPoints((prev) => prev - cost);
    setBuildings((prev) =>
      prev.map((building) => {
        if (building.id === id) {
          return {
            ...building,
            count: building.count + 1,
            cost: Math.floor(building.cost * 1.15), // Increase cost by 15%
          };
        }
        return building;
      })
    );
    
    const building = buildings.find((b) => b.id === id);
    if (building) {
      Alert.alert('Building Purchased!', `${building.name} +${building.pointsPerSecond}/sec`);
    }
  };

  const handleBuyPicture = (creatureId: string, cost: number) => {
    if (points < cost) {
      Alert.alert('Not enough points!', `You need ${cost} magic essence.`);
      return;
    }
    
    setPoints((prev) => prev - cost);
    setOwnedPictures({ ...ownedPictures, [creatureId]: true });
    
    const creature = ALL_CREATURES.find((c) => c.id === creatureId);
    if (creature) {
      Alert.alert('Picture Purchased!', `You now own ${creature.name}`);
    }
  };

  const currentCreatureData = ALL_CREATURES.find((c) => unlockedCreatures[c.id] && c.name === currentCreature);
  const currentEmoji = currentCreatureData?.emoji || '✨';

  return (
    <View style={styles.container}>
          <StatusBar style="auto" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <PointsDisplay points={points} pointsPerClick={pointsPerClick} />
        
        <CreatureButton 
          onPress={handleClick}
          currentCreature={currentCreature}
          emoji={currentEmoji}
        />
        
        <CreatureUnlocks
          unlockedCreatures={unlockedCreatures}
          ownedPictures={ownedPictures}
          creatures={ALL_CREATURES}
          points={points}
          onBuyPicture={handleBuyPicture}
        />
        
        <UpgradeStore
          upgrades={availableUpgrades}
          buildings={buildings}
          ownedUpgrades={ownedUpgrades}
          onBuyUpgrade={handleBuyUpgrade}
          onBuyBuilding={handleBuyBuilding}
        />
        
        <CreatureGallery
          ownedPictures={ownedPictures}
          creatures={ALL_CREATURES}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
});
