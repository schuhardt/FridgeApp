
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { listPantry, addPantryItem } from '../services/pantryService';

export default function PantryScreen() {
  const [items, setItems] = React.useState<any[]>([]);
  React.useEffect(() => { listPantry().then(setItems); }, []);

  return (
    <ScrollView style={{flex:1, backgroundColor:'#fafafa', padding:16}}>
      <Text style={{fontSize:24, fontWeight:'700', marginBottom:8}}>Pantry</Text>
      <Text style={{color:'#666', marginBottom:12}}>Track what’s expiring soon.</Text>
      <TouchableOpacity onPress={async ()=>{ await addPantryItem('Banana', 4, 'pantry'); setItems(await listPantry()); }} style={{padding:12, backgroundColor:'black', borderRadius:12, marginBottom:12}}>
        <Text style={{color:'white', textAlign:'center'}}>+ Add mock Banana</Text>
      </TouchableOpacity>
      {items.map((item) => {
        const daysLeft = Math.ceil((item.estExpiryAt - Date.now()) / (1000*60*60*24));
        const color = daysLeft<=2 ? '#dc2626' : daysLeft<=5 ? '#ea580c' : '#6b7280';
        return (
          <View key={item.id} style={{flexDirection:'row', justifyContent:'space-between', paddingVertical:12, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text style={{fontWeight:'600'}}>{item.name}</Text>
            <Text style={{color}}>{daysLeft}d</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}
