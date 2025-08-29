import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  TouchableOpacity,
  BackHandler,
  StyleSheet,
  NativeEventEmitter,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { GcNfcModule } from 'react-native-cardsdk';
const nfcEmitter = new NativeEventEmitter(GcNfcModule);

export default function ChargeScreen({ goBack }) {
  const [inputValue, setInputValue] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    GcNfcModule.init();
    
    const subError = nfcEmitter.addListener('NFCError', (event) => {
      setStatus(`Error: ${event.message || event}`);
    });
    
    const subReady = nfcEmitter.addListener('Nfc_ready', () => {      
      GcNfcModule.GcDefaultAuth1();
    });

    const subAuth = nfcEmitter.addListener('Nfc_auth', (event) => {      
      if (event.result) {
        let rechargeValue = inputValue.trim() === '' ? 50 : parseInt(inputValue.trim(), 10);

        Alert.alert(
          'Tips',
          `Will recharge the card ${rechargeValue}`,
          [
            {
              text: 'Cancel',
              onPress: () => {
                GcNfcModule.GcNfcReset();
              },
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () => {
                GcNfcModule.GcAddValue1(rechargeValue);
              },
            },
          ],
          { cancelable: false }
        );
      } else {
        Alert.alert(
          'Tips',
          'The password is error!',
          [
            {
              text: 'OK',
              onPress: () => {
                GcNfcModule.GcNfcReset();
              },
            },
          ],
          { cancelable: false }
        );
      }
    });

    const subChargeResult = nfcEmitter.addListener('Nfc_Add_value', (event) => {
      if (event.result) {
        setStatus('Charge success!');
      } else {
        setStatus('Charge failed!');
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
      subError.remove();
      subReady.remove();
      subAuth.remove();
      subChargeResult.remove();
      backHandler.remove();
    };
  }, [inputValue, goBack]);

  return (
    <View style={styles.container}>
      {/* 返回按钮 */}
      <TouchableOpacity
        onPress={goBack}
        style={styles.backBtn}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icon name="arrow-back" size={24} color="#007AFF" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* 标题 */}
      <Text style={styles.title}>Charge Card</Text>

      {/* 输入充值金额 */}
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Enter recharge amount (default 50)"
          keyboardType="numeric"
          value={inputValue}
          onChangeText={setInputValue}
        />
      </View>

      {/* 状态显示 */}
      <Text style={styles.statusText}>{status}</Text>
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
  inputBox: {
    marginBottom: 28,
  },
  input: {
    height: 44,
    borderColor: '#007AFF',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 18,
  },
  statusText: {
    fontSize: 18,
    color: '#000000',
  },
});
