import React, { useEffect, useState, useRef } from 'react';
import {
  NativeEventEmitter,
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const paymentEmitter = new NativeEventEmitter(GcNfcModule);

export default function PaymentScreen({ goBack }) {
  const [deductAmount, setDeductAmount] = useState('');
  const [balance, setBalance] = useState(-1);
  const [status, setStatus] = useState(null); // { message: '', success: true/false }
  const stepRef = useRef(0); // 0: idle, 1: waiting for deduct confirmation

  useEffect(() => {
    GcNfcModule.init();
    
    stepRef.current = 0;

    const subBalance = paymentEmitter.addListener('Nfc_Get_value', (balance) => {
      setBalance(balance.value);
    });

    const subReduce = paymentEmitter.addListener('Nfc_Reduce_value', (payload) => {
      const success = !!payload?.result;
      const msg = success ? 'Payment Success' : 'Payment Failed';
      
      setStatus({ message: msg, success });
      GcNfcModule.GcGetValue1();
      stepRef.current = success ? 2 : 0;
    });

    const subError = paymentEmitter.addListener('Nfc_error', (payload) => {
      const msg = typeof payload === 'string'
        ? payload
        : payload?.message || JSON.stringify(payload);
      Alert.alert('NFC Error', msg);
      setStatus({ message: msg, success: false });
    });

    const subReady = paymentEmitter.addListener('Nfc_ready', () => {      
      GcNfcModule.GcDefaultAuth1();
    });
    
    const subAuth = paymentEmitter.addListener('Nfc_auth', (auth) => {
      if (auth.result) {
        GcNfcModule.GcGetValue1();
      } else {
        setStatus({ message: 'Authentication Failed!', success: false });
      }
    });

    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (goBack) {
        goBack();
        return true;
      }
      return false;
    });

    return () => {      
      subBalance.remove();
      subReduce.remove();
      subError.remove();
      subReady.remove();
      subAuth.remove();
      backHandler.remove();
    };
  }, [goBack]);

  const startDeduct = () => {
    if (balance < 0) {
      Alert.alert('Error', 'No valid balance detected. Please scan your NFC card first.');
      return;
    }
    stepRef.current = 1;
    Alert.alert(
      'Confirm Deduction',
      `Current Balance: ${balance}\nDeduct ${deductAmount || 10}?`,
      [
        {
          text: 'Cancel',
          onPress: () => {
            GcNfcModule.GcNfcReset();
            stepRef.current = 0;
          },
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: () => {
            const amount = deductAmount ? parseInt(deductAmount) : 10;
            GcNfcModule.GcReduceValue1(amount);
          },
        },
      ],
      { cancelable: false }
    );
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
      <Text style={styles.title}>Payment</Text>

      {/* Balance Info */}
      <Text style={styles.label}>Current Balance: {balance >= 0 ? balance : 'Unknown'}</Text>

      {/* Amount Input */}
      <TextInput
        style={styles.input}
        placeholder="Deduction Amount (default 10)"
        keyboardType="numeric"
        value={deductAmount}
        onChangeText={setDeductAmount}
      />

      {/* Start Payment Button */}
      <Button title="Start Payment" onPress={startDeduct} />

      {}
      {status?.message ? (
        <View style={styles.messageContainer}>
          <Icon
            name={status.success ? 'check-circle' : 'error'}
            size={20}
            color={status.success ? 'green' : 'red'}
          />
          <Text
            style={[
              styles.messageText,
              { color: status.success ? 'green' : 'red' }
            ]}
          >
            {status.message}
          </Text>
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
    marginBottom: 32,
  },
  label: {
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: '#888',
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 8,
    marginBottom: 20,
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    justifyContent: 'center',
  },
  messageText: {
    fontSize: 18,
    marginLeft: 8,
  },
});
