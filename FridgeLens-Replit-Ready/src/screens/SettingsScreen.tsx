
import React from 'react';
import { View, Text, ScrollView } from 'react-native';

export default function SettingsScreen() {
  return (
    <ScrollView style={{flex:1, backgroundColor:'#fafafa', padding:16}}>
      <Text style={{fontSize:24, fontWeight:'700', marginBottom:8}}>Settings</Text>
      <Text style={{color:'#666'}}>Diet, allergens, notifications — coming soon.</Text>
    </ScrollView>
  );
}
