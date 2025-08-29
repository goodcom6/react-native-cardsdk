# GcCardDemo React Native Module

## Project Overview

`GcCardDemo` is a React Native plugin for Magstripe cards, IC cards (CPU cards), and NFC/CPU card operations. It wraps the Goodcom card SDK into a JS-friendly API, enabling card read/write functionality directly in React Native apps.

---

## Features

- Magstripe card reading
- IC card reading and custom APDU commands
- NFC card operations:
  - Read/write MF0 and MF1 blocks
  - Value block operations (electronic wallet)
  - Read CPU cards
- Event-driven callbacks between JS and native SDK
- Methods to open/close card readers and perform card operations
- Listen to card reading events on any React Native page

---

## Directory Structure

```
GcCardDemo/
├─ android/
└─ pages/
   ├─ ActiveWalletScreen.js
   ├─ BalanceScreen.js
   ├─ CardTestScreen.js
   ├─ ChargeScreen.js
   ├─ CPUReadScreen.js
   ├─ CPUWriteScreen.js
   ├─ HomeScreen.js
   ├─ MF0ReadScreen.js
   ├─ MF0WriteScreen.js
   ├─ MF1ReadScreen.js
   ├─ MF1WriteScreen.js
   ├─ NFCTestScreen.js
   ├─ PaymentScreen.js
   └─ SettingScreen.js
```

---

## Requirements

- Android SDK 25+
- React Native 0.69+
- Android device with Magstripe/IC/NFC card hardware
- Java 8+

---

## Quick Start

1. **Install the module**

```bash
npm install react-native-cardsdk --save
# or
yarn add react-native-cardsdk
```

2. **Run your app**

```bash
npx react-native run-android
```

3. **Test card reading**
   - Magstripe card: swipe to trigger events
   - IC card: insert to trigger reading
   - NFC/CPU card: bring near the reader to trigger events

---

## JS API (GcCardModule)

| Method                                                         | Parameters                                                                        | Description                                          |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `init()`                                                       | None                                                                              | Initialize card manager and register message handler |
| `GcReadIcCard()`                                               | None                                                                              | Read IC card                                         |
| `IccSend_APDU(hexData)`                                        | `hexData: string`                                                                 | Send APDU command to IC card                         |
| `GcReadMF0ALL()`                                               | None                                                                              | Read all MF0 blocks                                  |
| `GcWriteMF0ALL(data)`                                          | `data: string`                                                                    | Write data to all MF0 blocks                         |
| `GcDefaultAuth1()`                                             | None                                                                              | Default authentication                               |
| `GcDefaultAuth2(block)`                                        | `block: number`                                                                   | Authenticate a single block                          |
| `GcDefaultAuth3(auth_type, block)`                             | `auth_type: number`, `block: number`                                              | Authenticate with custom type                        |
| `GcUserAuth(auth_type, block, userPwd)`                        | `auth_type: number`, `block: number`, `userPwd: string`                           | Authenticate with user password                      |
| `GcReadMF1()`                                                  | None                                                                              | Read all MF1 blocks                                  |
| `GcReadMF1_Custom1(startBlock, blockNum)`                      | `startBlock: number`, `blockNum: number`                                          | Read specific MF1 blocks                             |
| `GcWriteMF1(data)`                                             | `data: string`                                                                    | Write to MF1                                         |
| `GcWriteMF1_Custom1(startBlock, blockNum, data)`               | `startBlock: number`, `blockNum: number`, `data: string`                          | Write to custom MF1 blocks                           |
| `GcWriteMF1_Custom2(startBlock, blockNum, data, bUseGcFormat)` | `startBlock: number`, `blockNum: number`, `data: string`, `bUseGcFormat: boolean` | Write MF1 with optional Goodcom format               |
| `GcSetValue1(value)`                                           | `value: number`                                                                   | Set default MF1 value                                |
| `GcSetValue2(block, value)`                                    | `block: number`, `value: number`                                                  | Set value for block                                  |
| `GcAddValue1(value)`                                           | `value: number`                                                                   | Add value to default MF1                             |
| `GcAddValue2(block, value)`                                    | `block: number`, `value: number`                                                  | Add value to specific block                          |
| `GcGetValue1()`                                                | None                                                                              | Get default MF1 value                                |
| `GcGetValue2(block)`                                           | `block: number`                                                                   | Get value from block                                 |
| `GcReduceValue1(value)`                                        | `value: number`                                                                   | Reduce default MF1 value                             |
| `GcReduceValue2(block, value)`                                 | `block: number`, `value: number`                                                  | Reduce value for block                               |
| `GcNfcReset()`                                                 | None                                                                              | Reset NFC                                            |
| `GcReadCPU()`                                                  | None                                                                              | Read CPU card                                        |
| `SendAPDU(hexCommand)`                                         | `hexCommand: string`                                                              | Send APDU to NFC                                     |
| `SendRATS()`                                                   | None                                                                              | Send RATS command                                    |
| `addListener(eventName)`                                       | `eventName: string`                                                               | Register listener for events                         |
| `removeListeners(count)`                                       | `count: number`                                                                   | Remove listeners                                     |

---

## Events

| Event              | Payload                                              | Description                                 |
| ------------------ | ---------------------------------------------------- | ------------------------------------------- |
| `Nfc_ready`        | `{ message: string }`                                | NFC ready with serial number                |
| `Nfc_auth`         | `{ result: boolean }`                                | Authentication result                       |
| `Nfc_Read_res`     | `{ message: string }`                                | Read data from MF blocks                    |
| `Nfc_Write_res`    | `{ result: boolean }`                                | Write result                                |
| `Nfc_Set_value`    | `{ result: boolean }`                                | Set value result                            |
| `Nfc_Get_value`    | `{ value: number }`                                  | Get value result                            |
| `Nfc_Add_value`    | `{ result: boolean }`                                | Add value result                            |
| `Nfc_Reduce_value` | `{ result: boolean }`                                | Reduce value result                         |
| `Nfc_smart`        | `{ message: string }`                                | Smart card number                           |
| `Nfc_apdu`         | `{ message: string }`                                | APDU response                               |
| `Mag_card`         | `{ R_res: string }`                                  | Magnetic card raw result                    |
| `Mag_data`         | `{ track1: string, track2: string, track3: string }` | Parsed magnetic track data                  |
| `Icc_card`         | `{ R_res: string }`                                  | IC card raw result                          |
| `Icc_custom`       | `{ R_res: string }`                                  | Custom APDU response                        |
| `Icc_event`        | `string`                                             | IC card event status (e.g., `ICC_POWER_ON`) |

---

## JS Usage Example

```javascript
import React, { useEffect, useState, useRef } from "react";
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
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { GcCardModule, GcNfcModule, GcIccModule } from "react-native-cardsdk";

const CardTestScreen = ({ goBack }) => {
  const [cardNumber, setCardNumber] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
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
    const subReady = cardEmitter.addListener("Nfc_ready", (event) => {
      //GcNfcModule.GcReadCPU();
      GcCardModule.GcReadCPU();
    });

    //if use GcNfcModule.init();  then cardEmitter -> nfcEmitter
    const subSmartCard = nfcEmitter.addListener("Nfc_smart", (event) => {
      console.log("message: ", event.message);
      setCardNumber(event.message || "");
    });

    //if use GcIccModule.init();  then cardEmitter -> iccEmitter
    const subMag = cardEmitter.addListener("Mag_card", (data) => {
      if (data && data.R_res) {
        setCardNumber(data.R_res);
      }
    });

    const subMagData = cardEmitter.addListener("Mag_data", (data) => {
      console.log("Track1:", data.track1);
      console.log("Track2:", data.track2);
      console.log("Track3:", data.track3);
    });

    const subIcc = cardEmitter.addListener("Icc_card", (data) => {
      if (data && data.R_res) {
        setCardNumber(data.R_res);
      }
    });

    const subIccCustom = cardEmitter.addListener("Icc_custom", (data) => {
      if (data && data.R_res) {
        setCardNumber(data.R_res);
      }
    });

    const subIccEvent = cardEmitter.addListener("Icc_event", (data) => {
      console.log("Icc_event:", data);
      showToast(data);
      if (data === "ICC_POWER_ON") {
        //GcIccModule.GcReadIcCard();
        GcCardModule.GcReadIcCard();
        //const apduCmd = "00A4040008A00000033301010100";
        //GcCardModule.IccSend_APDU(apduCmd);
      }
    });

    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (goBack) {
          goBack();
          return true;
        }
        return false;
      }
    );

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

  const showToast = (msg) => {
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
      }).start(() => setStatusMsg(""));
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
        <Icon
          name="keyboard-backspace"
          size={28}
          color="#007AFF"
          style={styles.backIcon}
        />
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
        <Animated.View
          style={[styles.toastContainer, { opacity: toastOpacity }]}
        >
          <Text style={styles.toastText}>{statusMsg}</Text>
        </Animated.View>
      ) : null}
    </SafeAreaView>
  );
};

export default CardTestScreen;
```

> Using this example, developers can directly display card numbers and status messages on the screen while automatically managing event subscriptions and cleanup.

---

## Notes

1. Must run on an Android device with Magstripe/IC/NFC card hardware.
2. Call `GcCardModule.init()` before listening to events.
3. IC card reading requires power-on first (handled internally).
4. Properly remove event listeners to avoid memory leaks.
5. Distinguish card types via payload: `Mag_card`, `Icc_card`, `Icc_custom`, `Nfc_smart`.
