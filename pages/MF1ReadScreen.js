import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  BackHandler,
  NativeEventEmitter,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function MifareRead({ goBack }) {
  const [serialNumber, setSerialNumber] = useState('');
  const [readData, setReadData] = useState('');
  const [error, setError] = useState('');
  
  useEffect(() => {
    GcNfcModule.init();
    
    const subError = nfcEmitter.addListener('Nfc_error', (e) => {
      console.log('NFCError event:', e);
      alert('Error: ' + (e.message || e));
    });
    
    const subReady = nfcEmitter.addListener('Nfc_ready', (serial) => {
      setSerialNumber(serial.message || serial);
      GcNfcModule.GcDefaultAuth1();
    });
    
    const subAuth = nfcEmitter.addListener('Nfc_auth', (auth) => {
    	if (auth.result) {
    		GcNfcModule.GcReadMF1();
    	}else{
    		setError("NFC card authentication failed!");
    	}
    });
    
    const subDataClassic = nfcEmitter.addListener('Nfc_Read_res', (e) => {
      setReadData(e.message || e);
    });

    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (goBack) {
        goBack();
        return true;
      }
      return false;
    });

    return () => {      
      subError.remove();
      subReady.remove();
      subAuth.remove();
      subDataClassic.remove();      
      backHandler.remove();
    };
  }, [goBack]);

  return (
    <View style={styles.container}>
      
      <TouchableOpacity style={styles.backBtn} onPress={goBack} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
        <Icon name="arrow-back" size={24} color="#007AFF" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Read Mifare Classic</Text>
      <Text style={styles.tip}>Place NFC card near the right side</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Card Serial Number:</Text>
        <Text style={styles.value}>{serialNumber || 'Waiting for card...'}</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Read Data:</Text>
        <Text style={[styles.value, !readData && styles.noData]}>
          {readData || 'No data yet'}
        </Text>
      </View>

      
      {error ? (
        <View style={styles.messageContainer}>
          <Icon name="error" size={20} color="red" />
          <Text style={[styles.messageText, { color: 'red' }]}>{error}</Text>
        </View>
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
  noData: {
    fontStyle: 'italic',
    color: '#999999',
  },
  messageContainer: {
	flexDirection: 'row',   
	alignItems: 'center',  
	marginTop: 12,
  },
  messageText: {
    fontSize: 16,
    marginLeft: 6,         
  },
});
