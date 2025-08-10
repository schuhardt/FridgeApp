
import * as React from 'react';
import { Text, View } from 'react-native';
export default function App() {
  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
      <Text>FridgeLens Dev Accelerator — Wire this into your real app codebase.</Text>
      <Text>Mock API: set MOCK_API_PORT in .env (default 5174)</Text>
    </View>
  );
}
