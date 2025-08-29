import React from 'react';
import { View, Text, Button } from 'react-native';

const SettingScreen = ({ goBack }) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>这是设置页 SettingScreen</Text>
      <Button title="返回首页" onPress={goBack} />
    </View>
  );
};

export default SettingScreen;
