import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  NativeEventEmitter,
  BackHandler,
  StyleSheet,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function NfcActiveScreen({ goBack }) {
  const [statusMsg, setStatusMsg] = useState('Waiting for NFC operation...');
  const [statusSuccess, setStatusSuccess] = useState(false); // track success
  const [error, setError] = useState('');

  useEffect(() => {
    GcNfcModule.init();
    
    // NFC ready
    const subReady = nfcEmitter.addListener('Nfc_ready', () => {      
      GcNfcModule.GcDefaultAuth1();
    });
    
    const subAuth = nfcEmitter.addListener('Nfc_auth', (event) => {
      if (event.result) {
        Alert.alert(
          'Tips',
          'Will erase the e-wallet data',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () => GcNfcModule.GcSetValue1(0),
            },
          ],
          { cancelable: false }
        );
      } else {
        setError('The password is incorrect!');
        Alert.alert('Tips', 'The password is incorrect!', [{ text: 'OK' }]);
      }
    });

    const subSetValue = nfcEmitter.addListener('Nfc_Set_value', (event) => {
      if(event.result){
      	setStatusMsg('E-wallet activation successful!');
      }else{
      	setStatusMsg('Failed to erase e-wallet data!');
      }
      
      setStatusSuccess(event.result); // mark status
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
      subAuth.remove();
      subSetValue.remove();
      backHandler.remove();
    };
  }, [goBack]);

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity
        onPress={goBack}
        style={styles.backBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icon name="arrow-back" size={24} color="#007AFF" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>NFC Activation</Text>

      {/* Tip */}
      <Text style={styles.tip}>Place NFC card to erase e-wallet data</Text>

      {/* Status */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Status:</Text>
        <View style={styles.statusRow}>
          {statusSuccess && (
            <Icon name="check-circle" size={20} color="green" style={{ marginRight: 6 }} />
          )}
          <Text style={[styles.value, statusSuccess && styles.valueSuccess]}>
            {statusMsg}
          </Text>
        </View>
      </View>

      {/* Error */}
      {error ? <Text style={styles.errorText}>Error: {error}</Text> : null}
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  value: {
    fontSize: 18,
    color: '#000000',
  },
  valueSuccess: {
    color: 'green',
    fontWeight: '600',
  },
  errorText: {
    marginTop: 16,
    fontSize: 16,
    color: 'red',
  },
});
