import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  BackHandler,
  StyleSheet,
  ScrollView,
  NativeEventEmitter,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function MF0ReadScreen({ goBack }) {
  const [serial, setSerial] = useState('');
  const [readData, setReadData] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    GcNfcModule.init();

    const subReady = nfcEmitter.addListener('Nfc_ready', (event) => {
      setSerial(event.message);
      GcNfcModule.GcReadMF0ALL();
      setError('');
    });
    
    const subData = nfcEmitter.addListener('Nfc_Read_res', (event) => {
      setReadData(event.message);
      setError('');
    });
    const subError = nfcEmitter.addListener('Nfc_error', (event) => {
      setError(event.message);
    });

    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (goBack) {
        goBack();
        return true;
      }
      return false;
    });

    return () => {      
      subReady.remove();
      subData.remove();
      subError.remove();
      backHandler.remove();
    };
  }, [goBack]);

  return (
    <View style={styles.container}>

      <TouchableOpacity
        onPress={goBack}
        style={styles.backBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icon name="arrow-back" size={24} color="#007AFF" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Read Ultralight Card</Text>

      <Text style={styles.tip}>Place NFC card to the right side</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Serial Number:</Text>
        <Text style={styles.value}>{serial || 'Waiting for card...'}</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Read Data:</Text>
        <ScrollView style={styles.readDataContainer}>
          <Text style={styles.value}>{readData || 'No data yet'}</Text>
        </ScrollView>
      </View>

      {error ? (
        <Text style={styles.errorText}>Error: {error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backText: {
    color: '#007AFF',
    fontSize: 18,
    marginLeft: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 8,
  },
  tip: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 32,
  },
  infoBox: {
    marginBottom: 28,
  },
  label: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 6,
  },
  value: {
    fontSize: 18,
    color: '#000000',
  },
  readDataContainer: {
    maxHeight: 150,
  },
  errorText: {
    marginTop: 16,
    fontSize: 16,
    color: 'red',
  },
});
