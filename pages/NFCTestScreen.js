import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  BackHandler,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const NFCTestScreen = ({ goBack, 
	goToMF0Read, goToMF0Write, 
	goToMF1Read, goToMF1Write, 
	goToActiveWallet, goToBalance,
	goToCharge, goToPayment,
	goToCPURead, goToCPUWrite }) => {
  const [expandedItem, setExpandedItem] = useState(null);

  const testItems = [
    { title: 'MF0 Test', subItems: ['MF0 Write', 'MF0 Read'] },
    { title: 'MF1 Test', subItems: ['MF1 Write', 'MF1 Read'] },
    { title: 'E wallet', subItems: ['Active', 'Balance', 'Charge', 'Payment'] },
    { title: 'CPU Card', subItems: ['CPU Write', 'CPU Read'] },
  ];

  const toggleItem = (item) => {
    setExpandedItem(expandedItem === item ? null : item);
  };

  const handleSubItemPress = (title, subItem) => {
    if (title === 'MF0 Test' && subItem === 'MF0 Read') {
      goToMF0Read && goToMF0Read();
    }
    else if(title === 'MF0 Test' && subItem === 'MF0 Write'){
      goToMF0Write && goToMF0Write();
    } 
    else if(title === 'MF1 Test' && subItem === 'MF1 Read'){
      goToMF1Read && goToMF1Read();
    }
    else if(title === 'MF1 Test' && subItem === 'MF1 Write'){
      goToMF1Read && goToMF1Write();
    }
    else if(title === 'E wallet' && subItem === 'Active'){
      goToActiveWallet && goToActiveWallet();
    }
    else if(title === 'E wallet' && subItem === 'Balance'){
      goToBalance && goToBalance();
    }
    else if(title === 'E wallet' && subItem === 'Charge'){
      goToCharge && goToCharge();
    }
    else if(title === 'E wallet' && subItem === 'Payment'){
      goToPayment && goToPayment();
    }
    else if(title === 'CPU Card' && subItem === 'CPU Read'){
      goToCPURead && goToCPURead();
    }
    else if(title === 'CPU Card' && subItem === 'CPU Write'){
      goToCPUWrite && goToCPUWrite();
    }
    else {
      console.log(`Pressed: ${title} -> ${subItem}`);
    }
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (goBack) {
        goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, []);

  const currentSubItems =
    testItems.find((item) => item.title === expandedItem)?.subItems || [];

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

      {}
      <View style={styles.wrapper}>
        <Text style={styles.title}>NFC Card Test</Text>

        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.buttonGrid}>
            {testItems.map((item) => (
              <TouchableOpacity
                key={item.title}
                style={[
                  styles.testButton,
                  expandedItem === item.title && styles.testButtonActive,
                ]}
                onPress={() => toggleItem(item.title)}
              >
                <Text style={styles.testButtonText}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {expandedItem && (
            <View style={styles.subCard}>
              <View style={styles.subItemRow}>
                {currentSubItems.map((sub, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.subButton}
                    onPress={() => handleSubItemPress(expandedItem, sub)}
                  >
                    <Text style={styles.subButtonText}>{sub}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 12,
    paddingBottom: 6,
  },
  backIcon: { marginRight: 6 },
  backText: { fontSize: 16, fontWeight: '600', color: '#007AFF' },
  wrapper: {
    marginTop: 30,
    paddingHorizontal: 16,
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  scroll: { paddingBottom: 20 },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  testButton: {
    width: '48%',
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  testButtonActive: { backgroundColor: '#005BBB' },
  testButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  subCard: {
    width: '100%',
    backgroundColor: '#F0F8FF',
    borderRadius: 10,
    padding: 10,
  },
  subItemRow: { flexDirection: 'row', justifyContent: 'space-between' },
  subButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 10,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  subButtonText: { color: '#007AFF', fontSize: 14, fontWeight: '500' },
});

export default NFCTestScreen;
