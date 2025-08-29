import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  NativeEventEmitter,  
  TouchableOpacity,
  StyleSheet,
  BackHandler,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function SmartCardScreen({ goBack }) {
  const [serialNumber, setSerialNumber] = useState('');
  const [smartCardNumber, setSmartCardNumber] = useState('');
  const [status, setStatus] = useState('Waiting for NFC...');

  useEffect(() => {
    GcNfcModule.init();    

    const subWait = nfcEmitter.addListener('NFC_WAIT', () => {
      setStatus('NFC card reader is ready, waiting for card...');
    });

    const subReady = nfcEmitter.addListener('Nfc_ready', (event) => {
      setStatus('Card detected');
      setSerialNumber(event.message || '');
      GcNfcModule.GcReadCPU();
    });

    const subSmartCard = nfcEmitter.addListener('Nfc_smart', (event) => {
      setSmartCardNumber(event.message || '');
      setStatus('Smart card read complete');
    });

    const subError = nfcEmitter.addListener('Nfc_error', (event) => {
      setStatus(event.message || '');
    });

    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (goBack) {
        goBack();
        return true;
      }
      return false;
    });

    return () => {
      subWait.remove();
      subReady.remove();
      subSmartCard.remove();
      subError.remove();
      backHandler.remove();
    };
  }, [goBack]);

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        onPress={goBack}
        style={styles.backBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icon name="arrow-back" size={24} color="#007AFF" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>Smart Card</Text>

      {/* Status */}
      <View style={styles.infoBox}>
        <Text style={styles.status}>{status}</Text>

        <Text style={styles.label}>Serial Number:</Text>
        <Text style={styles.value}>{serialNumber}</Text>

        <Text style={styles.label}>Smart Card Number:</Text>
        <Text style={styles.value}>{smartCardNumber}</Text>
      </View>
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
    marginBottom: 32,
  },
  infoBox: {
    marginBottom: 28,
  },
  status: {
    fontSize: 18,
    marginBottom: 12,
    color: '#000',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  readBtn: {
    marginTop: 30,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  readBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
