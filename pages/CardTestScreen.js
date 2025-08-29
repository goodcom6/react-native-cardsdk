import React, { useEffect, useState, useRef } from 'react';
import {
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  NativeEventEmitter,
  NativeModules,
  StyleSheet,
  Animated,
  BackHandler,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {GcCardModule, GcNfcModule, GcIccModule} from 'react-native-cardsdk';

const CardTestScreen = ({ goBack }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const iccEmitter = new NativeEventEmitter(GcIccModule);
  const nfcEmitter = new NativeEventEmitter(GcNfcModule);
  const cardEmitter = new NativeEventEmitter(GcCardModule);
  const toastTimer = useRef(null);

  useEffect(() => {
  	
  	//GcIccModule.init();    
  	//GcNfcModule.init();    
  	GcCardModule.init();
  	
  	//if use GcNfcModule.init();  then cardEmitter -> nfcEmitter
  	const subReady = cardEmitter.addListener('Nfc_ready', (event) => {
      //GcNfcModule.GcReadCPU();
      GcCardModule.GcReadCPU();
    });

	//if use GcNfcModule.init();  then cardEmitter -> nfcEmitter
    const subSmartCard = nfcEmitter.addListener('Nfc_smart', (event) => {
      console.log("message: ", event.message);
      setCardNumber(event.message || '');
    });
  	
  	//if use GcIccModule.init();  then cardEmitter -> iccEmitter
	const subMag = cardEmitter.addListener('Mag_card', data => {	
	  if (data && data.R_res) {
	    setCardNumber(data.R_res);
	  }
	});
	
	const subMagData = cardEmitter.addListener("Mag_data", (data) => {
	    console.log("Track1:", data.track1);
	    console.log("Track2:", data.track2);
	    console.log("Track3:", data.track3);
  	});
	
    const subIcc = cardEmitter.addListener('Icc_card', data => {	
	  if (data && data.R_res) {
	    setCardNumber(data.R_res);
	  } 
	});
	
	const subIccCustom = cardEmitter.addListener('Icc_custom', data => {	
	  if (data && data.R_res) {
	    setCardNumber(data.R_res);
	  } 
	});
	
 	const subIccEvent = cardEmitter.addListener('Icc_event', data => {	
 		console.log("Icc_event:", data);
 		showToast(data);
 		if (data === 'ICC_POWER_ON') {
 			//GcIccModule.GcReadIcCard();
 			GcCardModule.GcReadIcCard();
 			//const apduCmd = "00A4040008A00000033301010100";
 			//GcCardModule.IccSend_APDU(apduCmd);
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
      backHandler.remove();
      subMag.remove();  
      subMagData.remove();
      subIcc.remove();        
      subIccCustom.remove();   
      subIccEvent.remove();     
      subReady.remove();
      subSmartCard.remove();
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const showToast = msg => {
    setStatusMsg(msg);
    Animated.timing(toastOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      Animated.timing(toastOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setStatusMsg(''));
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {}
      <TouchableOpacity
        style={styles.backButton}
        onPress={goBack}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Icon name="keyboard-backspace" size={28} color="#007AFF" style={styles.backIcon} />
        <Text style={styles.backText}>BACK</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Magstripe & IC Card Testing</Text>

      <Text style={styles.tip}>Please swipe or insert a card</Text>

      <TextInput
        style={styles.input}
        value={cardNumber}
        onChangeText={setCardNumber}
        placeholder="Card Number"
        placeholderTextColor="#aaa"
      />

      {statusMsg ? (
        <Animated.View style={[styles.toastContainer, { opacity: toastOpacity }]}>
          <Text style={styles.toastText}>{statusMsg}</Text>
        </Animated.View>
      ) : null}
    </SafeAreaView>
  );
};

export default CardTestScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 15,
    left: 15,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backIcon: {
    marginRight: 6,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF', 
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
    color: '#007AFF', 
  },
  tip: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#007AFF', 
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 45,
    fontSize: 18,
    textAlign: 'center',
  },
  toastContainer: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 6,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  toastText: {
    color: '#fff',
    fontSize: 14,
  },
});
