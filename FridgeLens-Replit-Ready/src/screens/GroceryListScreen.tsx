
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function GroceryListScreen() {
  const items = [
    { name: 'Broccoli', qty: 1, unit: 'head' },
    { name: 'Olive oil', qty: 1, unit: 'bottle' },
    { name: 'Greek yogurt', qty: 2, unit: 'cups' },
  ];
  return (
    <ScrollView style={{flex:1, backgroundColor:'#fafafa', padding:16}}>
      <Text style={{fontSize:24, fontWeight:'700', marginBottom:8}}>Grocery List</Text>
      <Text style={{color:'#666', marginBottom:12}}>Auto-generated from plans & nutrient gaps.</Text>
      <View style={{backgroundColor:'white', borderRadius:16, padding:12}}>
        {items.map((it, i) => (
          <View key={i} style={{flexDirection:'row', justifyContent:'space-between', paddingVertical:12, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text>{it.name}</Text><Text>{it.qty} {it.unit}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
