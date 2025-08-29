import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  NativeEventEmitter,
  TouchableOpacity,
  StyleSheet,
  BackHandler,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function SmartCardScreen({ goBack }) {
  const [serialNumber, setSerialNumber] = useState('');
  const [status, setStatus] = useState('Waiting for NFC...');
  const [apduCmd, setApduCmd] = useState('');
  const [apduResponse, setApduResponse] = useState('');

  useEffect(() => {
    // Initialize NFC module
    GcNfcModule.init();    
    
    // Event listeners
    const subWait = nfcEmitter.addListener('NFC_WAIT', () => {
      setStatus('NFC reader ready, waiting for card...');
    });
    
    const subReady = nfcEmitter.addListener('Nfc_ready', (event) => {
      //setStatus('Card detected');
      //setSerialNumber(event.message || '');
      GcNfcModule.SendRATS();
    });
    
    const subRats = nfcEmitter.addListener('Nfc_rats', (event) => {
      // event is string "success" or "failed"
      setStatus(`RATS → ATS`);
    });

    const subApduRet = nfcEmitter.addListener('Nfc_apdu', (event) => {
      setApduResponse(event.message || JSON.stringify(event));
      setStatus(`RATS → ATS → APDU`);
    });

    const subError = nfcEmitter.addListener('NFCError', (event) => {
      setStatus(event.message || String(event));
    });

    // Physical back button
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
      subRats.remove();
      subApduRet.remove();
      subError.remove();
      backHandler.remove();      
    };
  }, [goBack]);

  const sendApdu = () => {
    if (!apduCmd) {
      setStatus('Please enter APDU command');
      return;
    }
    try {
      GcNfcModule.SendAPDU(apduCmd); // Send string directly
      //setStatus(`APDU sent: ${apduCmd}`);
    } catch (e) {
      setStatus(`Send failed: ${e.message}`);
    }
  };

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
      <Text style={styles.title}>Smart Card APDU</Text>

      {/* Status */}
      <View style={styles.infoBox}>
        <Text style={styles.status}>{status}</Text>

        <Text style={styles.label}>APDU Response:</Text>
        <Text style={styles.value}>{apduResponse}</Text>
      </View>

      {/* APDU Input */}
      <TextInput
        style={styles.input}
        placeholder="Enter APDU command (e.g., 00A4040000)"
        value={apduCmd}
        onChangeText={setApduCmd}
        autoCapitalize="characters"
      />

      {/* Send APDU Button */}
      <TouchableOpacity style={styles.apduBtn} onPress={sendApdu}>
        <Text style={styles.apduBtnText}>Send APDU</Text>
      </TouchableOpacity>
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginTop: 20,
    marginBottom: 10,
    borderRadius: 4,
  },
  apduBtn: {
    backgroundColor: '#34C759',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  apduBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
