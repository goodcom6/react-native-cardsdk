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

export default function BalanceScreen({ goBack }) {
  const [status, setStatus] = useState('Waiting for NFC...');

  useEffect(() => {
    GcNfcModule.init();
    
    const subReady = nfcEmitter.addListener('Nfc_ready', () => {      
      GcNfcModule.GcDefaultAuth1();
    });
    
    const subAuth = nfcEmitter.addListener('Nfc_auth', (auth) => {
    	if (auth.result) {
    		GcNfcModule.GcGetValue1();
    	}else{
    		setStatus(`Authentication failed!`);
    	}
    });

    const subValue = nfcEmitter.addListener('Nfc_Get_value', (event) => {
      setStatus(`Card Balance: ${event.value}`);
    });
    
    const subErr = nfcEmitter.addListener('Nfc_error', (event) => {
      setStatus(`Error: ${event.message || event}`);
    });

    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (goBack) {
        goBack();
        return true;
      }
      return false;
    });

    return () => {      
      subErr.remove();
      subReady.remove();
      subAuth.remove();
      subValue.remove();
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
      <Text style={styles.title}>Balance Check</Text>

      {/* Status Display */}
      <View style={styles.infoBox}>
        <Text style={styles.statusText}>{status}</Text>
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
  statusText: {
    fontSize: 18,
    color: '#000000',
  },
});
