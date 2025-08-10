
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={{flex:1, backgroundColor:'#fafafa', padding:16}}>
      <Text style={{fontSize:24, fontWeight:'700', marginBottom:12}}>FridgeLens</Text>
      {[
        ['Pantry','Pantry'],
        ['Add Groceries','Add Items'],
        ['Cook Now','Cook Now'],
        ['Nutrition','Nutrition'],
        ['Grocery List','Grocery List'],
        ['Settings','Settings'],
      ].map(([title, route]) => (
        <TouchableOpacity key={route} onPress={() => navigation.navigate(route)} style={{padding:16, backgroundColor:'white', borderRadius:16, marginBottom:12, shadowOpacity:0.05}}>
          <Text style={{fontSize:18, fontWeight:'600'}}>{title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
