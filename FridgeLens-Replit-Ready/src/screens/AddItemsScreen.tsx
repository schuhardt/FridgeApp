
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function AddItemsScreen() {
  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center', padding:24}}>
      <Text style={{fontSize:20, fontWeight:'700', marginBottom:6}}>Add Groceries</Text>
      <Text style={{color:'#666', marginBottom:16, textAlign:'center'}}>Camera ingestion & receipt scan will live here. For now, use mock buttons in Pantry.</Text>
      <TouchableOpacity style={{padding:12, backgroundColor:'black', borderRadius:12}}>
        <Text style={{color:'white'}}>Open Camera (soon)</Text>
      </TouchableOpacity>
    </View>
  );
}
