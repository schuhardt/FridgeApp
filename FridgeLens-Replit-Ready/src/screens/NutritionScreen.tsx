
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { defaultProfile, gapAnalysis, foodsToCloseGaps } from '../utils/nutrition';

export default function NutritionScreen() {
  const today = { calories: 1820, protein_g: 110, carbs_g: 190, fat_g: 60, fiber_g: 18, iron_mg: 10, vitamin_d_IU: 200, potassium_mg: 2600 };
  const goals = { calories: 2200, protein_g: 140, fiber_g: 28, iron_mg: 18, vitamin_d_IU: 600, potassium_mg: 3400 };
  const gaps = gapAnalysis(today as any, goals as any);
  const suggestions = foodsToCloseGaps(gaps);

  return (
    <ScrollView style={{flex:1, backgroundColor:'#fafafa', padding:16}}>
      <Text style={{fontSize:24, fontWeight:'700', marginBottom:8}}>Nutrition</Text>
      <Text style={{color:'#666', marginBottom:12}}>Today and key micros this week.</Text>

      <View style={{backgroundColor:'white', borderRadius:16, padding:12, marginBottom:12}}>
        <Text style={{fontWeight:'600', marginBottom:6}}>Today</Text>
        <Text>Calories: {today.calories} / {goals.calories}</Text>
        <Text>Protein: {today.protein_g}g / {goals.protein_g}</Text>
        <Text>Carbs: {today.carbs_g}g</Text>
        <Text>Fat: {today.fat_g}g</Text>
      </View>

      <View style={{backgroundColor:'white', borderRadius:16, padding:12}}>
        <Text style={{fontWeight:'600', marginBottom:6}}>Key Micros (weekly)</Text>
        {Object.entries(gaps).map(([k,v]: any) => (
          <View key={k} style={{flexDirection:'row', justifyContent:'space-between', paddingVertical:8, borderBottomWidth:1, borderColor:'#eee'}}>
            <Text>{k}</Text>
            <Text>{Math.round(v.have)} / {v.target}</Text>
          </View>
        ))}
        <Text style={{marginTop:8, color:'#555'}}>Suggestions: {suggestions.join(', ') || 'You’re on track!'}</Text>
      </View>
    </ScrollView>
  );
}
