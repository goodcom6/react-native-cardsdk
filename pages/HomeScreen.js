import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HomeScreen = ({ goToCardTest, goToNFC }) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>        
      	<Text style={styles.titleLine2}>Goodcom Card</Text>
        <Text style={styles.titleLine2}>Test</Text>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={goToCardTest} activeOpacity={0.7}>
          <Text style={styles.buttonText}>Magnetic & IC Card</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={goToNFC} activeOpacity={0.7}>
          <Text style={styles.buttonText}>NFC Card</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start', 
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 10,              
    backgroundColor: '#f7f8fa',
  },
  titleContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },
  titleLine1: {
    fontSize: 22,
    color: '#444',
    fontWeight: '600',
  },
  titleLine2: {
    fontSize: 30,
    color: '#007AFF',
    fontWeight: '800',
    marginTop: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
  },
  button: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 15,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    fontWeight: '500',
    textTransform: 'none',
  },
});
