import React, { useState } from 'react';
import { View } from 'react-native';

import HomeScreen from './pages/HomeScreen';
import CardTestScreen from './pages/CardTestScreen';
import NFCTestScreen from './pages/NFCTestScreen';
import MF0ReadScreen from './pages/MF0ReadScreen';
import MF0WriteScreen from './pages/MF0WriteScreen';
import MF1ReadScreen from './pages/MF1ReadScreen';
import MF1WriteScreen from './pages/MF1WriteScreen';
import ActiveWalletScreen from './pages/ActiveWalletScreen';
import BalanceScreen from './pages/BalanceScreen';
import ChargeScreen from './pages/ChargeScreen';
import PaymentScreen from './pages/PaymentScreen';
import CPUReadScreen from './pages/CPUReadScreen';
import CPUWriteScreen from './pages/CPUWriteScreen';

const App = () => {
  const [currentPage, setCurrentPage] = useState('Home');

  return (
    <View style={{ flex: 1 }}>
      {currentPage === 'Home' && (
        <HomeScreen
          goToCardTest={() => setCurrentPage('CardTest')}
          goToNFC={() => setCurrentPage('NFC')}
        />
      )}
      {currentPage === 'CardTest' && (
        <CardTestScreen goBack={() => setCurrentPage('Home')} />
      )}
      {currentPage === 'NFC' && (
        <NFCTestScreen
          goBack={() => setCurrentPage('Home')}
          goToMF0Read={() => setCurrentPage('MF0Read')}
          goToMF0Write={() => setCurrentPage('MF0Write')}
          goToMF1Read={() => setCurrentPage('MF1Read')}
          goToMF1Write={() => setCurrentPage('MF1Write')}
          goToActiveWallet={() => setCurrentPage('ActiveWallet')}
          goToBalance={() => setCurrentPage('Balance')}
          goToCharge={() => setCurrentPage('Charge')}
          goToPayment={() => setCurrentPage('Payment')}
          goToCPURead={() => setCurrentPage('CPURead')}
          goToCPUWrite={() => setCurrentPage('CPUWrite')}
        />
      )}
      {currentPage === 'MF0Read' && (
        <MF0ReadScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'MF0Write' && (
        <MF0WriteScreen goBack={() => setCurrentPage('NFC')} />
      )}
     {currentPage === 'MF1Read' && (
        <MF1ReadScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'MF1Write' && (
        <MF1WriteScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'ActiveWallet' && (
        <ActiveWalletScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'Balance' && (
        <BalanceScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'Charge' && (
        <ChargeScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'Payment' && (
        <PaymentScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'CPURead' && (
        <CPUReadScreen goBack={() => setCurrentPage('NFC')} />
      )}
      {currentPage === 'CPUWrite' && (
        <CPUWriteScreen goBack={() => setCurrentPage('NFC')} />
      )}
    </View>
  );
};

export default App;
